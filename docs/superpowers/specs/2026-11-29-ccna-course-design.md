# CCNA course design

## Intent

A bilingual (English and Modern Standard Arabic) interactive course that takes someone with no
technical background through the whole of roadmap.sh/network-engineer and every CCNA 200-301 exam
topic (v1.1 and v2.0). The user's words: "tuts for non tech people, everything big or small".
The 185-lesson curriculum in [`docs/curriculum.md`](../../curriculum.md) is approved.

The site reuses the engine of `~/Projects/web-pentest-course`: isometric animated diagrams, a
stepper, terminal and browser result panels, checklists and local progress.

## Goals

- Every lesson in the curriculum is built, in English and Arabic, and passes `validateLesson` and
  the overlay check.
- A learner with nothing but a browser can follow tracks 0 to 6. Cisco configuration is readable in
  the simulated terminal without owning anything.
- Lab lessons let the learner build the same network in Cisco Packet Tracer and check their own
  work against the expected output.
- Exercises on the learner's own computer show the Windows, macOS and Linux command for each step.

## Non-goals

- Shipping Packet Tracer `.pkt` or `.pka` files. They need the Packet Tracer app, which is not
  available here.
- Automatic grading of labs (no flags, no paste-and-check).
- Docker labs for learners. The audience is non-technical; Docker is not part of the course.
- Languages other than English and Arabic.

## Anti-goals

- Jargon before the plain picture. A lesson that only makes sense to someone who already knows
  networking has failed, however accurate it is.
- An Arabic command, config line or CLI output that differs from the English one.
- Exercises that change the learner's network settings. Exercises only read.
- Real personal data. Addresses come from documentation ranges (192.0.2.0/24, 198.51.100.0/24,
  203.0.113.0/24, 2001:db8::/32) or RFC 1918 ranges; MACs and hostnames are invented.
- Em dashes anywhere (CLAUDE.md).

## Approaches considered

**Lab checking (user picked A on 2026-11-29).**
- **A, chosen: checklist.** Each lab item says what to run and shows the expected output; the
  learner compares and ticks. Reuses the exercise checklist. Works with any Packet Tracer version.
- B: paste and check. The learner pastes `show` output and the page checks it. More feedback, but
  much more engine work and brittle across output formats.
- C: Packet Tracer activity files with built-in grading. Best experience, but every file has to be
  built by hand in the app.

