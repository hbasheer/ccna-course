import { describe, expect, test } from "vitest";
import { lessons } from "../src/lessons/index.js";
import { overlays } from "../src/lessons/ar/index.js";
import { localizeLesson, validateOverlay } from "../src/lesson-overlay.js";
import { STRINGS } from "../src/i18n.js";
import { latinRuns } from "../src/dom.js";

const burp = {
  id: "00-burp",
  number: 0,
  title: "Fixture",
  track: "Fixture",
  summary: "A fixture lesson.",
  kind: "lab",
  learn: ["one", "two", "three", "four"],
  diagram: { nodes: [{ id: "a", label: "A", kind: "browser", x: 0, y: 0 }] },
  steps: [
    {
      title: "Start",
      caption: "Open it.",
      detail: [{ p: "Run `curl -v` first." }, { code: "curl -v http://127.0.0.1", where: "host" }, { tip: "Read it." }, { p: "Done." }],
      facts: [{ label: "Price", value: "$1" }],
    },
    { caption: "Look.", facts: [{ label: "Total", value: "$2" }], flow: { from: "a", to: "a", label: "say hello", tone: "request" } },
    { caption: "Result.", result: { view: "terminal", title: "Output", lines: ["ok"] } },
    { caption: "Exchange.", http: { request: "GET / HTTP/1.1", note: "A request." } },
  ],
  code: { before: { lang: "ios", source: "a", title: "Before" }, after: { lang: "ios", source: "b" }, explanation: "Why." },
  lab: {
    devices: [{ name: "R1", model: "ISR4331" }],
    links: [{ from: "R1", fromPort: "G0/0/0", to: "R1", toPort: "G0/0/1", cable: "copper-straight" }],
  },
  checklist: [{ id: "c1", text: "Run `show ip interface brief`.", expect: { view: "terminal", where: "device:R1", lines: ["up"] } }],
};
const steps = (patch) => burp.steps.map((_, i) => patch[i] ?? {});
const errorsFor = (overlay) => validateOverlay(burp, overlay).map((e) => e.replace("00-burp (ar): ", ""));

