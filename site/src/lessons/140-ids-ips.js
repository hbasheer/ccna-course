export default {
  id: "140-ids-ips",
  number: 140,
  title: "IDS and IPS",
  track: "Network security",
  summary: "Compare a security camera with a guard who can stop people. An intrusion detection system watches a copy of the traffic and raises alerts; an intrusion prevention system sits in the path and drops attacks as they happen. See how both recognise attacks by signatures or by unusual behaviour, and why false positives matter.",
  kind: "walkthrough",
  learn: [
    "How an IDS watches traffic and raises alerts",
    "How an IPS sits inline and blocks attacks",
    "How signature-based and anomaly-based detection differ",
    "What false positives and false negatives are",
    "Where IDS and IPS run: network, host and NGFW",
  ],
  intro: [
    { p: "A stateful firewall from lesson 138 lets in traffic that someone inside asked for, and traffic to services that are meant to be public, like the web server. Attacks can hide inside that allowed traffic. Intrusion detection and prevention look inside it for signs of attack." },
    { p: "Think of a shop. A security camera records everything and an operator gets an alert when something looks wrong, but the camera itself stops nobody. A guard at the door can stop a known shoplifter on the spot. Here an attacker on the internet targets the company web server, behind FW1." },
  ],
  diagram: {
    nodes: [
      { id: "attacker", label: "Attacker 203.0.113.66", kind: "attacker", x: 0, y: 360 },
      { id: "fw1", label: "FW1", kind: "firewall", x: 400, y: 360 },
      { id: "ips", label: "IPS, inline", kind: "firewall", x: 800, y: 360 },
      { id: "sw1", label: "SW1", kind: "switch", x: 1200, y: 360 },
      { id: "web", label: "Web server 192.168.1.10", kind: "server", x: 1600, y: 360 },
      { id: "ids", label: "IDS sensor", kind: "service", x: 1200, y: 0 },
    ],
    links: [
      { from: "attacker", to: "fw1", medium: "fiber" },
      { from: "fw1", to: "ips", medium: "copper" },
      { from: "ips", to: "sw1", medium: "copper" },
      { from: "sw1", to: "web", medium: "copper" },
      { from: "sw1", to: "ids", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "IDS",
      caption: "An intrusion detection system, IDS, receives a copy of the traffic, for example from a switch port that mirrors everything, and analyses it. When it spots an attack, it raises an alert for the security team. It does not sit in the path, so it cannot stop the attack itself.",
      show: ["attacker", "fw1", "sw1", "web", "ids"],
      highlight: ["ids"],
      flow: { from: "sw1", to: "ids", label: "copy of the traffic", tone: "response" },
      facts: [{ label: "System", value: "IDS" }, { label: "Behaviour", value: "watches and alerts" }],
      detail: [
        { p: "The switch feature that copies traffic is called port mirroring, or SPAN on Cisco switches; the capture in lesson 121 used the same idea. Because an IDS is out of the path, a slow or broken IDS never affects users." },
      ],
    },
    {
      title: "IPS",
      caption: "An intrusion prevention system, IPS, sits inline: every packet passes through it. When it recognises an attack, it drops the packets, and can block the source for a while. This attack never reaches the web server.",
      show: ["attacker", "fw1", "ips", "sw1", "web"],
      highlight: ["ips"],
      flow: { from: "attacker", to: "ips", label: "attack dropped inline", tone: "request" },
      facts: [{ label: "System", value: "IPS" }, { label: "Behaviour", value: "inline, blocks" }],
      detail: [
        { p: "Being inline has a cost: the IPS must keep up with all the traffic, and if it fails, traffic may stop. Many IPS devices can be set to fail open, letting traffic through unchecked, or fail closed, stopping it, depending on what matters more." },
      ],
    },
    {
      title: "Signatures",
      caption: "Signature-based detection compares traffic with a database of known attack patterns, much like antivirus. It is reliable for attacks it knows, but misses an attack that matches none of its signatures, such as a brand new one, and its signatures must be updated constantly.",
      show: ["attacker", "ips", "web"],
      highlight: ["ips"],
      facts: [{ label: "System", value: "signature-based" }, { label: "Behaviour", value: "matches known attacks" }],
      detail: [
        { p: "An attack that exploits a flaw nobody knew about yet is called a zero-day attack. Vendors publish new signatures, sometimes within hours of an attack being discovered." },
      ],
    },
    {
      title: "Anomalies",
      caption: "Anomaly-based detection first learns what normal traffic looks like, then alerts on anything unusual: a PC suddenly contacting hundreds of addresses, or large transfers at three in the morning. It can catch new attacks, but raises more false alarms.",
      show: ["attacker", "ips", "sw1", "web", "ids"],
      highlight: ["ids"],
      facts: [{ label: "System", value: "anomaly-based" }, { label: "Behaviour", value: "flags the unusual" }],
      detail: [
        { p: "Normal changes over time, a new application or a busy season, so the baseline has to be relearnt. Many products combine both methods." },
      ],
    },
    {
      title: "False alarms",
      caption: "A false positive is harmless traffic flagged as an attack; a false negative is a real attack missed. On an IDS, false positives waste the team's time. On an IPS they are worse: legitimate traffic is blocked, and users can lose access to the services they need.",
      show: ["ips", "sw1", "web"],
      highlight: ["ips"],
      facts: [{ label: "System", value: "tuning" }, { label: "Behaviour", value: "fewer false alarms" }],
      detail: [
        { p: "Tuning means switching off signatures that do not apply, such as attacks on software the company does not run, and adjusting thresholds. A new IPS is often run in detect-only mode for a while before it is allowed to block." },
      ],
    },
    {
      title: "Where",
      caption: "Network-based systems watch a whole network segment. Host-based systems run as software on a server or PC and see what happens on that machine, even inside encrypted traffic. A next-generation firewall, from lesson 138, usually has an IPS built in.",
      show: ["fw1", "ips", "web", "ids"],
      highlight: ["fw1", "web"],
      facts: [{ label: "System", value: "network, host, NGFW" }, { label: "Behaviour", value: "layers of detection" }],
      detail: [
        { p: "Cisco's NGFWs use the open source Snort engine for their IPS. Alerts from all these systems are usually collected in one place, a SIEM, so the security team can see an attack across the whole network." },
        { warn: "For the exam: an IDS receives a copy of traffic, out of band, and only alerts; an IPS sits inline and can drop malicious traffic. Detection is signature-based, matching known attacks, or anomaly-based, flagging unusual behaviour. False positives flag harmless traffic; false negatives miss attacks. NGFWs commonly include an IPS." },
      ],
    },
  ],
};
