export default {
  id: "147-zero-trust",
  number: 147,
  title: "Zero trust architecture",
  track: "Network security",
  summary: "Leave behind the castle and moat, where everything inside the network is trusted. Zero trust says never trust, always verify: every request to every application is checked for who is asking, from which device and in what state, and allowed only the least access it needs, wherever the user is sitting.",
  kind: "walkthrough",
  learn: [
    "Why the trusted-inside, untrusted-outside model fails",
    "What never trust, always verify means in practice",
    "How identity and device health are checked on each request",
    "How least privilege and microsegmentation limit damage",
    "Why zero trust assumes a breach has already happened",
  ],
  intro: [
    { p: "The firewalls in lesson 138 trust the inside and distrust the outside. That made sense when everyone worked in one building on company computers. Now staff work from home and cafés, apps live in the cloud, and attackers who get past the firewall once, through one phishing email, find everything inside open to them." },
    { p: "Think of an office building where a badge at the front door used to open every room. In a zero trust building, every door checks your badge, your face and whether you are expected, every time, and your badge only opens the rooms you need today. Here an employee, Maya, opens the company's customer database from her laptop." },
  ],
  diagram: {
    nodes: [
      { id: "laptop", label: "Maya's laptop, at home", kind: "laptop", x: 0, y: 360 },
      { id: "attacker", label: "Attacker inside the LAN", kind: "attacker", x: 0, y: 720 },
      { id: "policy", label: "Policy check", kind: "firewall", x: 560, y: 360 },
      { id: "idp", label: "Identity provider", kind: "service", x: 560, y: 0 },
      { id: "crm", label: "Customer database", kind: "db", x: 1120, y: 0 },
      { id: "payroll", label: "Payroll app", kind: "server", x: 1120, y: 720 },
    ],
    links: [
      { from: "laptop", to: "policy", medium: "wireless" },
      { from: "attacker", to: "policy", medium: "copper" },
      { from: "policy", to: "idp", medium: "fiber" },
      { from: "policy", to: "crm", medium: "fiber" },
      { from: "policy", to: "payroll", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "Moat",
      caption: "The old model is a castle and moat: a strong perimeter, and inside it everything trusts everything. Once an attacker is inside, through a phished laptop or a VPN password, they can move from machine to machine, called lateral movement, until they find something valuable.",
      show: ["attacker", "policy", "crm", "payroll"],
      highlight: ["attacker"],
      facts: [{ label: "Principle", value: "perimeter trust" }, { label: "In practice", value: "inside is trusted" }],
      detail: [
        { p: "Many serious breaches followed this pattern: one compromised account, then weeks of quiet movement inside a network that never questioned it." },
      ],
    },
    {
      title: "Verify",
      caption: "Zero trust removes trust based on location. Being on the office LAN grants no access by itself. Every request to every application is checked as if it came from the internet: who is asking, from what device, for what. Its motto is never trust, always verify.",
      show: ["laptop", "attacker", "policy", "crm", "payroll"],
      highlight: ["policy"],
      facts: [{ label: "Principle", value: "never trust, always verify" }, { label: "In practice", value: "location grants nothing" }],
      detail: [
        { p: "Zero trust is an approach, not a single product. It is built from tools already in this course: strong authentication, device checks, firewalls and logging, applied to every connection." },
      ],
    },
    {
      title: "Identity",
      caption: "Maya opens the customer database. The policy check sends her to the identity provider, which confirms who she is with her password and MFA from lesson 133. One sign-in, called single sign-on, then works for every app she is allowed to use.",
      show: ["laptop", "policy", "idp", "crm"],
      highlight: ["idp"],
      flow: { from: "policy", to: "idp", label: "who is this?", tone: "request" },
      facts: [{ label: "Principle", value: "strong identity" }, { label: "In practice", value: "MFA, single sign-on" }],
      detail: [
        { p: "Identity becomes the new perimeter. Microsoft Entra ID, Okta and Cisco Duo are examples of identity services used this way." },
      ],
    },
    {
      title: "Device",
      caption: "The policy also checks Maya's laptop: is it a company device, is its operating system up to date, is its disk encrypted, is its malware protection running? If the laptop fails a check, access is refused or limited, even with the right password.",
      show: ["laptop", "policy", "crm"],
      highlight: ["laptop"],
      facts: [{ label: "Principle", value: "device health" }, { label: "In practice", value: "managed, patched, encrypted" }],
      detail: [
        { p: "This check is often called posture. A stolen password used from an attacker's own computer fails it, because that computer is not a known company device." },
      ],
    },
    {
      title: "Least",
      caption: "Maya is let through to the customer database only, not to the whole network. She cannot even see the payroll app, because her job does not need it. This is least privilege: every user and device gets the minimum access needed, for as long as needed.",
      show: ["laptop", "policy", "crm", "payroll"],
      highlight: ["crm"],
      flow: { from: "laptop", to: "crm", label: "allowed: this one app", tone: "request" },
      facts: [{ label: "Principle", value: "least privilege" }, { label: "In practice", value: "one app, not the network" }],
      detail: [
        { p: "This replaces the traditional VPN that puts a remote user on the whole internal network. Products that do this are often called zero trust network access, ZTNA." },
      ],
    },
    {
      title: "Segments",
      caption: "Inside the network, microsegmentation divides systems into many small zones, down to single servers, with rules about which may talk to which. The attacker on the LAN cannot reach the payroll app, because nothing allows that path.",
      show: ["attacker", "policy", "crm", "payroll"],
      highlight: ["payroll"],
      flow: { from: "attacker", to: "payroll", label: "no rule allows this path", tone: "request" },
      facts: [{ label: "Principle", value: "microsegmentation" }, { label: "In practice", value: "small zones, no free movement" }],
      detail: [
        { p: "VLANs and ACLs from lessons 85 and 141 to 143 are coarse segmentation. Microsegmentation applies the same idea much more finely, often in software on the servers or in the data centre fabric." },
      ],
    },
    {
      title: "Continuous",
      caption: "Checks do not stop after sign-in. If Maya's laptop suddenly fails a health check, or her account starts downloading the whole database at three in the morning, access is cut. Zero trust assumes a breach may already have happened, and logs everything to spot it.",
      show: ["laptop", "policy", "idp", "crm"],
      highlight: ["policy"],
      facts: [{ label: "Principle", value: "assume breach" }, { label: "In practice", value: "check continuously, log all" }],
      detail: [
        { p: "Zero trust is usually adopted step by step: MFA everywhere first, then device checks, then replacing the VPN, then segmentation. Cisco groups its products for this under names such as Cisco Secure Access." },
        { warn: "Key points: zero trust removes trust based on network location: never trust, always verify. Every request is checked for user identity, with MFA, and device health, and gets least privilege access to specific applications. Microsegmentation limits lateral movement, and continuous monitoring assumes a breach may already have happened." },
      ],
    },
  ],
};
