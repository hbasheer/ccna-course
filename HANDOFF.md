# Handoff: CCNA tutorials site (Arabic + English)

Start here. This folder was scaffolded from `~/Projects/web-pentest-course` (the "Break the web" security course) on 2026-11-29. The user wants a CCNA course built the same way: same layout, same isometric animated diagrams, same components. It must be **bilingual: Arabic and English**.

## What is already here

- `site/`: the full engine copied unchanged:
  - Vite + vanilla JS, hash router.
  - Isometric SVG diagrams (`engine/iso.js`, `diagram.js`, `scene.js`).
  - Stepper, lesson page with HTTP panel / fake terminal / fake browser results, facts strip, checklist, progress in localStorage.
  - `styles.css` with self-hosted fonts.
  - 41 tests pass (`npx vitest run`).
- `site/src/lessons/14-ip-addresses.js`: one lesson from the security course, registered only so the site runs. Replace it.
- `docs/reference-lessons/`: three finished lessons showing the data format at its best (IP addresses, switches/VLANs/ARP, port scanning). Read them before writing a lesson.
- `toolbox/Dockerfile`: the security course's tools container (Debian bookworm, nmap, tcpdump, dig, curl, iproute2...). Adapt it for networking labs.
- Not done yet:
  - Branding still says "Break the web" (`site/index.html`, `site/src/shell.js`).
  - `localStorage` keys are `wpc-progress` / `wpc-theme`. Rename them (e.g. `ccna-`) so the two sites do not share progress.
- `git init` done, **nothing committed**. The user reviews before any commit; never commit without asking.

## Lesson format (see lesson-schema.js and the reference lessons)

Each lesson is an ES module:
- `id`, `number`, `title`, `track`, `summary`, `kind` (`lab` | `exercise` | `walkthrough`).
- `learn` (3 to 5), `intro` (at most 4 blocks).
- A diagram (`nodes` with kind browser/attacker/server/db/service/bot on a 160-unit grid, neighbours 320 apart).
- `steps[]`, 6 to 10, each with:
  - `title` (14 chars max), `caption`, and `detail` (2 to 4 blocks: p / code / tip / warn / try).
  - Optionally `http`, `result` (terminal or browser view), `facts` (4 distinct labels max per lesson).
  - One `flow` (label 24 chars max).
- A `checklist` for exercises, or a `code` pair for walkthroughs.
- Every code block and terminal result has `where`: `host` | `toolbox` | `container:<name>`.
- `validateLesson` must return `[]`.

CCNA will likely need new node kinds (router, switch, firewall, access point, PC) in `diagram.js`/`iso.js`. Add them in the same visual style.

## Bilingual decision still open (ask the user first)

The recommendation given to the user, not yet confirmed:
- **Separate Arabic text file per lesson.** For example, `lessons/ar/<id>.js` holds only translatable text, keyed to the English lesson.
- Commands, CLI output, configs and diagram labels are shared and stay English and left-to-right.
- If an Arabic string is missing, fall back to English.
- A header switch (EN / ع) remembered in localStorage, plus a `?lang=ar` URL parameter.
- `dir="rtl"` for the page in Arabic. Code, terminals and diagrams stay LTR.
- Technical terms are written in Arabic with the English term in brackets on first use.

Also unanswered: Modern Standard Arabic or a dialect. Both questions belong in the design step, before any building.

## Content source

**The user's direction (2026-11-29): "take the CCNA course and explain everything".** This is the whole CCNA course, not a selection.
- Every topic in the current Cisco CCNA 200-301 blueprint gets a lesson, or a clearly named part of one.
- Each is explained from first principles for someone who has never configured a router: what it is, why it exists, what really happens on the wire, the IOS commands with realistic output, and the common exam traps.
- Breadth and depth both matter. Do not skip a topic because it is hard to demo; where there is no lab, use an animated walkthrough with realistic CLI output.

**Backbone: https://roadmap.sh/network-engineer (user, 2026-11-29).**
- The course follows that roadmap in order and covers every topic on it, the same way `~/Projects/web-pentest-course` follows roadmap.sh/cyber-security.
- Read its topic list (the page is client-rendered; its data lives in the public `kamranahmedse/developer-roadmap` GitHub repo under `src/data/roadmaps/network-engineer/`).
- Then build `docs/curriculum.md` with a coverage table: every roadmap topic id maps to a lesson, and every CCNA 200-301 blueprint item maps to a lesson too.
- Where the two overlap, one lesson covers both. Where CCNA goes deeper (e.g. OSPF, STP, ACLs, IOS configuration), CCNA depth wins.

The CCNA blueprint's six domains:
1. Network fundamentals
2. Network access
3. IP connectivity
4. IP services
5. Security fundamentals
6. Automation and programmability

Write a `docs/curriculum.md` mapping every exam topic to a lesson before writing lessons, as the security course did (`~/Projects/web-pentest-course/docs/curriculum.md` is the model).

Hands-on options to decide with the user:
- Linux network namespaces / containers for routing, VLANs, NAT and ACL concepts.
- FRRouting in containers for OSPF.
- Cisco IOS command walkthroughs shown as terminal results (no Cisco images are available locally).
- Containerlab, or Packet Tracer on the host if the user has it.

## Machine facts (host `hp`)

- KDE neon (Ubuntu 24.04, apt), not Arch. The CLAUDE.md machines table is stale.
- NordVPN on the host blocks Docker bridge-published ports. Use `network_mode: host` and bind to 127.0.0.1. NordVPN also intercepts DNS.
- Ports 4000/4001 are taken by another app; the security course used 4200+.
- Anything that changes routes or firewall rules runs in a container with its own network namespace, never on the host network.
- No personal data in lessons: use documentation ranges (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24) and made-up MACs and hostnames.

## How the user likes to work (from the security course)

- Brainstorm, then a design doc, then a plan, then subagent-driven development with a ledger.
- Review each batch of lessons.
- A Codex CLI clarity review is used as a second opinion: `codex exec -s read-only --skip-git-repo-check -C /tmp`, with the lesson source piped on stdin. The bwrap sandbox fails here.
- Lessons were rewritten until clear.
- "skip tests": no new unit tests beyond what keeps the build honest.
- No em dashes in any text.
- Show what really happens: real command output, fake terminal and browser windows with realistic data, tutorial-depth detail per step.
