# CCNA batch 0: engine implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the copied security-course engine into the bilingual CCNA course engine (Arabic, Packet Tracer labs, network diagram nodes) and prove it with lesson 0 in English and Arabic.

**Architecture:** Port the security course's finished i18n layer as a snapshot, then change the lesson schema, lesson page and diagram engine for networking content. Lessons stay ES modules validated by `validateLesson`; Arabic overlays stay positional and validated by `validateOverlay`.

**Tech Stack:** Vite 6, vanilla JS, Vitest 3 with jsdom, self-hosted @fontsource fonts.

**Spec:** `docs/superpowers/specs/2026-11-29-ccna-course-design.md` (read it first), with `docs/curriculum.md` for lesson 0's row.

## Global Constraints

- Never edit anything in `~/Projects/web-pentest-course`, `~/Projects/docker-course` or `~/Projects/kubernetes-course`. Copying files out of `web-pentest-course` is the only allowed access.
- Never commit. Each task ends by showing `git status --short`; the user approves commits.
- Name: "Networks from zero" / "الشبكات من الصفر".
- Storage keys: `ccna-progress`, `ccna-theme`, `ccna-lang`, `ccna-exchange`, `ccna-os`, probe `ccna-probe`.
- `where` values: `host` or `device:<name>`, name matching `^[A-Za-z0-9][A-Za-z0-9_.-]{0,40}$`.
- OS values: `windows`, `macos`, `linux`. Code langs: `ios`, `bash`, `powershell`, `text`, `json`, `yaml`, `python`, `http`.
- Lab cables: `copper-straight`, `copper-cross`, `fiber`, `serial`, `console`. Link media: `copper`, `fiber`, `trunk`, `wireless`, `serial`.
- No em or en dashes in any text. No code comments unless they explain a non-obvious why.
- Addresses only from 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24, 2001:db8::/32 or RFC 1918.
- Dev server: `127.0.0.1:4300`, strict port.
- "skip tests": update existing tests to the new rules and add only the tests named in this plan.

## Review Focus

1. **Arabic page with lab tables and IOS output.** Device names, ports, cables, commands and output stay LTR inside an RTL page. Pinned in Task 4 (DOM test on `dir`).
2. **Storage that throws** (private window, blocked site data). The OS tab choice falls back to the first tab and nothing crashes. Pinned in Task 4.
3. **Stale progress** under `ccna-progress` naming a lesson that no longer exists (`14-ip-addresses` after Task 6). The home page renders. Pinned in Task 2.
4. **An overlay that translates what must not be translated** in a lab (device names, ports, cables, `expect` output). The validator rejects it. Pinned in Task 3.
5. **A diagram link to an unknown node, or an unknown node kind or medium.** The validator reports it instead of the diagram silently drawing nothing. Pinned in Task 3.

---

### Task 1: Port the Arabic engine snapshot and rebrand

**Files:**
- Copy from `~/Projects/web-pentest-course/site/`: `src/i18n.js`, `src/lesson-overlay.js`, `src/dom.js`, `src/main.js`, `src/shell.js`, `src/pages/home.js`, `src/pages/lesson.js`, `src/engine/diagram.js`, `src/styles.css`, `test/overlays.test.js`, `src/lessons/ar/14-ip-addresses.js`
- Create: `site/src/lessons/ar/index.js`
- Modify: `package.json`, `site/index.html`, `site/src/progress.js`, `vite.config.js`

**Interfaces:**
- Produces: `t(key, ...args)`, `currentLang()`, `isRtl()`, `prose(text)`, `STRINGS.{en,ar}` from `i18n.js`; `localizeLesson(lesson, overlay)` and `validateOverlay(lesson, overlay) -> string[]` from `lesson-overlay.js`; `overlays` (object keyed by lesson id) from `lessons/ar/index.js`.

- [ ] **Step 1:** Before copying, `diff` each file against its counterpart here and list any change in our copy that is not in theirs. Expected: none (our copy is older). If there is one, stop and report it.
- [ ] **Step 2:** Copy the files. Add `"@fontsource/ibm-plex-sans-arabic": "^5.3.0"` to `devDependencies` and run `npm install`. If `ar/14-ip-addresses.js` does not validate against our `14-ip-addresses.js` (their English may have moved on), copy their English `14-ip-addresses.js` too; it is replaced in Task 6 anyway.
- [ ] **Step 3:** `lessons/ar/index.js` exports `overlays = { "14-ip-addresses": ipAddresses }`.
- [ ] **Step 4:** Rewrite the validator and merge tests in `overlays.test.js` to use an inline fixture lesson instead of `00-burp`, keeping every assertion's intent (non-translatable fields, code block must be `null`, entry-count mismatch, 14-character Arabic title, dash rejection, dropped code spans, duplicate fact labels, empty strings allowed). The `latinRuns` and string-table tests stay as they are.
- [ ] **Step 5:** Rename every storage key to the Global Constraints values and every "Break the web" string (both languages, `index.html` title) to the course name. Set `server: { host: "127.0.0.1", port: 4300, strictPort: true }` in `vite.config.js`.
- [ ] **Step 6:** Verify.
  - Run: `npx vitest run && npx vite build`. Expected: all pass, build succeeds.
  - Run: `grep -rn "wpc-\|Break the web\|اكسر" site/src site/index.html`. Expected: no output.