describe("Arabic overlays", () => {
  test.each(Object.keys(overlays))("%s matches its English lesson", (id) => {
    const lesson = lessons.find((l) => l.id === id);
    expect(lesson, `no English lesson with id '${id}'`).toBeDefined();
    expect(validateOverlay(lesson, overlays[id])).toEqual([]);
  });

  test("validator rejects what must never be translated or misaligned", () => {
    expect(errorsFor({ steps: steps({ 3: { http: { request: "x" } }, 2: { result: { lines: ["x"] } } }), lab: { start: "x" } })).toEqual([
      "steps[2].result.lines is not a translatable field",
      "steps[3].http.request is not a translatable field",
      "lab is not a translatable field",
    ]);
    expect(errorsFor({ steps: steps({ 0: { detail: [null, { code: "x" }, null, null] } }) })).toEqual([
      "steps[0].detail[1] is a code block in English, code is never translated (use null)",
    ]);
    expect(errorsFor({ learn: ["أ"] })).toEqual(["learn has 1 entries, the English lesson has 4"]);
    expect(errorsFor({ steps: steps({ 0: { title: "عنوان أطول من أربعة عشر" } }) })[0]).toMatch(/14 characters or fewer/);
    expect(errorsFor({ summary: "نص – فيه شرطة" })).toEqual(["summary contains an en or em dash"]);
    expect(errorsFor({ steps: steps({ 0: { detail: [{ p: "بلا رموز" }, null, null, null] } }) })[0]).toMatch(/drops or changes the English code span/);
    expect(errorsFor({ factLabels: { Price: "س", Total: "س" } })).toEqual([
      'factLabels["Total"] shows the same label as "Price", so one fact would be hidden',
    ]);
    expect(errorsFor({ summary: "", factLabels: { Price: null }, steps: steps({ 0: { detail: [{ p: "" }, null, null, null] } }) })).toEqual([]);
  });

  test("validator rejects translated lab devices and expect output", () => {
    expect(errorsFor({ lab: { devices: [{ name: "م" }] }, checklist: [{ expect: { lines: ["x"] } }] })).toEqual([
      "lab is not a translatable field",
      "checklist[0].expect is not a translatable field",
    ]);
  });

  test("validator accepts translated code pair titles and checklist text", () => {
    expect(errorsFor({ code: { before: { title: "قبل" }, explanation: "لماذا." }, checklist: [{ text: "شغّل `show ip interface brief`." }] })).toEqual([]);
  });

  test("fact values, flow labels and node labels translate by their English text", () => {
    const overlay = { factValues: { "$1": "دولار" }, flowLabels: { "say hello": "قل مرحباً" }, nodeLabels: { A: "أ" } };
    expect(errorsFor(overlay)).toEqual([]);
    const merged = localizeLesson(burp, overlay);
    expect(merged.steps[0].facts[0]).toEqual({ label: "Price", value: "دولار" });
    expect(merged.steps[1].flow).toEqual({ ...burp.steps[1].flow, label: "قل مرحباً" });
    expect(merged.diagram.nodes[0]).toEqual({ ...burp.diagram.nodes[0], label: "أ" });
    expect(burp.diagram.nodes[0].label).toBe("A");
    expect(errorsFor({ factValues: { nope: "x" }, flowLabels: { nope: "x" }, nodeLabels: { nope: "x" } })).toEqual([
      'factValues["nope"] is not a fact value in the English lesson',
      'flowLabels["nope"] is not a flow label in the English lesson',
      'nodeLabels["nope"] is not a node label in the English lesson',
    ]);
  });

  test("merge keeps code, ids and English fallback", () => {
    const merged = localizeLesson(burp, {
      lab: { devices: [{ name: "م" }] },
      checklist: [{ text: "شغّل `show ip interface brief`.", expect: { lines: ["x"] } }],
      code: { before: { title: "قبل", source: "x" } },
      steps: [{ title: "", detail: [{ code: "x" }, { p: "x" }] }, { http: { request: "x" } }],
    });
    expect(merged.lab).toEqual(burp.lab);
    expect(merged.checklist[0]).toEqual({ ...burp.checklist[0], text: "شغّل `show ip interface brief`." });
    expect(merged.code.before).toEqual({ ...burp.code.before, title: "قبل" });
    expect(merged.steps[0].title).toBe(burp.steps[0].title);
    expect(merged.steps[0].detail).toEqual(burp.steps[0].detail);
    expect(merged.steps[1].http).toEqual(burp.steps[1].http);
    expect(merged.steps).toHaveLength(burp.steps.length);
  });

  test("UI string tables have the same keys", () => {
    expect(Object.keys(STRINGS.ar).sort()).toEqual(Object.keys(STRINGS.en).sort());
  });

  test.each([
    ["اقرأ curl -v", "اقرأ [curl -v]"],
    ["الأمر uname -r يسمّي النواة، وos-release يسمّي", "الأمر [uname -r] يسمّي النواة، و[os-release] يسمّي"],
    ["نظام DNS (Domain Name System) يترجم", "نظام [DNS (Domain Name System)] يترجم"],
    ["وLOLBAS (Living Off The Land Binaries, Scripts and Libraries) الفكرة", "و[LOLBAS (Living Off The Land Binaries, Scripts and Libraries)] الفكرة"],
    ["الرجل في المنتصف (man-in-the-middle، MITM). والجزء", "الرجل في المنتصف ([man-in-the-middle]، [MITM]). والجزء"],
    ["(SameSite: لا cookie، فالرد 401)", "([SameSite]: لا [cookie]، فالرد [401])"],
    ["1: FP، فقد", "[1]: [FP]، فقد"],
    ["قسّم \u200e/24 و.70 و::1 و$129.00 و50% و#1", "قسّم \u200e[/24] و[.70] و[::1] و[$129.00] و[50%] و[#1]"],
    ["سلسلة FLAG{...} و f(x، y) و (server)، هنا", "سلسلة [FLAG{...}] و [f]([x]، [y]) و [(server)]، هنا"],
    ["Privacy & Security ثم IPv4. انتهى", "[Privacy & Security] ثم [IPv4]. انتهى"],
    ["الخطوة 2 (Bob) و cafe\u0301 و 2 × 3", "الخطوة [2] [(Bob)] و [cafe\u0301] و [2] × [3]"],
    ["محثّاً: R1>. ثم R1(config)#، و S* هنا", "محثّاً: [R1>]. ثم [R1(config)#]، و [S*] هنا"],
    ["تعني <cr> أنك و a < b", "تعني [<cr>] أنك و [a < b]"],
    ["تقنية PoE+ وRapid PVST+، هنا", "تقنية [PoE+] و[Rapid PVST+]، هنا"],
  ])("latinRuns isolates %s", (input, expected) => {
    expect(latinRuns(input).map((run) => (run.latin ? `[${run.text}]` : run.text)).join("")).toBe(expected);
  });

  test("latinRuns stays linear on unclosed brackets", () => {
    const started = performance.now();
    expect(latinRuns("a(".repeat(20000)).filter((run) => run.latin)).toHaveLength(20000);
    expect(performance.now() - started).toBeLessThan(2000);
  });
});