**Arabic engine (Claude's call).**
- **Chosen: port the security course's finished i18n work.** It already has the EN / ع switch,
  RTL CSS, the IBM Plex Sans Arabic font, per-lesson overlay files (`lessons/ar/<id>.js`) merged by
  position with per-string English fallback, and an overlay validator. Its design doc is
  `~/Projects/web-pentest-course/docs/superpowers/specs/2026-11-29-bilingual-ar-en-design.md`, and
  every rule in it applies here (MSA, term in Arabic with English in brackets on first use, code and
  terminals stay LTR, 14-character step titles in Arabic too).
- Rebuilding it from scratch was rejected: same result, more work, and the two courses would drift.
- That folder has no commits and is still changing. The port copies a snapshot of its engine files
  into this repo. Nothing in `~/Projects/web-pentest-course` is edited.

## Decisions

### Made by the user
- Labs use Cisco Packet Tracer, checked by checklist (approach A).
- Arabic is Modern Standard Arabic.
- All 185 lessons, covering CCNA v1.1 and v2.0.

### Claude's calls (the user can change any of these)
- **Name:** "Networks from zero" / "الشبكات من الصفر". Plain, says who it is for.
- **Default language:** English, as in the security course, with the choice remembered. A `?lang=ar`
  link opens it in Arabic, so an Arabic audience can be sent straight there.
- **Storage keys:** `ccna-progress`, `ccna-theme`, `ccna-lang`.
- **Lesson ids:** two digits below 100 (`07-speed-words`), three from 100 (`100-ntp-config`), as in
  the curriculum.

## Engine changes

### 1. Port, rebrand, clean up
- Copy the security course's current `i18n.js`, `lesson-overlay.js`, `dom.js`, `main.js`,
  `shell.js`, `pages/*`, `engine/diagram.js`, `styles.css` and `test/overlays.test.js`, plus the
  `@fontsource/ibm-plex-sans-arabic` dependency.
- Rebrand every "Break the web" string (both languages) and rename the storage keys.
- Remove what only the Docker/flag labs used: `flags.js`, flag hashing, the lab port chip, the
  "start the lab" command box, the flag cards, and their tests.
- Remove `toolbox/Dockerfile` (the course has no Docker labs). Asked of the user before deleting.

### 2. Lesson schema
- **`where`** becomes `host` (the learner's own computer) or `device:<name>` (a Cisco device, for
  example `device:R1`, either simulated or in Packet Tracer). `toolbox` and `container:` go.
- **OS variants.** A code block may carry `os: "windows" | "macos" | "linux"`. Consecutive host
  blocks with `os` render as one block with three tabs, and the learner's last choice is remembered.
  A terminal `result` may carry `os` the same way.
- **Code languages** become `ios`, `bash`, `powershell`, `text`, `json`, `yaml`, `python`, `http`.
- **Walkthroughs** no longer require a `code` pair. When a lesson has one, it is a config pair
  (for example "before" and "after", or "what you type" and "what it means").
- **Labs** (`kind: "lab"`) require a `lab` object and a `checklist`:
  - `lab.devices`: list of `{ name, model }`, for example `{ name: "R1", model: "ISR4331" }`. Only
    models present in Packet Tracer.
  - `lab.links`: list of `{ from, fromPort, to, toPort, cable }`, cable one of `copper-straight`,
    `copper-cross`, `fiber`, `serial`, `console`.
  - Each `checklist` item may carry `expect` (a terminal view, same shape as `result`) showing the
    output the learner should see. Items keep their `id` and `text`.
- The overlay shape gains `checklist[i].text` (already there) and drops `lab.flags`.

### 3. Diagram nodes
New kinds in `iso.js` and `diagram.js`, drawn in the existing isometric style, each with an icon:
`router`, `switch`, `l3switch`, `hub`, `firewall`, `ap`, `wlc`, `pc`, `laptop`, `phone`, `printer`,
`ipphone`, `modem`, `cloud`, `server` (kept). Links gain a `medium` (`copper`, `fiber`, `trunk`,
`wireless`, `serial`) drawn as different line styles. The old security kinds (`attacker`, `bot`,
`browser`, `db`, `service`) are kept, since a few lessons (attacks, web, DNS) use them.

### 4. Lesson page
- Lab pane: a "Build it in Packet Tracer" section listing devices and cables as a table, then the
  checklist, where each item can expand to show its expected output.
- OS tabs for host code blocks and terminal results.
- A plain "You need: nothing / your computer / Packet Tracer" line under each lesson title.

### 5. First lesson as proof
Replace `14-ip-addresses` with `00-start-here` in English and Arabic. It uses the new node kinds,
an OS-tabbed host block, and the new schema. Lesson 8 or 9 can follow as a second proof if the
first exposes gaps.

## Writing lessons

- Each lesson follows the format in `site/src/lesson-schema.js` and the reference lessons in
  `docs/reference-lessons/`, adapted to the schema changes above.
- **Voice:** an everyday picture first, then the term, then what really happens on the wire, then
  the Cisco commands with realistic output, then exam traps for CCNA lessons. Short sentences.
- **IOS output** is realistic for IOS XE on an ISR 4000 router and a Catalyst 2960/9200 switch, the
  models Packet Tracer offers, with documentation addressing.
- **Packet Tracer limits.** A lab only asks for features Packet Tracer supports. Where the exam
  topic needs something it lacks (VRRP and GLBP are the likely ones), that lesson stays a
  walkthrough and says so.
- **Arabic** ships with each batch, as the security course does: an overlay per lesson, then a
  second read for meaning drift, untranslated prose and broken code spans.
- **Review per batch:** a technical accuracy check (commands, output, exam facts), a plain-language
  check for a non-technical reader, and the Codex clarity review the user used on the security
  course (`codex exec -s read-only --skip-git-repo-check -C /tmp`, lesson source on stdin).
- Batches follow the build order in the curriculum. Each batch is reviewed by the user before the
  next starts.

## Constraints

- Host `hp`: KDE neon (Ubuntu 24.04). The dev server binds 127.0.0.1 on a port from 4300 up (4000,
  4001 and the security course's 4200+ are taken). Nothing changes host routes or firewall rules.
- Never touch `~/Projects/docker-course`, `~/Projects/kubernetes-course` or
  `~/Projects/web-pentest-course` (reading the last for the port is the only access).
- Never stop or remove Docker objects this course did not create. The course creates none.
- Never commit without the user's approval.
- "skip tests": no new unit tests beyond what keeps the build honest. The schema, overlay and
  lesson tests are updated to the new rules and must pass.

## Left to the builder

- Exact SVG shapes and icons for the new node kinds, as long as they match the existing style and
  read clearly in both themes.
- How the OS tabs and the lab device table look, matching existing components.
- The UI strings for new interface text, in both languages.

## Not verifiable here

- **Packet Tracer commands and output** cannot be run on this machine. Lab steps are written from
  Cisco documentation and known Packet Tracer behaviour, and marked as unverified until someone
  runs them in Packet Tracer. The user (or a tester) runs each batch's labs once and reports what
  differs.
