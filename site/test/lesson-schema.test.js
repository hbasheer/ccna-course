import { describe, expect, test } from "vitest";
import { validateLesson } from "../src/lesson-schema.js";

const base = () => ({
  id: "51-ios-ipv4",
  number: 51,
  title: "Configure IPv4",
  track: "IP addressing",
  summary: "Put an address on a router.",
  kind: "lab",
  diagram: {
    nodes: [
      { id: "r1", label: "R1", kind: "router", x: 10, y: 10 },
      { id: "s1", label: "S1", kind: "switch", x: 330, y: 10 },
    ],
    links: [{ from: "r1", to: "s1", medium: "copper" }],
  },
  steps: [
    { caption: "one", show: ["r1"] },
    {
      caption: "two",
      highlight: ["s1"],
      flow: { from: "r1", to: "s1", label: "ping", tone: "request" },
      detail: [{ code: "show ip interface brief", lang: "ios", where: "device:R1" }],
    },
  ],
  lab: {
    devices: [
      { name: "R1", model: "ISR4331" },
      { name: "S1", model: "2960-24TT" },
    ],
    links: [{ from: "R1", fromPort: "G0/0/0", to: "S1", toPort: "G0/1", cable: "copper-straight" }],
  },
  checklist: [
    {
      id: "c1",
      text: "R1's interface is up",
      expect: { view: "terminal", where: "device:R1", lines: ["GigabitEthernet0/0/0  192.0.2.1  YES manual up  up"] },
    },
  ],
});

const walkthrough = () => {
  const l = base();
  l.kind = "walkthrough";
  delete l.lab;
  delete l.checklist;
  return l;
};

