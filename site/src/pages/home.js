import { h } from "../dom.js";
import { isLessonComplete } from "../progress.js";
import { progressCount } from "../shell.js";
import { currentLang, prose, proseAttrs, t } from "../i18n.js";

function lessonState(lesson, progress) {
  if (isLessonComplete(lesson, progress)) return { text: t("stateComplete"), cls: "is-complete" };
  const { done, total, unit } = progressCount(lesson, progress);
  if (unit !== "steps" && done > 0) return { text: t("statePartial", done, total, unit), cls: "is-started" };
  if ((progress.lessons[lesson.id]?.seenSteps?.length ?? 0) > 0) return { text: t("stateStarted"), cls: "is-started" };
  return { text: t("stateNotStarted"), cls: "" };
}

function lessonCard(lesson, progress) {
  const state = lessonState(lesson, progress);
  const { done, total, unit } = progressCount(lesson, progress);
  return h(
    "li",
    null,
    h(
      "a",
      { class: `lesson-card ${state.cls}`.trim(), href: `#/lesson/${lesson.id}` },
      h("span", { class: "lesson-card-number", "aria-hidden": "true" }, String(lesson.number).padStart(2, "0")),
      h("span", { class: "lesson-card-track" }, t("track", lesson.track)),
      h("span", { class: "lesson-card-title", ...proseAttrs(lesson.title) }, h("span", { class: "sr-only", lang: currentLang() }, t("lessonPrefix", lesson.number)), prose(lesson.title)),
      h("span", { class: "lesson-card-summary", ...proseAttrs(lesson.summary) }, prose(lesson.summary)),
      h(
        "span",
        { class: "lesson-card-foot" },
        h("span", { class: "lesson-card-state" }, state.text),
        h("span", { class: "lesson-card-count" }, t("unitCount", done, total, unit)),
      ),
    ),
  );
}

export function renderHome(shell, { lessons, progress }) {
  document.title = t("brand");
  shell.setPanel(false);
  const done = lessons.filter((l) => isLessonComplete(l, progress)).length;
  const percent = lessons.length ? Math.round((done / lessons.length) * 100) : 0;

  const intro = h(
    "header",
    { class: "home-head" },
    h("h1", { class: "home-title" }, t("homeTitle")),
    h("p", { class: "home-lede" }, t("homeLede")),
  );

  if (lessons.length === 0) {
    shell.stage.replaceChildren(
      h(
        "div",
        { class: "home" },
        intro,
        h(
          "section",
          { class: "empty" },
          h("h2", null, t("emptyTitle")),
          h("p", null, t("emptyBody", h("code", null, "site/src/lessons/index.js"))),
        ),
      ),
    );
    return;
  }

  shell.stage.replaceChildren(
    h(
      "div",
      { class: "home" },
      intro,
      h(
        "div",
        { class: "home-progress" },
        h("span", { class: "home-progress-label" }, t("homeProgress", done, lessons.length)),
        h(
          "span",
          { class: "meter meter-wide", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": percent, "aria-label": t("courseProgress") },
          h("span", { style: `width:${percent}%` }),
        ),
      ),
      h("ol", { class: "lesson-cards" }, lessons.map((l) => lessonCard(l, progress))),
    ),
  );
}

export function renderNotFound(shell) {
  document.title = `${t("notFoundTitle")} | ${t("brand")}`;
  shell.setPanel(false);
  shell.stage.replaceChildren(
    h(
      "div",
      { class: "not-found" },
      h("h1", null, t("notFoundHeading")),
      h("p", null, t("notFoundBody")),
      h("a", { class: "button button-primary", href: "#/" }, t("backToLessons")),
    ),
  );
}
