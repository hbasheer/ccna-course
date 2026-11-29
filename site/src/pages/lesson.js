import { h, s } from "../dom.js";
import { isRtl, prose, proseAttrs, setProseAttrs, t } from "../i18n.js";
import { isLessonComplete, markStepSeen, progressUnit, saveProgress, toggleChecked } from "../progress.js";
import { computeFrame } from "../engine/frame.js";
import { createStepper } from "../engine/stepper.js";
import { createDiagram } from "../engine/diagram.js";

const TONES = ["request", "response", "attack", "leak"];
const HANDS_ON_TABS = ["walkthrough", "lab", "code"];
const EXCHANGE_PARTS = ["request", "server", "response"];
const CALLOUT_ICONS = {
  tip: "M8 2.5 a4 4 0 0 1 2.4 7.2 V11.5 H5.6 V9.7 A4 4 0 0 1 8 2.5 Z M6 13.5 H10",
  warn: "M8 2 L14.5 13.5 H1.5 Z M8 6.5 V9.5 M8 11.3 V11.6",
  try: "M2.5 3.5 H13.5 V12.5 H2.5 Z M5 6.5 L7 8 L5 9.5 M8.5 10 H11",
};

const isTyping = (target) =>
  target instanceof Element && target.closest("input, textarea, select, [contenteditable], [role='tab']") !== null;

const stepTitle = (lesson, i) => lesson.steps[i].title ?? t("stepFallback", i + 1);

const arrowKeys = () => (isRtl() ? { forward: "ArrowLeft", backward: "ArrowRight" } : { forward: "ArrowRight", backward: "ArrowLeft" });

function debugParams(lesson, tabs) {
  const params = new URLSearchParams(window.location.search);
  const tab = tabs.includes(params.get("tab")) ? params.get("tab") : "walkthrough";
  const step = Math.min(Math.max(Number.parseInt(params.get("step") ?? "1", 10) || 1, 1), lesson.steps.length) - 1;
  const time = params.has("t") ? Number(params.get("t")) : null;
  return { tab, step: params.has("step") ? step : null, t: Number.isFinite(time) ? time : null, intro: params.has("intro") };
}

const markedText = (text) => text.split(/\[\[([\s\S]*?)\]\]/).map((part, i) => (i % 2 ? h("mark", { class: "mark" }, part) : part));

const calloutIcon = (path) =>
  s("svg", { class: "callout-icon", viewBox: "0 0 16 16", "aria-hidden": "true" }, s("path", { d: path }));

const WHERE_ICONS = {
  host: "M2 3h12v8H2zM5 14h6M8 11v3",
  device: "M1.5 6.5h13v4h-13zM4 8.5h.01M6.5 8.5h.01M9 8.5h4",
};

const OS_LABELS = { windows: "Windows", macos: "macOS", linux: "Linux" };
const CABLE_LABELS = {
  "copper-straight": "Copper Straight-Through",
  "copper-cross": "Copper Cross-Over",
  fiber: "Fiber",
  serial: "Serial DCE / DTE",
  console: "Console",
};
const OS_KEY = "ccna-os";

function whereBadge(where, os) {
  if (typeof where !== "string") return null;
  const device = where.startsWith("device:");
  const label = device ? where.slice("device:".length) : t("whereHost");
  return h(
    "span",
    { class: `where-badge where-${device ? "device" : "host"}`, dir: device || !isRtl() ? "ltr" : "rtl" },
    s("svg", { class: "where-icon", viewBox: "0 0 16 16", "aria-hidden": "true" }, s("path", { d: WHERE_ICONS[device ? "device" : "host"] })),
    os ? `${label} · ${OS_LABELS[os]}` : label,
  );
}

export function needsFor(lesson) {
  if (lesson.kind === "lab") return "packetTracer";
  const wheres = [
    ...lesson.steps.flatMap((step) => [...(step.detail ?? []).map((block) => block.where), step.result?.where]),
    ...(lesson.intro ?? []).map((block) => block.where),
    ...(lesson.checklist ?? []).map((item) => item.expect?.where),
  ];
  return wheres.includes("host") ? "computer" : "nothing";
}

