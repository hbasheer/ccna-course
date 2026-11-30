export default {
  id: "130-security-program",
  number: 130,
  title: "People and buildings: awareness, training and physical access",
  track: "Network security",
  summary: "Security is not only firewalls and passwords. See why an employee clicking a fake email or a stranger following someone through a door can defeat the best network, and how a security program answers with awareness, phishing drills, role training, badge readers and locked wiring closets.",
  kind: "walkthrough",
  learn: [
    "What a security program covers beyond technology",
    "How phishing works and how awareness helps",
    "What phishing drills and role training add",
    "How physical access control protects equipment",
    "Why physical access to a device means control of it",
  ],
  intro: [
    { p: "Lesson 129 defined threats and mitigations. Many attacks succeed even with a firewall in place: they trick a person, or simply walk into the building. A security program is the organisation's plan for protecting itself, and the CCNA names three of its parts: user awareness, user training and physical access control." },
    { p: "Think of a bank with a strong vault door. It still needs staff who will not hand the keys to a convincing stranger on the phone, and a front door that does not let anyone wander into the back offices. Here an office has staff, a badge-controlled door and a wiring closet holding SW1." },
  ],
  diagram: {
    nodes: [
      { id: "attacker", label: "Attacker", kind: "attacker", x: 0, y: 360 },
      { id: "mail", label: "Fake email", kind: "service", x: 400, y: 0 },
      { id: "staff", label: "Employee", kind: "laptop", x: 800, y: 0 },
      { id: "door", label: "Badge door", kind: "firewall", x: 400, y: 720 },
      { id: "closet", label: "Wiring closet, SW1", kind: "switch", x: 1200, y: 720 },
    ],
    links: [
      { from: "attacker", to: "mail", medium: "wireless" },
      { from: "mail", to: "staff", medium: "wireless" },
      { from: "attacker", to: "door", medium: "copper" },
      { from: "door", to: "closet", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "Program",
      caption: "A security program combines technology, people and physical protection, with policies that say who may do what. The best firewall is useless if an employee gives away their password or a stranger can unplug the server.",
      show: ["attacker", "mail", "staff", "door", "closet"],
      highlight: ["staff", "door"],
      facts: [{ label: "Element", value: "security program" }, { label: "Protects against", value: "people and places too" }],
      detail: [
        { p: "Attacks that trick people are called social engineering. They work because people are naturally helpful and busy, not because they are careless." },
      ],
    },
    {
      title: "Phishing",
      caption: "The attacker sends an email that looks like it comes from IT: your mailbox is full, log in here to keep it. The link leads to a fake login page that records the password. This is phishing, the most common way attacks begin.",
      show: ["attacker", "mail", "staff"],
      highlight: ["mail"],
      flow: { from: "mail", to: "staff", label: "log in here, urgently", tone: "request" },
      facts: [{ label: "Element", value: "the threat" }, { label: "Protects against", value: "phishing" }],
      detail: [
        { p: "Variations include spear phishing aimed at one person using personal details, vishing by phone, smishing by text message, and whaling aimed at senior managers. All rely on urgency and a believable story." },
      ],
    },
    {
      title: "Awareness",
      caption: "User awareness means everyone knows the threats exist and what they look like: posters, short messages, reminders at login. The employee checks the sender's real address, notices the link points somewhere strange, and reports the email instead of clicking.",
      show: ["mail", "staff"],
      highlight: ["staff"],
      facts: [{ label: "Element", value: "user awareness" }, { label: "Protects against", value: "spotting the trick" }],
      detail: [
        { p: "Making it easy to report a suspicious email, and thanking people who do, matters as much as warning them. One report lets IT block the email for everyone else." },
      ],
    },
    {
      title: "Drills",
      caption: "Many organisations send their own harmless fake phishing emails, phishing drills. Anyone who clicks sees a short explanation of what they missed. Over time, fewer people click and more report.",
      show: ["mail", "staff"],
      highlight: ["mail"],
      facts: [{ label: "Element", value: "phishing drills" }, { label: "Protects against", value: "practice, not blame" }],
      detail: [
        { p: "Drills work when they teach rather than shame. The results also show which kinds of trick still work, so awareness can focus on them." },
      ],
    },
    {
      title: "Training",
      caption: "User training goes further than awareness: formal sessions matched to each role. Everyone learns password and data handling rules; network engineers learn secure device configuration; finance staff learn to verify payment requests by phone.",
      show: ["staff", "closet"],
      highlight: ["staff"],
      facts: [{ label: "Element", value: "user training" }, { label: "Protects against", value: "skills for each role" }],
      detail: [
        { p: "Training is usually given when someone joins and repeated regularly, often yearly, because threats change. Records of who completed it are often required by regulations." },
      ],
    },
    {
      title: "Physical",
      caption: "Physical access control limits who can enter which areas. Badge readers open doors only for authorised staff and log every entry; cameras record; visitors sign in and are escorted. The attacker follows an employee through the door, called tailgating, and a polite challenge stops him.",
      show: ["attacker", "door", "closet"],
      highlight: ["door"],
      flow: { from: "attacker", to: "door", label: "tailgating", tone: "request" },
      facts: [{ label: "Element", value: "physical access control" }, { label: "Protects against", value: "badges, cameras, escorts" }],
      detail: [
        { p: "High-security areas may use a mantrap, a small space between two doors where the second only opens once the first has closed, with sensors or a guard so only one person passes at a time. Biometric readers are covered in lesson 133." },
      ],
    },
    {
      title: "Closets",
      caption: "Wiring closets and server rooms stay locked, with access for network staff only. Anyone who can touch a switch or router can unplug it, connect a laptop to a spare port, or use the console port to reset the passwords.",
      show: ["door", "closet"],
      highlight: ["closet"],
      facts: [{ label: "Element", value: "equipment security" }, { label: "Protects against", value: "locked closets and racks" }],
      detail: [
        { p: "On Cisco devices, someone with console access can break into ROM monitor during boot and reset the passwords, so physical access effectively means control. Unused switch ports should be shut down, as lesson 85 showed." },
        { warn: "For the exam: security program elements include user awareness, which helps people recognise threats such as phishing; user training, formal role-based education; and physical access control, such as badges, locks, cameras and visitor procedures, which protects equipment because physical access gives control of a device." },
      ],
    },
  ],
};
