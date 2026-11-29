import { afterEach, describe, expect, test } from "vitest";
import { createShell } from "../src/shell.js";
import { needsFor, renderLesson } from "../src/pages/lesson.js";
import { setLang } from "../src/i18n.js";

const memoryStorage = (initial = {}) => {
  const data = new Map(Object.entries(initial));
  return { getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => data.set(k, String(v)), data };
};

const osBlocks = [
  { code: "hostname", where: "host", os: "windows", lang: "powershell" },
  { code: "scutil --get ComputerName", where: "host", os: "macos", lang: "bash" },
  { code: "hostnamectl", where: "host", os: "linux", lang: "bash" },
];

const labLesson = () => ({
  id: "51-ios-ipv4",
  number: 51,
  title: "Configure IPv4",
  track: "IP addressing",
  summary: "Put an address on a router.",
  kind: "lab",
  diagram: { nodes: [{ id: "r1", label: "R1", kind: "server", x: 0, y: 0 }] },
  steps: [{ title: "Name", caption: "Find your computer's name.", detail: [{ p: "Run one of these." }, ...osBlocks] }],
  lab: {
    devices: [{ name: "R1", model: "ISR4331" }],
    links: [{ from: "R1", fromPort: "G0/0/0", to: "R1", toPort: "G0/0/1", cable: "copper-straight" }],
  },
  checklist: [
    { id: "c1", text: "The interface is up.", expect: { view: "terminal", where: "device:R1", lines: ["GigabitEthernet0/0/0  192.0.2.1  YES manual up  up"] } },
    { id: "c2", text: "You saved the config." },
  ],
});

let view = null;
const render = (lesson, storage) => {
  const root = document.createElement("div");
  document.body.replaceChildren(root);
  const shell = createShell(root, { storage });
  view = renderLesson(shell, { lesson, progress: { version: 1, lessons: {} }, storage });
  return root;
};

afterEach(() => {
  view?.destroy();
  view = null;
  setLang(memoryStorage(), "en");
});

describe("needsFor", () => {
  test("a lab needs Packet Tracer", () => {
    expect(needsFor(labLesson())).toBe("packetTracer");
  });
  test("an exercise with a host block needs your computer", () => {
    const l = labLesson();
    l.kind = "exercise";
    delete l.lab;
    expect(needsFor(l)).toBe("computer");
  });
  test("a walkthrough with only device blocks needs nothing", () => {
    const l = labLesson();
    l.kind = "walkthrough";
    delete l.lab;
    delete l.checklist;
    l.steps[0].detail = [{ code: "show ip interface brief", where: "device:R1", lang: "ios" }];
    expect(needsFor(l)).toBe("nothing");
  });
});

describe("OS tabs", () => {
  test("consecutive host blocks with os become one group with three tabs", () => {
    const storage = memoryStorage();
    const root = render(labLesson(), storage);
    const groups = root.querySelectorAll(".os-group");
    expect(groups).toHaveLength(1);
    const tabs = groups[0].querySelectorAll('[role="tab"]');
    expect([...tabs].map((tab) => tab.dataset.os)).toEqual(["windows", "macos", "linux"]);
    tabs[1].click();
    const visible = [...groups[0].querySelectorAll(".os-pane")].filter((pane) => !pane.hidden).map((pane) => pane.dataset.os);
    expect(visible).toEqual(["macos"]);
    expect(storage.data.get("ccna-os")).toBe("macos");
  });

  test("a remembered choice is restored, an unknown one falls back to Windows", () => {
    const selected = (storage) => render(labLesson(), storage).querySelector('.os-group [aria-selected="true"]').dataset.os;
    expect(selected(memoryStorage({ "ccna-os": "linux" }))).toBe("linux");
    expect(selected(memoryStorage({ "ccna-os": "beos" }))).toBe("windows");
  });

  test("storage that throws for the OS choice does not break the group", () => {
    const storage = memoryStorage();
    const { getItem, setItem } = storage;
    storage.getItem = (k) => {
      if (k === "ccna-os") throw new Error("blocked");
      return getItem(k);
    };
    storage.setItem = (k, v) => {
      if (k === "ccna-os") throw new Error("quota");
      return setItem(k, v);
    };
    const root = render(labLesson(), storage);
    expect(root.querySelector('.os-group [aria-selected="true"]').dataset.os).toBe("windows");
    expect(() => root.querySelectorAll('.os-group [role="tab"]')[2].click()).not.toThrow();
  });
});