const readOs = (storage) => {
  try {
    const saved = storage.getItem(OS_KEY);
    return Object.hasOwn(OS_LABELS, saved) ? saved : "windows";
  } catch {
    return "windows";
  }
};

const writeOs = (storage, os) => {
  try {
    storage.setItem(OS_KEY, os);
  } catch {
    return;
  }
};

function codeBlock(block) {
  const pre = h("pre", { class: "detail-code" }, h("code", { "data-lang": block.lang ?? "text" }, markedText(block.code)));
  const badge = whereBadge(block.where);
  return badge ? h("div", { class: "detail-code-wrap" }, badge, pre) : pre;
}

const pickResult = (result, os) => (Array.isArray(result) ? (result.find((r) => r.os === os) ?? result[0]) : result);

function osGroup(blocks, storage, onChange) {
  const available = blocks.map((block) => block.os);
  const saved = readOs(storage);
  let current = available.includes(saved) ? saved : available[0];
  const tabs = blocks.map((block) =>
    h("button", { type: "button", role: "tab", class: "os-tab", "data-os": block.os, onclick: () => select(block.os) }, OS_LABELS[block.os]),
  );
  const panes = blocks.map((block) => h("div", { class: "os-pane", role: "tabpanel", "data-os": block.os }, codeBlock(block)));
  const select = (os) => {
    current = os;
    writeOs(storage, os);
    onChange?.(os);
    tabs.forEach((tab) => tab.setAttribute("aria-selected", String(tab.dataset.os === os)));
    panes.forEach((pane) => {
      pane.hidden = pane.dataset.os !== os;
    });
  };
  select(current);
  return h("div", { class: "os-group" }, h("div", { class: "os-tabs", role: "tablist", "aria-label": t("osTabs") }, tabs), panes);
}

const isOsBlock = (block) => typeof block.code === "string" && block.where === "host" && Boolean(block.os);

function groupByOs(blocks) {
  const out = [];
  for (const block of blocks) {
    const last = out.at(-1);
    if (isOsBlock(block) && Array.isArray(last) && !last.some((b) => b.os === block.os)) last.push(block);
    else out.push(isOsBlock(block) ? [block] : block);
  }
  return out;
}

function renderBlocks(blocks, storage, onOsChange) {
  return groupByOs(blocks).map((block) => {
    if (Array.isArray(block)) return osGroup(block, storage, onOsChange);
    if (typeof block.p === "string") return h("p", { class: "detail-p", ...proseAttrs(block.p) }, prose(block.p));
    if (typeof block.code === "string") return codeBlock(block);
    const kind = Object.keys(CALLOUT_ICONS).find((key) => typeof block[key] === "string");
    return h(
      "div",
      { class: `callout callout-${kind}` },
      h("p", { class: "callout-label" }, calloutIcon(CALLOUT_ICONS[kind]), t("callout", kind)),
      h("p", { class: "callout-text", ...proseAttrs(block[kind]) }, prose(block[kind])),
    );
  });
}

const EXCHANGE_KEY = "ccna-exchange";

const RESULT_BLOCKS = {
  h: (text) => h("h3", { class: "result-h" }, markedText(text)),
  p: (text) => h("p", { class: "result-p" }, markedText(text)),
  row: ([label, value]) => h("div", { class: "result-row" }, h("span", null, markedText(label)), h("span", null, markedText(value))),
  table: ({ head, rows }) =>
    h(
      "table",
      { class: "result-table" },
      h("thead", null, h("tr", null, head.map((cell) => h("th", null, markedText(cell))))),
      h("tbody", null, rows.map((row) => h("tr", null, row.map((cell) => h("td", null, markedText(cell)))))),
    ),
  field: ({ label, value }) =>
    h("div", { class: "result-field" }, h("span", { class: "result-field-label" }, markedText(label)), h("span", { class: "result-input" }, markedText(value))),
  button: (text) => h("span", { class: "result-button" }, markedText(text)),
  alert: (text) => h("p", { class: "result-alert" }, markedText(text)),
  img: (alt) => h("div", { class: "result-img", role: "img", "aria-label": alt.replace(/\[\[|\]\]/g, "") }, markedText(alt)),
};

