import { describe, expect, test } from "vitest";
import { createDiagram } from "../src/engine/diagram.js";
import { computeFrame } from "../src/engine/frame.js";
import { LINK_MEDIA, NODE_KINDS } from "../src/lesson-schema.js";

const NEW_KINDS = NODE_KINDS.filter((kind) => !["browser", "attacker", "server", "db", "service", "bot"].includes(kind));

const diagramOf = (nodes, links = []) => ({ nodes, links });
const mount = (diagram, step = {}) => {
  const container = document.createElement("div");
  const view = createDiagram(container, diagram);
  view.render(computeFrame(diagram, step));
  return { container, view };
};

describe("network diagram", () => {
  test("every node kind draws its own object", () => {
    const nodes = NODE_KINDS.map((kind, i) => ({ id: kind, label: kind, kind, x: (i % 5) * 320, y: Math.floor(i / 5) * 320 }));
    const { container, view } = mount(diagramOf(nodes));
    for (const kind of NODE_KINDS) {
      const object = container.querySelector(`.node.kind-${kind} .iso-object`);
      expect(object, kind).not.toBeNull();
      expect(object.childElementCount, kind).toBeGreaterThan(0);
    }
    const shapes = (kind) => container.querySelector(`.node.kind-${kind} .iso-object`).innerHTML;
    const service = shapes("service");
    for (const kind of NEW_KINDS) expect(shapes(kind), `${kind} falls back to the service box`).not.toBe(service);
    view.destroy();
  });

  test("each medium draws a link, hidden until both ends are visible, lit when an end is highlighted", () => {
    const nodes = LINK_MEDIA.flatMap((medium, i) => [
      { id: `a${i}`, label: "A", kind: "router", x: 0, y: i * 320 },
      { id: `b${i}`, label: "B", kind: "switch", x: 320, y: i * 320 },
    ]);
    const links = LINK_MEDIA.map((medium, i) => ({ from: `a${i}`, to: `b${i}`, medium }));
    const diagram = diagramOf(nodes, links);
    const { container, view } = mount(diagram, { show: ["a0", "b0", "a1"], highlight: ["b0"] });
    for (const medium of LINK_MEDIA) expect(container.querySelector(`.link.medium-${medium}`), medium).not.toBeNull();
    expect(container.querySelector(".link.medium-copper").classList.contains("is-hidden")).toBe(false);
    expect(container.querySelector(".link.medium-copper").classList.contains("is-highlighted")).toBe(true);
    expect(container.querySelector(".link.medium-fiber").classList.contains("is-hidden")).toBe(true);
    view.destroy();
  });

  test("Arabic node and flow labels are laid out right to left", () => {
    const diagram = diagramOf([
      { id: "r1", label: "الموجّه R1", kind: "router", x: 0, y: 0 },
      { id: "s1", label: "S1", kind: "switch", x: 320, y: 0 },
    ]);
    const { container, view } = mount(diagram, { flow: { from: "r1", to: "s1", label: "إلى المبدّل", tone: "request" } });
    expect(container.querySelector('[data-node="r1"] .pill-text').getAttribute("direction")).toBe("rtl");
    expect(container.querySelector('[data-node="s1"] .pill-text').getAttribute("direction")).toBeNull();
    expect(container.querySelector(".flow-pill .pill-text").getAttribute("direction")).toBe("rtl");
    view.destroy();
  });
});
