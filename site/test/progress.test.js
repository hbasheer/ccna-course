import { beforeEach, describe, expect, test } from "vitest";
import {
  isLessonComplete,
  loadProgress,
  progressUnit,
  markStepSeen,
  saveProgress,
  toggleChecked,
} from "../src/progress.js";

const empty = { version: 1, lessons: {} };
const memoryStorage = () => {
  const data = new Map();
  return {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => data.set(k, String(v)),
  };
};
let storage;

beforeEach(() => {
  storage = memoryStorage();
});

const lab = (ids) => ({
  id: "l",
  kind: "lab",
  steps: [{ caption: "one" }, { caption: "two" }],
  lab: { devices: [{ name: "R1", model: "ISR4331" }], links: [] },
  checklist: ids.map((id) => ({ id, text: id })),
});
const seenAll = (p) => markStepSeen(markStepSeen(p, "l", 0), "l", 1);

describe("storage", () => {
  test("missing key gives empty progress", () => {
    expect(loadProgress(storage)).toEqual(empty);
  });
  test("corrupt JSON resets to empty", () => {
    storage.setItem("ccna-progress", "{not json");
    expect(loadProgress(storage)).toEqual(empty);
  });
  test("wrong version resets to empty", () => {
    storage.setItem("ccna-progress", JSON.stringify({ version: 0, lessons: { a: {} } }));
    expect(loadProgress(storage)).toEqual(empty);
  });
  test("save then load round-trips", () => {
    const p = toggleChecked(empty, "l", "a");
    saveProgress(storage, p);
    expect(loadProgress(storage)).toEqual(p);
  });
});

describe("updates", () => {
  test("markStepSeen records a step once and does not mutate input", () => {
    const p1 = markStepSeen(empty, "l", 2);
    const p2 = markStepSeen(p1, "l", 2);
    expect(p2.lessons.l.seenSteps).toEqual([2]);
    expect(empty).toEqual({ version: 1, lessons: {} });
    expect(p1).not.toBe(p2);
  });
  test("toggleChecked checks then unchecks", () => {
    const on = toggleChecked(empty, "l", "c1");
    expect(on.lessons.l.checked).toEqual(["c1"]);
    expect(toggleChecked(on, "l", "c1").lessons.l.checked).toEqual([]);
    expect(on.lessons.l.checked).toEqual(["c1"]);
  });
});

describe("isLessonComplete", () => {
  test("lab counts checklist items, not flags", () => {
    expect(progressUnit(lab(["a"]))).toBe("checklist");
  });
  test("lab complete only when every step is seen and every item checked", () => {
    const lesson = lab(["a", "b"]);
    let p = toggleChecked(toggleChecked(empty, "l", "a"), "l", "b");
    expect(isLessonComplete(lesson, p)).toBe(false);
    p = seenAll(toggleChecked(empty, "l", "a"));
    expect(isLessonComplete(lesson, p)).toBe(false);
    p = toggleChecked(p, "l", "b");
    expect(isLessonComplete(lesson, p)).toBe(true);
  });
  test("no progress is incomplete", () => {
    expect(isLessonComplete(lab(["a"]), empty)).toBe(false);
  });
  test("a saved lesson that no longer exists does not affect current lessons", () => {
    storage.setItem("ccna-progress", JSON.stringify({ version: 1, lessons: { "gone-lesson": { seenSteps: [0, 1], checked: ["a"] } } }));
    const p = loadProgress(storage);
    expect(p.lessons["gone-lesson"].checked).toEqual(["a"]);
    expect(isLessonComplete(lab(["a"]), p)).toBe(false);
  });
});