const windowDots = () => h("span", { class: "result-dots", "aria-hidden": "true" }, h("span"), h("span"), h("span"));

function buildResult(result) {
  if (result.view === "terminal") {
    const prompt = result.prompt ? `${result.prompt} ` : null;
    return h(
      "figure",
      { class: "result-window is-terminal", dir: "ltr", "aria-label": t("resultTerminal") },
      h("div", { class: "result-bar" }, windowDots(), h("span", { class: "result-title" }, result.title ?? t("terminal")), whereBadge(result.where, result.os)),
      h(
        "pre",
        { class: "result-terminal", tabindex: "0" },
        result.lines.map((line) =>
          h(
            "span",
            { class: "result-line" },
            prompt && line.startsWith(prompt)
              ? [h("span", { class: "result-prompt" }, result.prompt), " ", h("span", { class: "result-command" }, markedText(line.slice(prompt.length)))]
              : markedText(line),
          ),
        ),
      ),
    );
  }
  return h(
    "figure",
    { class: "result-window is-browser", "aria-label": t("resultBrowser") },
    h(
      "div",
      { class: "result-bar" },
      windowDots(),
      h("span", { class: "result-tab" }, result.title ?? result.url),
    ),
    h("div", { class: "result-address" }, h("span", { class: "result-url" }, result.url)),
    h(
      "div",
      { class: "result-page", tabindex: "0" },
      result.blocks.map((block) => {
        const [kind] = Object.keys(block);
        return RESULT_BLOCKS[kind](block[kind]);
      }),
    ),
  );
}

function exchangeHeading(http, result) {
  if (http && result) return t("exchangeAndResult");
  return http ? t("exchange") : t("result");
}

function buildExchange(storage) {
  let collapsed = storage.getItem(EXCHANGE_KEY) === "collapsed";
  const heading = h("h2", null, t("exchange"));
  const note = h("p", { class: "exchange-note" });
  const blocks = h("div", { class: "exchange-blocks" });
  const resultSlot = h("div", { class: "result-slot", "data-waiting": t("waitingScreen") });
  const body = h("div", { class: "exchange-body", id: "exchange-body" }, blocks, resultSlot);
  const toggle = h("button", { type: "button", class: "canvas-button exchange-toggle", "aria-controls": "exchange-body" });
  const applyCollapsed = () => {
    body.hidden = collapsed;
    toggle.textContent = collapsed ? t("show") : t("hide");
    toggle.setAttribute("aria-expanded", String(!collapsed));
  };
  toggle.addEventListener("click", () => {
    collapsed = !collapsed;
    storage.setItem(EXCHANGE_KEY, collapsed ? "collapsed" : "open");
    applyCollapsed();
  });
  applyCollapsed();
  const el = h(
    "section",
    { class: "exchange", "aria-label": t("exchangeRegion") },
    h("div", { class: "exchange-head" }, heading, note, toggle),
    body,
  );
  let response = null;
  let screen = null;
  return {
    el,
    show(http, result, tone) {
      el.hidden = !http && !result;
      el.className = ["exchange", http && "has-blocks", result && "has-result", tone && `tone-${tone}`].filter(Boolean).join(" ");
      heading.textContent = exchangeHeading(http, result);
      note.replaceChildren(...prose(http?.note ?? ""));
      setProseAttrs(note, http?.note ?? "");
      response = null;
      screen = result ? buildResult(result) : null;
      resultSlot.replaceChildren(...(screen ? [screen] : []));
      blocks.replaceChildren(
        ...EXCHANGE_PARTS.filter((key) => typeof http?.[key] === "string").map((key) => {
          const block = h(
            "figure",
            { class: `exchange-block is-${key}`, "data-waiting": t("waitingResponse") },
            h("figcaption", null, t("exchangePart", key)),
            h("pre", { tabindex: "0" }, h("code", null, markedText(http[key]))),
          );
          if (key === "response") response = block;
          return block;
        }),
      );
    },
    swapResult(result) {
      if (!screen || !result) return;
      const next = buildResult(result);
      next.classList.toggle("is-waiting", screen.classList.contains("is-waiting"));
      screen.replaceWith(next);
      screen = next;
    },
    arrived(yes) {
      response?.classList.toggle("is-waiting", !yes);
      screen?.classList.toggle("is-waiting", !yes);
    },
  };
}

