export default {
  id: "148-troubleshooting-method",
  number: 148,
  title: "A troubleshooting method: top-down, bottom-up, divide and conquer",
  track: "Troubleshooting",
  summary: "Work through a call that says the internet is down with a method instead of guesses. Gather the facts, then test layer by layer from the bottom up, from the top down, or from the middle with divide and conquer, follow the path, compare with a working device, change one thing at a time and write everything down.",
  kind: "walkthrough",
  learn: [
    "How to gather the facts before touching anything",
    "How bottom-up and top-down troubleshooting work",
    "Why divide and conquer is often fastest",
    "How following the path and comparing with a working device help",
    "Why you change one thing at a time and document it",
  ],
  intro: [
    { p: "Every engineer gets the call: the internet is down. Sometimes it is a cable, sometimes DNS, sometimes one website. Guessing and changing things at random wastes time and can make it worse. A method finds the cause in a few tests, and the OSI model from lessons 20 and 21 gives the method its structure." },
    { p: "Think of a doctor. They ask questions first, then test in a sensible order, from the simplest checks to the specialist ones, and note every result. They do not prescribe three medicines at once and hope. Here Sara, at PC1 on the office LAN, says the internet is down." },
  ],
  diagram: {
    nodes: [
      { id: "pc1", label: "Sara's PC1 192.168.1.23", kind: "pc", x: 0, y: 360 },
      { id: "sw1", label: "SW1", kind: "switch", x: 400, y: 360 },
      { id: "r1", label: "R1 192.168.1.1", kind: "router", x: 800, y: 360 },
      { id: "dns", label: "DNS server 203.0.113.53", kind: "server", x: 1200, y: 0 },
      { id: "site", label: "Website", kind: "server", x: 1200, y: 720 },
    ],
    links: [
      { from: "pc1", to: "sw1", medium: "copper" },
      { from: "sw1", to: "r1", medium: "copper" },
      { from: "r1", to: "dns", medium: "fiber" },
      { from: "r1", to: "site", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "Facts",
      caption: "First gather facts. What exactly fails: every website, one website, or email too? Since when? Is it only Sara, or her whole floor? Did anything change, a new cable, an update, a move? The answers often point straight at the cause.",
      show: ["pc1", "sw1", "r1", "dns", "site"],
      highlight: ["pc1"],
      facts: [{ label: "Method", value: "define the problem" }, { label: "Starts at", value: "questions" }],
      detail: [
        { p: "Write the problem down in one sentence, for example: since 9:00, PC1 cannot open any website; colleagues are fine. That sentence already says the internet itself is working, because colleagues reach it." },
      ],
    },
    {
      title: "Bottom-up",
      caption: "Bottom-up starts at layer 1 and climbs. Is the cable plugged in and the link light on? Does PC1 have an address? Can it ping its gateway, R1? Then the DNS server, then the website. The first test that fails shows the layer of the problem.",
      show: ["pc1", "sw1", "r1", "dns", "site"],
      highlight: ["pc1", "sw1"],
      flow: { from: "pc1", to: "sw1", label: "layer 1 first", tone: "request" },
      facts: [{ label: "Method", value: "bottom-up" }, { label: "Starts at", value: "layer 1, the cable" }],
      detail: [
        { p: "Bottom-up is thorough and suits problems that smell physical: a new desk, a moved PC, a single user. It can be slow when the problem is high up, because every lower layer is checked first." },
      ],
    },
    {
      title: "Top-down",
      caption: "Top-down starts at the application and works down. What does the browser say? Does another browser or another website work? Top-down suits problems that look like they belong to one program, such as one website failing while everything else works.",
      show: ["pc1", "site"],
      highlight: ["site"],
      facts: [{ label: "Method", value: "top-down" }, { label: "Starts at", value: "layer 7, the app" }],
      detail: [
        { p: "The browser's error message is a clue in itself: a name that cannot be found points at DNS, a timeout at the network, and a page with an error code at the server." },
      ],
    },
    {
      title: "Divide",
      caption: "Divide and conquer starts in the middle, usually layer 3: ping the gateway. If it answers, layers 1 to 3 on the LAN work, so look higher. If it does not, look lower. Each test halves the places the problem can hide.",
      show: ["pc1", "sw1", "r1"],
      highlight: ["r1"],
      flow: { from: "pc1", to: "r1", label: "ping 192.168.1.1", tone: "request" },
      facts: [{ label: "Method", value: "divide and conquer" }, { label: "Starts at", value: "layer 3, the middle" }],
      detail: [
        { p: "Experienced engineers use it most, because one ping rules out half the possibilities at once. Here Sara's ping to 192.168.1.1 works, so the cable, switch port and addressing are fine." },
      ],
    },
    {
      title: "Path",
      caption: "Next, follow the path the traffic takes, testing hop by hop: PC1 pings 203.0.113.53 by address, and it works. But the website's name does not resolve. So the path is fine and DNS is the problem. Comparing with a colleague's working PC shows Sara's DNS setting is different.",
      show: ["pc1", "sw1", "r1", "dns", "site"],
      highlight: ["dns"],
      flow: { from: "pc1", to: "dns", label: "address works, name fails", tone: "request" },
      facts: [{ label: "Method", value: "follow the path, compare" }, { label: "Starts at", value: "a working device" }],
      detail: [
        { p: "Comparing with something that works is called spot the difference: same model, same network, different result. The difference is usually the cause. Lessons 149 to 154 cover the tools these tests use." },
      ],
    },
    {
      title: "Fix",
      caption: "Change one thing at a time, then test again. Sara's DNS setting is put back to automatic, the website opens, and she confirms everything works. Finally, write down the symptom, the cause, the fix and the time, so the next person solves it faster.",
      show: ["pc1", "dns", "site"],
      highlight: ["pc1"],
      facts: [{ label: "Method", value: "fix, verify, document" }, { label: "Starts at", value: "one change at a time" }],
      detail: [
        { p: "Changing several things at once may fix the problem without anyone knowing which change did it, or add a new problem. If a change does not help, undo it before trying the next." },
        { warn: "Key points: gather the facts first. Bottom-up starts at the physical layer, top-down at the application, and divide and conquer in the middle, usually with a ping. Follow the path and compare with a working device. Change one thing at a time, verify with the user, and document the cause and the fix." },
      ],
    },
  ],
};