describe("validateLesson", () => {
  test("accepts a valid lab lesson", () => {
    expect(validateLesson(base())).toEqual([]);
  });
  test("walkthrough may omit code", () => {
    expect(validateLesson(walkthrough())).toEqual([]);
  });
  test("walkthrough code is a before and after pair", () => {
    const l = walkthrough();
    l.code = { before: { lang: "ios", source: "a" }, after: { lang: "ios", source: "b", title: "After" }, explanation: "why" };
    expect(validateLesson(l)).toEqual([]);
    l.code = { vulnerable: { lang: "js", source: "a" }, fixed: { lang: "js", source: "b" }, explanation: "why" };
    expect(validateLesson(l)).toContain("51-ios-ipv4: code must have before, after and explanation");
  });
  test("exercise needs a checklist", () => {
    const l = walkthrough();
    l.kind = "exercise";
    expect(validateLesson(l)).toContain("51-ios-ipv4: kind 'exercise' needs a checklist");
  });
  test("lab requires devices, links and a checklist", () => {
    const l = base();
    l.lab = { devices: [], links: [] };
    delete l.checklist;
    const errors = validateLesson(l);
    expect(errors).toContain("51-ios-ipv4: lab.devices must not be empty");
    expect(errors).toContain("51-ios-ipv4: lab.links must not be empty");
    expect(errors).toContain("51-ios-ipv4: kind 'lab' needs a checklist");
  });
  test("walkthrough must not have a lab", () => {
    const l = walkthrough();
    l.lab = base().lab;
    expect(validateLesson(l)).toContain("51-ios-ipv4: kind 'walkthrough' must not have a lab");
  });
  test("lab link cable must be known", () => {
    const l = base();
    l.lab.links[0].cable = "rope";
    expect(validateLesson(l)).toContain("51-ios-ipv4: lab link 0 cable must be one of copper-straight, copper-cross, fiber, serial, console");
  });
  test("lab link must name known devices", () => {
    const l = base();
    l.lab.links[0].to = "S9";
    expect(validateLesson(l)).toContain("51-ios-ipv4: lab link 0 to 'S9' is not a lab device");
  });
  test("lab devices need a name and a model", () => {
    const l = base();
    l.lab.devices.push({ name: "R2" });
    expect(validateLesson(l)).toContain("51-ios-ipv4: lab device 2 needs a name and a model");
  });
  test("where accepts host and device:<name>", () => {
    const l = base();
    l.steps[0].detail = [{ code: "ipconfig", where: "host", os: "windows", lang: "powershell" }];
    expect(validateLesson(l)).toEqual([]);
    l.steps[0].detail = [{ code: "ls", where: "toolbox" }];
    expect(validateLesson(l)).toContain("51-ios-ipv4: step 0 where must be host or device:<name>");
  });
  test("os must be windows, macos or linux", () => {
    const l = base();
    l.steps[0].detail = [{ code: "ls", where: "host", os: "beos" }];
    expect(validateLesson(l)).toContain("51-ios-ipv4: step 0 detail block 0 is invalid");
  });
  test("code lang must be known", () => {
    const l = base();
    l.steps[0].detail = [{ code: "x", lang: "sql" }];
    expect(validateLesson(l)).toContain("51-ios-ipv4: step 0 detail block 0 is invalid");
  });
  test("terminal results may carry os", () => {
    const l = base();
    l.steps[0].result = { view: "terminal", where: "host", os: "macos", lines: ["ok"] };
    expect(validateLesson(l)).toEqual([]);
    l.steps[0].result.os = "amiga";
    expect(validateLesson(l)).toContain("51-ios-ipv4: step 0 result is invalid");
  });
  test("a result may be a list of terminal views, one per OS", () => {
    const l = base();
    const view = (os) => ({ view: "terminal", where: "host", os, lines: [os] });
    l.steps[0].result = [view("windows"), view("macos"), view("linux")];
    expect(validateLesson(l)).toEqual([]);
    l.steps[0].result = [view("windows"), view("windows")];
    expect(validateLesson(l)).toContain("51-ios-ipv4: step 0 result list needs terminal views with different os values");
    l.steps[0].result = [view("windows"), { view: "terminal", lines: ["x"] }];
    expect(validateLesson(l)).toContain("51-ios-ipv4: step 0 result list needs terminal views with different os values");
  });
  test("diagram link must join known nodes with a known medium", () => {
    const l = base();
    l.diagram.links.push({ from: "r1", to: "zz", medium: "copper" }, { from: "r1", to: "s1", medium: "string" });
    const errors = validateLesson(l);
    expect(errors).toContain("51-ios-ipv4: diagram link 1 to 'zz' is not a node");
    expect(errors).toContain("51-ios-ipv4: diagram link 2 medium must be one of copper, fiber, trunk, wireless, serial");
  });
  test("diagram links that are not a list are reported, not thrown", () => {
    for (const links of [{}, "x", 3]) {
      const l = base();
      l.diagram.links = links;
      expect(() => validateLesson(l)).not.toThrow();
      expect(validateLesson(l)).toContain("51-ios-ipv4: diagram.links must be a list");
    }
  });
  test("checklist expect with a bad where names the where", () => {
    const l = base();
    l.checklist[0].expect.where = "toolbox";
    expect(validateLesson(l)).toContain("51-ios-ipv4: checklist item 'c1' expect where must be host or device:<name>");
  });
  test("node kind must be known", () => {
    const l = base();
    l.diagram.nodes[0].kind = "toaster";
    expect(validateLesson(l)).toContain("51-ios-ipv4: node 'r1' kind 'toaster' is unknown");
  });
  test("checklist expect must be a terminal view", () => {
    const l = base();
    l.checklist[0].expect = { view: "browser", url: "x", blocks: [] };
    expect(validateLesson(l)).toContain("51-ios-ipv4: checklist item 'c1' expect must be a terminal view");
  });
  test("rejects empty steps", () => {
    expect(validateLesson({ ...base(), steps: [] })).toContain("51-ios-ipv4: steps must not be empty");
  });
  test("rejects unknown flow, show and highlight ids", () => {
    const l = base();
    l.steps[0] = { caption: "x", show: ["nope"], highlight: ["nah"], flow: { from: "zz", to: "s1", label: "q", tone: "request" } };
    const errors = validateLesson(l);
    expect(errors).toContain("51-ios-ipv4: step 0 show 'nope' is not a node");
    expect(errors).toContain("51-ios-ipv4: step 0 highlight 'nah' is not a node");
    expect(errors).toContain("51-ios-ipv4: step 0 flow.from 'zz' is not a node");
  });
  test("rejects unknown kind", () => {
    expect(validateLesson({ ...base(), kind: "quiz" })).toContain("51-ios-ipv4: kind must be 'lab', 'exercise' or 'walkthrough'");
  });
  test("rejects duplicate checklist ids", () => {
    const l = base();
    l.checklist.push({ id: "c1", text: "again" });
    expect(validateLesson(l)).toContain("51-ios-ipv4: duplicate checklist id 'c1'");
  });
  test("reports missing required fields", () => {
    const errors = validateLesson({ id: "x" });
    expect(errors).toContain("x: title is required");
    expect(errors).toContain("x: diagram.nodes is required");
    expect(errors).toContain("x: steps must not be empty");
  });
});