- [ ] **Step 7:** Show `git status --short`.

### Task 2: Remove flag labs and dead code

**Files:**
- Delete: `site/src/flags.js`, `site/test/flags.test.js`, `site/test/flag-hashes.test.js` (if copied)
- Modify: `site/src/progress.js`, `site/test/progress.test.js`, `site/src/pages/lesson.js`, `site/src/pages/home.js`, `site/src/i18n.js`, `site/src/styles.css`

**Interfaces:**
- Produces: `progressUnit(lesson) -> "steps" | "checklist"` (labs and exercises are `checklist`, walkthroughs `steps`). `markFlagSolved` and `solvedFlags` no longer exist.

- [ ] **Step 1:** Add test `progress ignores lessons that no longer exist` in `progress.test.js`: storage holding `{"14-ip-addresses": {"seenSteps":[0,1],"checked":["c1"]}}` under `ccna-progress`, `loadProgress` returns it without throwing, and `isLessonComplete` for a current lesson is unaffected. Also add a jsdom test in `lessons.test.js` or a new `home.test.js` that renders the home page with that storage and expects no throw.
- [ ] **Step 2:** Run it. This guards existing behaviour, so it may already pass; if it fails, the fix belongs in this task. Report which.
- [ ] **Step 3:** Remove flag checking, flag cards, hints, the lab port chip, the start command box, "unlocks when you capture a flag" text, the `flags` progress unit, their UI strings in both languages and their CSS. Remove the `toolbox` and `container` where badges and `toolboxHint`.
- [ ] **Step 4:** Run: `npx vitest run && npx vite build`. Expected: pass.
- [ ] **Step 5:** Run: `grep -rn "flag\|toolbox\|container:" site/src --include=*.js | grep -v lessons/`. Expected: no output.
- [ ] **Step 6:** Ask the user whether to delete `toolbox/Dockerfile` (spec: asked before deleting). Show `git status --short`.

### Task 3: Lesson schema and overlay shape for networking

**Files:**
- Modify: `site/src/lesson-schema.js`, `site/src/lesson-overlay.js`
- Test: `site/test/lesson-schema.test.js`, `site/test/overlays.test.js`

**Interfaces:**
- Produces, for Tasks 4 to 6: the lesson shape below, and `NODE_KINDS`, `LINK_MEDIA`, `CABLES`, `OSES`, `CODE_LANGS` exported from `lesson-schema.js`.
  - `diagram.links?: [{ from, to, medium }]`
  - code block: `{ code, lang?, where?, os? }`; terminal result: `{ view: "terminal", title?, prompt?, lines, where?, os? }`
  - `kind: "lab"` requires `lab: { devices: [{ name, model }], links: [{ from, fromPort, to, toPort, cable }] }` and a non-empty `checklist`
  - checklist item: `{ id, text, expect? }`, `expect` being a terminal result
  - `walkthrough`: `code` optional; when present `{ before: {lang, source, title?}, after: {lang, source, title?}, explanation }`
  - `NODE_KINDS = ["browser","attacker","server","db","service","bot","router","switch","l3switch","hub","firewall","ap","wlc","pc","laptop","phone","printer","ipphone","modem","cloud"]`

