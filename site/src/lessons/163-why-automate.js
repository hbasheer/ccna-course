export default {
  id: "163-why-automate",
  number: 163,
  title: "Why automate networks",
  track: "Automation",
  summary: "Compare changing the NTP server on 200 switches by hand with doing it in one script. See how manual work costs time, causes typing mistakes and lets configurations drift apart, how automation brings speed, consistency and compliance checks, and why automation also repeats mistakes at scale unless it is tested and reviewed.",
  kind: "walkthrough",
  learn: [
    "What manual, device-by-device changes cost",
    "How mistakes and configuration drift creep in",
    "How a script makes the same change everywhere",
    "How templates and compliance checks keep devices consistent",
    "Why automation needs testing and review",
  ],
  intro: [
    { p: "Until now, every change in this course was typed by hand on one device. That works for R1 and a few switches. A company with 200 switches, many sites and frequent changes cannot work that way. Lesson 46 wrote a first shell script; this track shows how networks are automated properly." },
    { p: "Think of a hotel replacing the lock codes on 200 rooms. Walking to each door and typing the code takes all day, and someone will mistype a few. A central system that sends the new code to every lock at once takes minutes and gets them all right. Here the company must point all its switches at a new NTP server, 203.0.113.124." },
  ],
  diagram: {
    nodes: [
      { id: "engineer", label: "Engineer", kind: "laptop", x: 0, y: 360 },
      { id: "script", label: "Automation script", kind: "service", x: 520, y: 360 },
      { id: "sw1", label: "SW1", kind: "switch", x: 1040, y: 0 },
      { id: "sw2", label: "SW2", kind: "switch", x: 1040, y: 360 },
      { id: "swn", label: "SW200", kind: "switch", x: 1040, y: 720 },
    ],
    links: [
      { from: "engineer", to: "script", medium: "copper" },
      { from: "script", to: "sw1", medium: "copper" },
      { from: "script", to: "sw2", medium: "copper" },
      { from: "script", to: "swn", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "By hand",
      caption: "By hand, the engineer opens an SSH session to each switch, enters configuration mode, types the new ntp server line, removes the old one, saves and moves on. At about five minutes per switch, 200 switches take over 16 hours of careful, repetitive typing.",
      show: ["engineer", "sw1", "sw2", "swn"],
      highlight: ["engineer"],
      flow: { from: "engineer", to: "sw1", label: "SSH, type, save, repeat", tone: "request" },
      facts: [{ label: "Approach", value: "device by device" }, { label: "Result", value: "16 hours for 200" }],
      detail: [
        { code: "configure terminal\nno ntp server 203.0.113.123\nntp server 203.0.113.124\nend\ncopy running-config startup-config", lang: "ios", where: "device:SW1" },
        { p: "The commands are the ones from lesson 100. The work is not hard, but for people it is slow, boring and easy to get wrong, while computers repeat it quickly and exactly." },
      ],
    },
    {
      title: "Mistakes",
      caption: "Repetition breeds errors: a mistyped address on switch 37, a switch skipped because it was offline, a forgotten save on another. Over months, small manual differences pile up and no two switches are quite the same. That is configuration drift.",
      show: ["sw1", "sw2", "swn"],
      highlight: ["swn"],
      facts: [{ label: "Approach", value: "manual changes" }, { label: "Result", value: "errors and drift" }],
      detail: [
        { p: "Drift makes troubleshooting harder, because a fix that works on one switch may not work on another, and it makes security audits painful. Human configuration mistakes are a common cause of outages." },
      ],
    },
    {
      title: "Script",
      caption: "With automation, the engineer describes the change once and a script or tool applies it to every switch in the list, in parallel. The 200 switches are done in minutes, each with exactly the same commands, and the tool reports which ones succeeded and which failed.",
      show: ["engineer", "script", "sw1", "sw2", "swn"],
      highlight: ["script"],
      flow: { from: "script", to: "sw2", label: "same change to all 200", tone: "request" },
      facts: [{ label: "Approach", value: "automation" }, { label: "Result", value: "minutes, identical" }],
      detail: [
        { p: "A switch that was offline appears in the report as failed, so nothing is silently skipped. Lessons 170 to 173 build these scripts and tools: Python, Netmiko, Ansible and Terraform." },
      ],
    },
    {
      title: "Consistency",
      caption: "Automation also keeps devices the same over time. A template, or golden configuration, says what every switch should contain. A compliance check compares each switch with it every night and reports, or fixes, any drift.",
      show: ["script", "sw1", "sw2", "swn"],
      highlight: ["sw1", "sw2", "swn"],
      facts: [{ label: "Approach", value: "templates, compliance" }, { label: "Result", value: "no drift" }],
      detail: [
        { p: "New devices get their whole configuration from the template, so a new site is ready in hours instead of days. Lesson 164 compares the ways of managing a network, from device by device to infrastructure as code." },
      ],
    },
    {
      title: "Scale",
      caption: "The benefits add up: changes are faster and repeatable, people spend time on design instead of typing, and every change is recorded. Automation also makes data collection easy: gathering the software version of every device takes seconds, not a day.",
      show: ["engineer", "script", "sw1", "sw2", "swn"],
      highlight: ["engineer"],
      facts: [{ label: "Approach", value: "automation at scale" }, { label: "Result", value: "fast, repeatable, recorded" }],
      detail: [
        { p: "The same skills apply to the cloud networks of lessons 158 to 162, which are managed through APIs from the start, as lesson 168 explains." },
      ],
    },
    {
      title: "Care",
      caption: "Automation repeats mistakes as fast as it repeats good changes: a wrong line pushed to 200 switches breaks 200 switches. So changes are tested in a lab, tried on one or two devices first, reviewed by a colleague and kept in version control, so they can be undone.",
      show: ["engineer", "script", "sw1"],
      highlight: ["sw1"],
      facts: [{ label: "Approach", value: "test, pilot, review" }, { label: "Result", value: "safe automation" }],
      detail: [
        { p: "Version control, usually git, keeps every version of every script and template with who changed what and why, the same idea as documenting fixes in lesson 148." },
        { warn: "For the exam: automation reduces manual effort, configuration errors and drift, and makes changes faster, consistent and repeatable across many devices. Templates and compliance checks keep configurations standard. Automation can also spread mistakes quickly, so test, pilot and review changes." },
      ],
    },
  ],
};
