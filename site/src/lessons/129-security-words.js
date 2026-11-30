export default {
  id: "129-security-words",
  number: 129,
  title: "Threats, vulnerabilities, exploits and mitigations",
  track: "Network security",
  summary: "Learn the words security people use, through a house: the valuables are assets, an unlocked window is a vulnerability, a burglar is a threat, climbing through the window is an exploit, and a lock is a mitigation. Then map each word onto a real router, and meet risk and the CIA triad.",
  kind: "walkthrough",
  learn: [
    "What assets, vulnerabilities, threats and exploits are",
    "What mitigations are, and why layers of them help",
    "How risk combines likelihood and impact",
    "What confidentiality, integrity and availability mean",
    "How these words apply to a real network",
  ],
  intro: [
    { p: "This track is about protecting networks. Security has its own vocabulary, and the CCNA expects you to use it precisely. The words are easy once they are tied to something familiar, then to the network." },
    { p: "Think of a house. Inside are things worth protecting; a back window has a broken latch; a burglar is walking down the street; climbing through that window is how he would get in; and a new lock stops him. Here the house is R1, the office router, which faces the internet." },
  ],
  diagram: {
    nodes: [
      { id: "attacker", label: "Attacker", kind: "attacker", x: 0, y: 360 },
      { id: "internet", label: "Internet", kind: "cloud", x: 400, y: 360 },
      { id: "r1", label: "R1, old software", kind: "router", x: 800, y: 360 },
      { id: "srv", label: "File server", kind: "server", x: 1200, y: 0 },
      { id: "pcs", label: "Staff PCs", kind: "pc", x: 1200, y: 720 },
    ],
    links: [
      { from: "attacker", to: "internet", medium: "fiber" },
      { from: "internet", to: "r1", medium: "fiber" },
      { from: "r1", to: "srv", medium: "copper" },
      { from: "r1", to: "pcs", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "Assets",
      caption: "An asset is anything worth protecting. In the house, jewellery and family photos. In the office, the files on the server, the staff PCs, the router itself, and simply the network being available when people need it.",
      show: ["r1", "srv", "pcs"],
      highlight: ["srv", "pcs"],
      facts: [{ label: "Word", value: "asset" }, { label: "Example", value: "files, devices, uptime" }],
      detail: [
        { p: "Knowing which assets matter most decides where effort goes. A customer database deserves more protection than a printer, though both need some." },
      ],
    },
    {
      title: "Vulnerability",
      caption: "A vulnerability is a weakness that could be used to cause harm: the broken window latch. R1 runs old software with a known flaw in its web interface, and that interface is reachable from the internet.",
      show: ["internet", "r1"],
      highlight: ["r1"],
      facts: [{ label: "Word", value: "vulnerability" }, { label: "Example", value: "unpatched software" }],
      detail: [
        { p: "Other common vulnerabilities are default passwords, unnecessary open services, misconfigurations and staff who have never been shown how attacks work. Publicly known software flaws get an ID in the form CVE, year, number, so everyone can refer to the same problem." },
      ],
    },
    {
      title: "Threat",
      caption: "A threat is anyone or anything that could cause harm: the burglar. Here, an attacker scanning the internet for routers with that flaw. Threats can also be insiders, mistakes, or even a flood in the server room.",
      show: ["attacker", "internet", "r1"],
      highlight: ["attacker"],
      facts: [{ label: "Word", value: "threat" }, { label: "Example", value: "an attacker, or a mistake" }],
      detail: [
        { p: "The person or group behind a deliberate attack is a threat actor. A vulnerability with no threat able to reach it is low risk; a threat with no vulnerability to use has nothing to do." },
      ],
    },
    {
      title: "Exploit",
      caption: "An exploit is the actual method or code that uses a vulnerability: climbing through the window. The attacker runs an exploit against R1's web interface and gains control of the router.",
      show: ["attacker", "internet", "r1"],
      highlight: ["r1"],
      flow: { from: "attacker", to: "r1", label: "exploit for the known flaw", tone: "request" },
      facts: [{ label: "Word", value: "exploit" }, { label: "Example", value: "attack code" }],
      detail: [
        { p: "Exploits for well-known flaws are often freely available, so even unskilled attackers can use them. A zero-day is an exploit for a flaw the vendor does not yet know about, so no patch exists." },
      ],
    },
    {
      title: "Mitigation",
      caption: "A mitigation reduces the chance or the damage of an attack: the new lock. Updating R1's software removes the flaw; turning off the web interface on the internet side removes the way in; an ACL limiting management to the office adds another layer.",
      show: ["attacker", "internet", "r1"],
      highlight: ["r1"],
      facts: [{ label: "Word", value: "mitigation" }, { label: "Example", value: "patch, disable, filter" }],
      detail: [
        { p: "Using several layers, so one failure is not a disaster, is called defence in depth. Later lessons add the layers one by one: passwords, SSH, AAA, firewalls, ACLs and switch security." },
      ],
    },
    {
      title: "Risk",
      caption: "Risk combines how likely something is with how much harm it would do. An internet-facing router with a famous flaw is high likelihood and high impact: fix it first. A theoretical flaw on an isolated test device can wait.",
      show: ["attacker", "internet", "r1", "srv", "pcs"],
      highlight: ["r1"],
      facts: [{ label: "Word", value: "risk" }, { label: "Example", value: "likelihood and impact" }],
      detail: [
        { p: "Risk can be reduced with mitigations, transferred, for example with insurance, avoided by not doing something, or accepted when the cost of fixing outweighs the danger. No network can remove all risk." },
      ],
    },
    {
      title: "CIA",
      caption: "Security aims at three goals, the CIA triad. Confidentiality: only the right people can read the data. Integrity: data is not changed without permission. Availability: systems work when they are needed. Every attack harms at least one of them.",
      show: ["r1", "srv", "pcs"],
      highlight: ["srv"],
      facts: [{ label: "Word", value: "CIA triad" }, { label: "Example", value: "read, change, use" }],
      detail: [
        { p: "Stealing files attacks confidentiality; altering a payment attacks integrity; flooding a server attacks availability, as lesson 131 shows." },
        { warn: "For the exam: a vulnerability is a weakness; a threat is a potential danger that could use it; an exploit is the method or code that uses the vulnerability; a mitigation reduces the risk. Security protects confidentiality, integrity and availability." },
      ],
    },
  ],
};