- [ ] **Step 1:** Replace the `base()` fixture in `lesson-schema.test.js` with a lab lesson: nodes `r1` (router) and `s1` (switch), link `{ from: "r1", to: "s1", medium: "copper" }`, `lab.devices` R1 `ISR4331` and S1 `2960-24TT`, one `lab.links` entry with `cable: "copper-straight"`, checklist item with `expect`. Write these tests, keeping the existing step/flow/duplicate-checklist tests adapted to it:
  - `accepts a valid lab lesson` → `[]`
  - `walkthrough may omit code` → `[]`
  - `lab requires devices, links and a checklist` → contains `"... lab.devices must not be empty"`, `"... lab.links must not be empty"`, `"... kind 'lab' needs a checklist"`
  - `lab link cable must be known` (`cable: "rope"`) → `"... lab link 0 cable must be one of copper-straight, copper-cross, fiber, serial, console"`
  - `lab link must name known devices` (`to: "S9"`) → `"... lab link 0 to 'S9' is not a lab device"`
  - `where accepts host and device:<name>` → `[]`; `where: "toolbox"` → `"... step 0 where must be host or device:<name>"`
  - `os must be windows, macos or linux` (`os: "beos"`) → `"... step 0 detail block 0 is invalid"`
  - `diagram link must join known nodes with a known medium` (`to: "zz"`, then `medium: "string"`) → `"... diagram link 0 to 'zz' is not a node"`, `"... diagram link 0 medium must be one of copper, fiber, trunk, wireless, serial"`
  - `node kind must be known` (`kind: "toaster"`) → `"... node 'r1' kind 'toaster' is unknown"`
  - `checklist expect must be a terminal view` (`expect: { view: "browser" }`) → `"... checklist item 'c1' expect must be a terminal view"`