function factLabels(lesson) {
  const labels = [];
  for (const step of lesson.steps) {
    for (const fact of step.facts ?? []) if (!labels.includes(fact.label)) labels.push(fact.label);
  }
  return labels;
}

export function renderLesson(shell, { lesson, progress: initialProgress, storage, onProgress, resume = null }) {
  document.title = `${lesson.title} | ${t("brand")}`;
  const unit = progressUnit(lesson);
  const tabs = HANDS_ON_TABS.filter((name) => (name === "lab" ? unit === "checklist" : name !== "code" || lesson.code));
  const debug = resume ?? debugParams(lesson, tabs);
  let progress = initialProgress;
  const lessonState = () => progress.lessons[lesson.id] ?? { seenSteps: [], checked: [] };
  const commit = (next) => {
    progress = next;
    saveProgress(storage, progress);
    refreshStatus();
    onProgress?.(progress);
  };

  const completeChip = h("span", { class: "chip chip-done" }, t("stateComplete"));
  const refreshStatus = () => {
    completeChip.hidden = !isLessonComplete(lesson, progress);
  };

  const header = h(
    "header",
    { class: "lesson-head" },
    h("p", { class: "breadcrumb" }, h("a", { href: "#/" }, t("track", lesson.track)), h("span", { "aria-hidden": "true" }, " / "), t("lessonNumber", lesson.number)),
    h(
      "div",
      { class: "lesson-head-row" },
      h("h1", { class: "lesson-title", ...proseAttrs(lesson.title) }, prose(lesson.title)),
      h(
        "div",
        { class: "chips" },
        h("span", { class: "chip" }, t("stepsChip", lesson.steps.length)),
        completeChip,
      ),
    ),
    h("p", { class: "lesson-summary", ...proseAttrs(lesson.summary) }, prose(lesson.summary)),
    h("p", { class: "lesson-needs" }, t("needs", needsFor(lesson))),
  );

  const tabButtons = new Map();
  const tabPanels = new Map();
  const tabLabels = { walkthrough: t("tabWalkthrough"), lab: lesson.kind === "lab" ? t("tabLab") : t("tabHandsOn"), code: t("tabCode") };
  const tablist = h(
    "div",
    { class: "tabs", role: "tablist", "aria-label": t("lessonSections") },
    tabs.map((name) => {
      const button = h(
        "button",
        { type: "button", class: "tab", role: "tab", id: `tab-${name}`, "aria-controls": `tabpanel-${name}`, onclick: () => selectTab(name) },
        tabLabels[name],
      );
      tabButtons.set(name, button);
      return button;
    }),
  );
  tablist.addEventListener("keydown", (event) => {
    const { forward, backward } = arrowKeys();
    if (event.key !== forward && event.key !== backward) return;
    const current = tabs.findIndex((name) => tabButtons.get(name) === document.activeElement);
    if (current === -1) return;
    const next = tabs[(current + (event.key === forward ? 1 : tabs.length - 1)) % tabs.length];
    selectTab(next);
    tabButtons.get(next).focus();
    event.preventDefault();
  });

  let activeTab = "walkthrough";
  function selectTab(name) {
    activeTab = name;
    for (const tab of tabs) {
      const selected = tab === name;
      tabButtons.get(tab).setAttribute("aria-selected", String(selected));
      tabButtons.get(tab).tabIndex = selected ? 0 : -1;
      tabPanels.get(tab).hidden = !selected;
    }
  }

  const labels = factLabels(lesson);
  const factValues = new Map();
  const factStrip = labels.length
    ? h(
        "dl",
        { class: "facts" },
        labels.map((label) => {
          const value = h("dd", null, "-");
          factValues.set(label, value);
          return h("div", { class: "fact" }, h("dt", proseAttrs(label), prose(label)), value);
        }),
      )
    : null;

  const canvas = h("div", { class: "canvas" });
  const pauseButton = h("button", { type: "button", class: "canvas-button", "aria-pressed": "false", onclick: () => diagram.togglePause() }, t("pause"));
  const replayButton = h("button", { type: "button", class: "canvas-button", onclick: () => diagram.replay() }, t("replay"));
  const legendItems = new Map();
  const usedTones = TONES.filter((tone) => lesson.steps.some((step) => step.flow?.tone === tone));
  const legend = usedTones.length === 0 ? null : h(
    "ul",
    { class: "legend", "aria-label": t("flowColours") },
    usedTones.map((tone) => {
      const item = h("li", { class: `legend-item tone-${tone}` }, h("span", { class: "legend-swatch", "aria-hidden": "true" }), t("tone", tone));
      legendItems.set(tone, item);
      return item;
    }),
  );
  const canvasCard = h(
    "div",
    { class: "canvas-card" },
    h("div", { class: "canvas-top" }, factStrip ?? h("span"), h("div", { class: "canvas-controls" }, replayButton, pauseButton)),
    canvas,
    legend,
  );

  const timelineCount = h("span", { class: "timeline-count" });
  const timelineSteps = lesson.steps.map((_, i) =>
    h(
      "li",
      null,
      h(
        "button",
        { type: "button", class: "timeline-step", onclick: () => (introOpen && i === stepper.index ? startLesson() : stepper.goTo(i)) },
        h("span", { class: "timeline-dot" }, String(i + 1)),
        h("span", { class: "timeline-title", ...proseAttrs(stepTitle(lesson, i)) }, prose(stepTitle(lesson, i))),
      ),
    ),
  );
  const timeline = h(
    "nav",
    { class: "timeline", "aria-label": t("inThisLesson") },
    h("div", { class: "timeline-head" }, h("h2", null, t("inThisLesson")), timelineCount),
    h("ol", { class: "timeline-steps", style: `--steps:${lesson.steps.length}` }, timelineSteps),
  );

  const exchange = buildExchange(storage);
  const walkthrough = h(
    "div",
    { class: `walkthrough${lesson.steps.some((step) => step.http || step.result) ? " has-exchange" : ""}` },
    canvasCard,
    exchange.el,
    timeline,
  );

  const stepCounter = h("span", { class: "step-counter" });
  const toneTag = h("span", { class: "tone-tag" });
  const caption = h("p", { class: "caption", "aria-live": "polite" });
  const detail = h("div", { class: "step-detail" });
  let introOpen = Boolean(lesson.intro?.length) && (debug.intro || (lessonState().seenSteps.length === 0 && debug.step === null));
  const startLesson = () => {
    introOpen = false;
    showStep(stepper.index);
  };
  const backButton = h("button", {
    type: "button",
    class: "button button-quiet",
    onclick: () => {
      stepper.prev();
      revealDiagram();
    },
  }, t("back"));
  const nextButton = h("button", {
    type: "button",
    class: "button button-primary",
    onclick: () => {
      revealDiagram();
      if (introOpen) {
        startLesson();
      } else if (stepper.index === lesson.steps.length - 1) {
        const finalTab = unit === "steps" ? (lesson.code ? "code" : null) : "lab";
        if (finalTab === null) {
          window.location.hash = "#/";
          return;
        }
        selectTab(finalTab);
        tabButtons.get(finalTab).focus();
      } else {
        stepper.next();
      }
    },
  });
  const learn = lesson.learn?.length
    ? h(
        "section",
        { class: "learn" },
        h("h2", null, t("youWillLearn")),
        h("ul", null, lesson.learn.map((item) => h("li", proseAttrs(item), prose(item)))),
      )
    : null;

  const stepCard = h(
    "section",
    { class: "step-card", "aria-label": t("currentStep") },
    h("div", { class: "step-card-head" }, stepCounter, toneTag),
    caption,
    detail,
    h("div", { class: "step-actions" }, backButton, nextButton),
  );
  shell.panel.replaceChildren(stepCard, learn);
  shell.setPanel(true);

  // On a phone the panel sits below the whole walkthrough, so the step text would come after the exchange.
  const narrow = typeof window.matchMedia === "function" ? window.matchMedia("(max-width: 959px)") : null;
  const placeStepCard = () => (narrow?.matches ? canvasCard.after(stepCard) : shell.panel.prepend(stepCard));
  narrow?.addEventListener("change", placeStepCard);
  function revealDiagram() {
    if (narrow?.matches && canvasCard.getBoundingClientRect().top < 0) canvasCard.scrollIntoView({ block: "start" });
  }
  placeStepCard();

  const diagram = createDiagram(canvas, lesson.diagram, {
    onArrival: (arrived) => exchange.arrived(arrived),
    onPlayState: (paused) => {
      pauseButton.textContent = paused ? t("play") : t("pause");
      pauseButton.setAttribute("aria-pressed", String(paused));
    },
  });
  if (!diagram.animated) canvasCard.classList.add("is-static");

  const showIntro = () => {
    stepCounter.textContent = t("introCounter", lesson.steps.length);
    toneTag.hidden = true;
    caption.textContent = t("beforeYouStart");
    setProseAttrs(caption, caption.textContent);
    detail.replaceChildren(...renderBlocks(lesson.intro, storage));
    detail.scrollTop = 0;
    backButton.disabled = true;
    nextButton.textContent = t("start");
  };

  const showStep = (index) => {
    const step = lesson.steps[index];
    const last = index === lesson.steps.length - 1;
    const tone = step.flow?.tone ?? null;
    exchange.show(step.http, pickResult(step.result, readOs(storage)), tone);
    diagram.render(computeFrame(lesson.diagram, step));
    for (const [name, item] of legendItems) item.classList.toggle("is-active", name === tone);
    for (const [label, value] of factValues) {
      const fact = step.facts?.find((f) => f.label === label);
      value.textContent = fact ? String(fact.value) : "-";
      value.parentElement.classList.toggle("is-empty", !fact);
    }
    timelineCount.textContent = t("stepOf", index + 1, lesson.steps.length);
    if (introOpen) {
      showIntro();
      return;
    }
    caption.replaceChildren(...prose(step.caption));
    setProseAttrs(caption, step.caption);
    detail.replaceChildren(...renderBlocks(step.detail ?? [], storage, (os) => Array.isArray(step.result) && exchange.swapResult(pickResult(step.result, os))));
    detail.scrollTop = 0;
    stepCounter.textContent = t("stepCounter", index + 1, lesson.steps.length);
    toneTag.hidden = false;
    toneTag.textContent = t("toneTag", tone);
    toneTag.className = `tone-tag${tone ? ` tone-${tone}` : ""}`;
    backButton.disabled = index === 0;
    const finish = lesson.kind === "lab" ? t("goToLab") : unit === "checklist" ? t("goToExercise") : lesson.code ? t("showCode") : t("backToLessons");
    nextButton.replaceChildren(...prose(last ? finish : t("nextStep", stepTitle(lesson, index + 1))));
    commit(markStepSeen(progress, lesson.id, index));
    const seen = lessonState().seenSteps;
    timelineSteps.forEach((item, i) => {
      const button = item.firstChild;
      button.classList.toggle("is-current", i === index);
      button.classList.toggle("is-seen", seen.includes(i));
      if (i === index) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });
  };

  const stepper = createStepper(lesson.steps.length, (index) => {
    introOpen = false;
    showStep(index);
  });

  const onKey = (event) => {
    if (activeTab !== "walkthrough") return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || isTyping(event.target)) return;
    const { forward, backward } = arrowKeys();
    if (introOpen && event.key === forward) startLesson();
    else if (introOpen && event.key === backward) return;
    else if (event.key === forward) stepper.next();
    else if (event.key === backward) stepper.prev();
    else return;
    event.preventDefault();
  };
  document.addEventListener("keydown", onKey);

  const code = lesson.code ? buildCode(lesson.code) : null;

  const checklist =
    unit === "checklist" && lesson.checklist?.length
      ? buildChecklist(lesson.checklist, {
          checked: () => lessonState().checked,
          onToggle: (itemId) => commit(toggleChecked(progress, lesson.id, itemId)),
        })
      : null;

  const panels = {
    walkthrough,
    lab: checklist ? h("div", { class: "lab-pane" }, lesson.kind === "lab" ? buildLab(lesson.lab, checklist) : checklist) : null,
    code: code ?? h("p", { class: "empty-note" }, t("noCode")),
  };
  for (const name of tabs) {
    tabPanels.set(name, h("section", { class: `tabpanel tabpanel-${name}`, role: "tabpanel", id: `tabpanel-${name}`, "aria-labelledby": `tab-${name}` }, panels[name]));
  }

  shell.stage.replaceChildren(h("div", { class: "lesson" }, header, tablist, ...tabPanels.values()));
  selectTab(debug.tab);
  refreshStatus();
  if (debug.step > 0) stepper.goTo(debug.step);
  else showStep(0);
  if (debug.t !== null) diagram.seek(debug.t);

  return {
    destroy() {
      document.removeEventListener("keydown", onKey);
      narrow?.removeEventListener("change", placeStepCard);
      diagram.destroy();
    },
    snapshot: () => ({
      tab: activeTab,
      step: stepper.index,
      t: null,
      intro: introOpen,
    }),
  };
}