describe("lab pane", () => {
  test("lists devices and cables, and shows expected output on request", () => {
    const root = render(labLesson(), memoryStorage());
    const lab = root.querySelector(".lab");
    expect(lab.querySelector(".lab-devices").textContent).toContain("ISR4331");
    expect(lab.querySelector(".lab-cables").textContent).toContain("G0/0/0");
    const toggle = lab.querySelector(".expect-toggle");
    expect(lab.querySelectorAll(".expect-toggle")).toHaveLength(1);
    expect(lab.querySelector(".expect").hidden).toBe(true);
    toggle.click();
    expect(lab.querySelector(".expect").hidden).toBe(false);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
  });

  test("the lesson header says what you need", () => {
    const root = render(labLesson(), memoryStorage());
    expect(root.querySelector(".lesson-needs").textContent).toContain("Packet Tracer");
  });

  test("in Arabic, lab tables, device badges and expected output stay left to right", () => {
    const storage = memoryStorage();
    setLang(storage, "ar");
    const root = render(labLesson(), storage);
    const lab = root.querySelector(".lab");
    expect(lab.querySelector(".lab-devices").getAttribute("dir")).toBe("ltr");
    expect(lab.querySelector(".lab-cables").getAttribute("dir")).toBe("ltr");
    expect(lab.querySelector(".expect .result-window").getAttribute("dir")).toBe("ltr");
    expect(lab.querySelector(".where-device").getAttribute("dir")).toBe("ltr");
  });
});

describe("walkthrough without code", () => {
  test("has only the walkthrough tab, and the last step leads back to the lessons", () => {
    const l = labLesson();
    l.kind = "walkthrough";
    delete l.lab;
    delete l.checklist;
    const root = render(l, memoryStorage());
    expect([...root.querySelectorAll('[role="tablist"].tabs [role="tab"]')].map((tab) => tab.id)).toEqual(["tab-walkthrough"]);
    expect(root.querySelector(".button-primary").textContent).toBe("Back to all lessons");
  });
});

describe("flow legend", () => {
  test("lists only the tones the lesson uses, and is absent when there are no flows", () => {
    const l = labLesson();
    expect(render(l, memoryStorage()).querySelector(".legend")).toBeNull();
    view.destroy();
    l.steps.push({ caption: "Ping.", flow: { from: "r1", to: "r1", label: "ping", tone: "request" } });
    const tones = [...render(l, memoryStorage()).querySelectorAll(".legend-item")].map((item) => item.className.match(/tone-(\w+)/)[1]);
    expect(tones).toEqual(["request"]);
  });
});

describe("OS-specific results", () => {
  const osLesson = () => {
    const l = labLesson();
    l.steps[0].result = ["windows", "macos", "linux"].map((os) => ({ view: "terminal", title: `${os} terminal`, where: "host", os, lines: [os] }));
    return l;
  };
  const shownTitle = (root) => root.querySelector(".result-slot .result-title").textContent;

  test("the result shown matches the chosen OS and follows the tabs", () => {
    const root = render(osLesson(), memoryStorage());
    expect(shownTitle(root)).toBe("windows terminal");
    root.querySelector('.os-group [data-os="macos"]').click();
    expect(shownTitle(root)).toBe("macos terminal");
  });

  test("a remembered OS picks its result on load", () => {
    expect(shownTitle(render(osLesson(), memoryStorage({ "ccna-os": "linux" })))).toBe("linux terminal");
  });
});

describe("OS grouping scope", () => {
  test("only blocks run on your computer are grouped into OS tabs", () => {
    const l = labLesson();
    l.steps[0].detail = [
      { code: "show version", where: "device:R1", os: "windows", lang: "ios" },
      { code: "show clock", where: "device:R1", os: "macos", lang: "ios" },
    ];
    const root = render(l, memoryStorage());
    expect(root.querySelector(".os-group")).toBeNull();
    expect(root.querySelectorAll(".detail-code")).toHaveLength(2);
  });
});

