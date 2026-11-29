import { describe, expect, test } from "vitest";
import { createShell } from "../src/shell.js";
import { renderHome } from "../src/pages/home.js";
import { loadProgress } from "../src/progress.js";
import { lessons } from "../src/lessons/index.js";

const storageWith = (entries) => {
  const data = new Map(Object.entries(entries));
  return { getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => data.set(k, String(v)) };
};

describe("home page", () => {
  test("renders when saved progress names a lesson that no longer exists", () => {
    const storage = storageWith({
      "ccna-progress": JSON.stringify({ version: 1, lessons: { "gone-lesson": { seenSteps: [0, 1], checked: ["c1"] } } }),
    });
    const root = document.createElement("div");
    const shell = createShell(root, { storage });
    const progress = loadProgress(storage);
    expect(() => renderHome(shell, { lessons, progress })).not.toThrow();
    expect(root.querySelectorAll(".lesson-card")).toHaveLength(lessons.length);
  });
});