- [ ] **Step 2:** Run: `npx vitest run site/test/lesson-schema.test.js`. Expected: the new tests FAIL.
- [ ] **Step 3:** Implement in `lesson-schema.js`. Remove flag validation and `HEX64`.
- [ ] **Step 4:** In `lesson-overlay.js`, change `SHAPE`: drop `lab.flags`; add `checklist: [{ text: TEXT }]` (keep), `code: { explanation: TEXT, before: { title: TEXT }, after: { title: TEXT } }`. `lab.*`, `expect`, `links`, `os` and `where` stay non-translatable. Add test `validator rejects translated lab devices and expect output` to `overlays.test.js` with an inline lab fixture: overlay `{ lab: { devices: [{ name: "م" }] }, checklist: [{ expect: { lines: ["x"] } }] }` → errors include `"lab.devices[0].name is not a translatable field"` and `"checklist[0].expect.lines is not a translatable field"` (match the validator's existing message format; adjust the expected strings to it if they differ, keeping the field paths).
- [ ] **Step 5:** Run: `npx vitest run`. Expected: all pass, except `lessons.test.js` may fail on `14-ip-addresses` (it uses `toolbox`). If so, that lesson is replaced in Task 6; mark it `test.skip` with no comment until then, and say so.
- [ ] **Step 6:** Show `git status --short`.

### Task 4: Lesson page: lab pane, OS tabs, device badges, "You need" line

**Files:**
- Modify: `site/src/pages/lesson.js`, `site/src/i18n.js`, `site/src/styles.css`
- Test: `site/test/lesson-page.test.js` (new, jsdom)

**Interfaces:**
- Consumes: Task 3 lesson shape; `t()`, `isRtl()` from Task 1.
- Produces: `needsFor(lesson) -> "packetTracer" | "computer" | "nothing"` exported from `lesson.js` (`lab` → packetTracer; any `where: "host"` block, result or checklist expect → computer; else nothing).

- [ ] **Step 1:** Write `lesson-page.test.js` rendering a fixture lab lesson with `renderLesson` into jsdom:
  - `needsFor` returns `packetTracer`, `computer`, `nothing` for a lab, an exercise with a host block, and a walkthrough with only `device:` blocks.
  - three consecutive host code blocks with `os` render one tab group with three tabs; clicking `macos` shows only the macOS block and writes `ccna-os` = `macos`.
  - with a storage whose `getItem` and `setItem` throw, the group renders with `windows` selected and clicking a tab does not throw.
  - in Arabic (`setLang(storage, "ar")`), the lab device table, `where` badge for `device:R1`, and every `expect` terminal have `dir="ltr"`.
- [ ] **Step 2:** Run: `npx vitest run site/test/lesson-page.test.js`. Expected: FAIL.
- [ ] **Step 3:** Implement:
  - `where` badge: `host` → "Your computer" / "جهازك"; `device:R1` → device icon plus "R1".
  - OS tab group over consecutive host blocks or results with `os`, labels Windows / macOS / Linux in both languages, choice stored under `ccna-os` with try/catch.
  - Lab pane: heading "Build it in Packet Tracer" / "ابنِها في Packet Tracer", a devices table (name, model) and a cables table (from, port, to, port, cable), then the checklist; an item with `expect` gets a "Show expected output" / "اعرض الناتج المتوقع" toggle revealing the terminal view.
  - "You need" line under the lesson title from `needsFor`, strings in both languages.
  - Code pair tab labels from `code.before.title` / `code.after.title`, falling back to "Before" / "After" and "قبل" / "بعد".
- [ ] **Step 4:** Run: `npx vitest run && npx vite build`. Expected: pass. The UI string-table test confirms both languages have every key.
- [ ] **Step 5:** Show `git status --short`.

### Task 5: Network diagram nodes and links

**Files:**
- Modify: `site/src/engine/iso.js`, `site/src/engine/diagram.js`, `site/src/styles.css`, `site/src/i18n.js` (kind names for the diagram's accessible description, both languages)

**Interfaces:**
- Consumes: `NODE_KINDS`, `LINK_MEDIA` from Task 3.
- Produces: `isoObject(kind)`, `kindIcon(kind)` and `OBJECT_TOP[kind]` for every kind in `NODE_KINDS`; `renderDiagram` draws `diagram.links` under the nodes.

- [ ] **Step 1:** Add to `frame.test.js` or a new `diagram.test.js` (jsdom): rendering a diagram with one node of every kind in `NODE_KINDS` produces one `.node.kind-<kind>` group each with a non-empty object group, and a diagram with one link per medium produces `.link.medium-<medium>` elements. Run it. Expected: FAIL for the new kinds.
- [ ] **Step 2:** Draw each new kind in the existing isometric style (`box`, `cylinder`, slabs, the current palette tokens), readable at the current node size in both themes. Router: low box with a round top. Switch: flat wide box with a port row; l3switch adds a distinct top mark. Hub: smaller flat box. Firewall: brick-faced box. AP: puck with antenna arcs. WLC: rack unit. PC: tower plus monitor. Laptop: reuse `laptop()`. Phone: slab. Printer, IP phone, modem, cloud as their everyday shapes. Each gets a 16px icon for the node pill.
- [ ] **Step 3:** Links: drawn on the floor between node tiles before nodes. copper solid, fiber solid in the accent colour, trunk thicker double line, wireless dashed arcs, serial zig-zag or dotted. Highlighted when either end is highlighted in the step.
- [ ] **Step 4:** Run: `npx vitest run && npx vite build`. Expected: pass.
- [ ] **Step 5:** Visual check: start `npx vite` (port 4300), open a scratch route or the lesson 0 diagram with Playwright, screenshot every kind in light and dark, desktop and 390px wide. Expected: every object recognisable, no clipping, labels readable. Fix and repeat until it is.
- [ ] **Step 6:** Show `git status --short`.

### Task 6: Lesson 0 in English and Arabic

**Files:**
- Create: `site/src/lessons/00-start-here.js`, `site/src/lessons/ar/00-start-here.js`
- Delete: `site/src/lessons/14-ip-addresses.js`, `site/src/lessons/ar/14-ip-addresses.js`
- Modify: `site/src/lessons/index.js`, `site/src/lessons/ar/index.js`, `site/test/lessons.test.js` (remove any skip from Task 3)

**Interfaces:**
- Consumes: everything above.

- [ ] **Step 1:** Read `docs/reference-lessons/*.js` and the curriculum row for lesson 0. Write `00-start-here.js`: `kind: "exercise"`, track "Start here", 6 to 8 steps, a day-in-the-life diagram (laptop, switch, router, cloud, server, linked copper and wireless), one step that tours the simulated terminal with a `device:R1` `show ip interface brief` result, one OS-tabbed host block (`hostname` on Windows, macOS, Linux), facts with at most 4 distinct labels, a short checklist (open your terminal, run `hostname`, find the step list, switch language). Plain language for someone who has never configured anything.
- [ ] **Step 2:** Write the Arabic overlay in Modern Standard Arabic following the security course's bilingual rules (term in Arabic with the English in brackets on first use, code spans unchanged, `null` for code blocks).
- [ ] **Step 3:** Run: `npx vitest run && npx vite build`. Expected: pass, `validateLesson` and `validateOverlay` both `[]`.
- [ ] **Step 4:** Clarity review: pipe the English lesson source to `codex exec -s read-only --skip-git-repo-check -C /tmp "Review this lesson for a reader with no technical background: list anything unclear, any term used before it is explained, and any factual error."`. Fix what is right; report what was rejected and why.
- [ ] **Step 5:** Visual check with Playwright on 127.0.0.1:4300: lesson 0 in English and Arabic, light and dark, desktop and 390px. Expected: RTL layout mirrored, code, terminals and diagram LTR, OS tabs working, no horizontal page scroll.
- [ ] **Step 6:** Run `grep -rnP "\x{2014}|\x{2013}" site docs`. Expected: no output. Show `git status --short` and `git diff --stat`, and hand over to the user for review and the commit decision.
