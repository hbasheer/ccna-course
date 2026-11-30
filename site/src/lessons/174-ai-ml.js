export default {
  id: "174-ai-ml",
  number: 174,
  title: "AI and machine learning in network operations",
  track: "Automation",
  summary: "See how artificial intelligence helps run networks. Machine learning learns what normal looks like from the network's own data, so predictive AI can warn that a link is about to fail and anomaly detection can flag unusual behaviour. Generative AI explains configurations, drafts scripts and summarises logs, but its answers must always be checked.",
  kind: "walkthrough",
  learn: [
    "What AI and machine learning mean",
    "How predictive AI spots a failing link before it fails",
    "How anomaly detection learns a baseline",
    "What generative AI can do for network engineers",
    "Why AI output must be checked, and what never to share",
  ],
  intro: [
    { p: "Networks produce huge amounts of data: interface counters, logs, flows and wireless measurements, every few seconds from every device. No person can watch it all. Machine learning can, and lessons 176 to 181 show how that data is collected. Generative AI adds a different kind of help: it reads and writes text." },
    { p: "Think of an experienced mechanic who, from the sound of an engine, knows a part will fail next month, and an assistant who can explain any manual in plain words. One predicts, the other explains. Here the company's controller analyses data from its switches and links, and an engineer asks an AI assistant about a configuration." },
  ],
  diagram: {
    nodes: [
      { id: "devices", label: "Switches and routers", kind: "switch", x: 0, y: 360 },
      { id: "analytics", label: "ML analytics in the controller", kind: "service", x: 560, y: 0 },
      { id: "assistant", label: "Generative AI assistant", kind: "bot", x: 560, y: 720 },
      { id: "engineer", label: "Engineer", kind: "laptop", x: 1120, y: 360 },
    ],
    links: [
      { from: "devices", to: "analytics", medium: "copper" },
      { from: "analytics", to: "engineer", medium: "copper" },
      { from: "assistant", to: "engineer", medium: "wireless" },
    ],
  },
  steps: [
    {
      title: "AI and ML",
      caption: "Artificial intelligence, AI, is the broad idea of computers doing tasks that seem to need intelligence. Machine learning, ML, is the main way it is done today: instead of following rules written by people, a program learns patterns from large amounts of example data.",
      show: ["devices", "analytics"],
      highlight: ["analytics"],
      facts: [{ label: "Kind", value: "AI and ML" }, { label: "Example", value: "learn from data" }],
      detail: [
        { p: "Rules say: alert if errors exceed 100. Learning says: this link normally shows 3 errors an hour on weekdays; today it shows 40 and rising. The second catches problems no one thought to write a rule for." },
      ],
    },
    {
      title: "Predictive",
      caption: "Predictive AI uses past data to forecast what will happen. On the uplink from SW1, the optical signal has weakened slightly every week and CRC errors are creeping up. The model, trained on many such links, warns that this one is likely to fail within days, before users notice anything.",
      show: ["devices", "analytics", "engineer"],
      highlight: ["devices"],
      flow: { from: "analytics", to: "engineer", label: "likely to fail soon", tone: "response" },
      facts: [{ label: "Kind", value: "predictive AI" }, { label: "Example", value: "failing link forecast" }],
      detail: [
        { p: "The fix, cleaning or replacing the fibre connector from lesson 11, is planned for a quiet evening instead of an emergency. Predictive analytics also forecasts when links or Wi-Fi will run out of capacity." },
      ],
    },
    {
      title: "Anomalies",
      caption: "Anomaly detection learns a baseline of normal behaviour for each device, link and time of day, then flags anything unusual: a printer suddenly talking to the internet at night, or DHCP failures on one floor only. It is the same idea as the anomaly-based IPS in lesson 140.",
      show: ["devices", "analytics", "engineer"],
      highlight: ["analytics"],
      facts: [{ label: "Kind", value: "anomaly detection" }, { label: "Example", value: "unusual behaviour flagged" }],
      detail: [
        { p: "Good systems group related alerts and suggest a likely root cause, so the engineer sees one problem instead of fifty alarms. Applying AI to operations like this is often called AIOps." },
      ],
    },
    {
      title: "Generative",
      caption: "Generative AI, built on large language models, produces new text, code or images from a prompt. An engineer pastes a long route-map and asks what it does; the assistant explains it line by line. It can also draft an ACL, write a first version of a Python script or summarise a thousand log lines.",
      show: ["assistant", "engineer"],
      highlight: ["assistant"],
      flow: { from: "engineer", to: "assistant", label: "explain this configuration", tone: "request" },
      facts: [{ label: "Kind", value: "generative AI" }, { label: "Example", value: "explain, draft, summarise" }],
      detail: [
        { p: "Many vendors now build assistants into their controllers and dashboards, so you can ask in plain language which clients had poor Wi-Fi yesterday. Lesson 175 goes further, to AI agents that take actions." },
      ],
    },
    {
      title: "Check",
      caption: "Generative AI can be confidently wrong: it may invent a command that does not exist or misread a configuration. Treat its output as a draft from a fast but unreliable colleague. Check it against documentation, test it in a lab, and review it before it touches a real network.",
      show: ["assistant", "engineer"],
      highlight: ["engineer"],
      facts: [{ label: "Kind", value: "limits" }, { label: "Example", value: "verify every answer" }],
      detail: [
        { p: "Never paste passwords, keys, customer data or full configurations with secrets into public AI tools: what you send may be stored. Remove secrets first, or use a tool your company has approved for that data." },
      ],
    },
    {
      title: "Together",
      caption: "In practice the two kinds work together: predictive and anomaly models find the problem in the data, and generative AI explains it and suggests a fix in plain language. The engineer stays responsible for deciding and approving what is changed.",
      show: ["devices", "analytics", "assistant", "engineer"],
      highlight: ["engineer"],
      facts: [{ label: "Kind", value: "combined" }, { label: "Example", value: "find, explain, decide" }],
      detail: [
        { p: "AI does not remove the need to understand networks; it makes that understanding more valuable, because someone must judge whether the answers make sense." },
        { warn: "For the exam: machine learning learns patterns from data. Predictive AI forecasts events such as link failures or capacity problems; anomaly detection learns a baseline and flags deviations. Generative AI creates text and code, explaining configurations, drafting scripts and summarising logs. Always verify AI output and protect sensitive data." },
      ],
    },
  ],
};