function codePane(side, fallback) {
  const title = side.title ?? fallback;
  return h(
    "figure",
    { class: "code-pane" },
    h("figcaption", proseAttrs(title), prose(title)),
    h("pre", null, h("code", { "data-lang": side.lang }, side.source)),
  );
}

function buildCode(code) {
  return h(
    "div",
    { class: "code-view" },
    h("div", { class: "code-pair" }, codePane(code.before, t("before")), codePane(code.after, t("after"))),
    h("p", { class: "code-explanation", ...proseAttrs(code.explanation) }, prose(code.explanation)),
  );
}

const table = (cls, head, rows) =>
  h(
    "div",
    { class: "lab-table-wrap", tabindex: "0" },
    h(
      "table",
      { class: `lab-table ${cls}`, dir: "ltr" },
      h("thead", null, h("tr", null, head.map((cell) => h("th", { scope: "col" }, cell)))),
      h("tbody", null, rows.map((row) => h("tr", null, row.map((cell) => h("td", null, cell))))),
    ),
  );

function buildLab(lab, checklist) {
  return h(
    "section",
    { class: "lab", "aria-labelledby": "lab-title" },
    h("h2", { id: "lab-title" }, t("labBuild")),
    h("p", { class: "lab-intro" }, t("labBuildIntro")),
    h("h3", { class: "lab-subhead" }, t("labDevices")),
    table("lab-devices", [t("colName"), t("colModel")], lab.devices.map((d) => [d.name, d.model])),
    h("h3", { class: "lab-subhead" }, t("labCables")),
    table(
      "lab-cables",
      [t("colFrom"), t("colPort"), t("colTo"), t("colPort"), t("colCable")],
      lab.links.map((l) => [l.from, l.fromPort, l.to, l.toPort, CABLE_LABELS[l.cable]]),
    ),
    checklist,
  );
}

function expectToggle(expect) {
  const box = h("div", { class: "expect", hidden: true }, buildResult(expect));
  const button = h("button", {
    type: "button",
    class: "button button-quiet expect-toggle",
    "aria-expanded": "false",
    onclick: () => {
      box.hidden = !box.hidden;
      button.setAttribute("aria-expanded", String(!box.hidden));
      button.textContent = box.hidden ? t("showExpected") : t("hideExpected");
    },
  }, t("showExpected"));
  return [button, box];
}

function buildChecklist(items, { checked, onToggle }) {
  return h(
    "section",
    { class: "checklist", "aria-labelledby": "checklist-title" },
    h("h2", { id: "checklist-title" }, t("checklist")),
    h(
      "ul",
      { class: "checklist-items" },
      items.map((item) => {
        const id = `check-${item.id}`;
        return h(
          "li",
          null,
          h("input", {
            type: "checkbox",
            id,
            checked: checked().includes(item.id),
            onchange: () => onToggle(item.id),
          }),
          h("div", { class: "checklist-body" }, h("label", { for: id, ...proseAttrs(item.text) }, prose(item.text)), item.expect ? expectToggle(item.expect) : null),
        );
      }),
    ),
  );
}
