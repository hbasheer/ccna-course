export default {
  id: "137-aaa",
  number: 137,
  title: "AAA with TACACS+ and RADIUS",
  track: "Network security",
  summary: "Stop keeping a separate list of users on every router and switch. Learn the three As, authentication, authorisation and accounting, compare TACACS+ and RADIUS, and configure R1 to ask a central AAA server who may log in, what they may do and what they did, with the local user kept as a fallback.",
  kind: "walkthrough",
  learn: [
    "What authentication, authorisation and accounting each answer",
    "Why a central AAA server beats local users on every device",
    "How TACACS+ and RADIUS differ, and what each is used for",
    "How to point R1 at a TACACS+ server with aaa new-model",
    "Why the local fallback matters and when it is used",
  ],
  intro: [
    { p: "Lesson 134 gave R1 local users, admin and helpdesk. That works for one router. With fifty devices, every new engineer means fifty changes, and someone who leaves may keep access to the device everyone forgot. Lesson 135 pointed at the answer: a central AAA server." },
    { p: "Think of an office building with a reception desk. Instead of every door keeping its own list of who may enter, each door asks reception: who is this, which floors may they visit, and please write down that they came in. Here R1 asks the AAA server at 192.168.1.60 whenever the admin logs in." },
  ],
  diagram: {
    nodes: [
      { id: "laptop", label: "Admin laptop 192.168.1.40", kind: "laptop", x: 0, y: 360 },
      { id: "r1", label: "R1 192.168.1.1", kind: "router", x: 640, y: 360 },
      { id: "sw1", label: "SW1", kind: "switch", x: 640, y: 0 },
      { id: "aaa", label: "AAA server 192.168.1.60", kind: "server", x: 1280, y: 360 },
    ],
    links: [
      { from: "laptop", to: "r1", medium: "copper" },
      { from: "r1", to: "aaa", medium: "copper" },
      { from: "sw1", to: "r1", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "Three As",
      caption: "Authentication asks who you are: a username and password, a certificate or a second factor. Authorisation asks what you may do: full control, or only show commands. Accounting records what you did: when you logged in, which commands you typed, when you left.",
      show: ["laptop", "r1", "aaa"],
      highlight: ["aaa"],
      facts: [{ label: "Piece", value: "authentication, authorisation, accounting" }, { label: "Answers", value: "who, what, what was done" }],
      detail: [
        { p: "The order matters: you cannot decide what someone may do until you know who they are, and the record is only useful if it names the right person." },
      ],
    },
    {
      title: "Central",
      caption: "With AAA, R1 and SW1 stop relying on their own user lists, keeping only an emergency local account. They send each login to the AAA server, which checks it against one central list, often linked to the company directory. Adding or removing an engineer is one change, and every device logs to the same place.",
      show: ["laptop", "r1", "sw1", "aaa"],
      highlight: ["aaa"],
      flow: { from: "r1", to: "aaa", label: "may admin log in?", tone: "request" },
      facts: [{ label: "Piece", value: "AAA server" }, { label: "Answers", value: "one list for every device" }],
      detail: [
        { p: "Cisco's AAA server product is Identity Services Engine, ISE. Others exist, including the free FreeRADIUS. The device talking to the server, here R1, is called the network access device or AAA client." },
      ],
    },
    {
      title: "TACACS+",
      caption: "TACACS+ is used mainly for device administration: engineers logging in to routers and switches. It runs over TCP port 49, encrypts the whole message body, not just the password, and keeps the three As separate, so the server can approve or refuse every single command an engineer types.",
      show: ["laptop", "r1", "aaa"],
      highlight: ["r1", "aaa"],
      flow: { from: "r1", to: "aaa", label: "TACACS+, TCP 49", tone: "request" },
      facts: [{ label: "Piece", value: "TACACS+" }, { label: "Answers", value: "device administration" }],
      detail: [
        { p: "TACACS+ was developed by Cisco and later published as an open specification. Its per-command authorisation is why it is preferred for managing network devices: a helpdesk account can be allowed show commands and nothing else." },
      ],
    },
    {
      title: "RADIUS",
      caption: "RADIUS is used mainly for network access: users joining Wi-Fi with 802.1X from lesson 117, wired ports with 802.1X, and VPN logins. It is an open standard, runs over UDP ports 1812 for authentication and 1813 for accounting, and encrypts only the password.",
      show: ["laptop", "r1", "aaa"],
      highlight: ["aaa"],
      flow: { from: "r1", to: "aaa", label: "RADIUS, UDP 1812", tone: "request" },
      facts: [{ label: "Piece", value: "RADIUS" }, { label: "Answers", value: "network access" }],
      detail: [
        { code: "radius server AAA1-RADIUS\naddress ipv4 192.168.1.60 auth-port 1812 acct-port 1813\nkey Radius-Shared-Key-2026", lang: "ios", where: "device:R1" },
        { p: "RADIUS combines authentication and authorisation in one reply, so it cannot authorise each command the way TACACS+ can. Older equipment may use ports 1645 and 1646. Both protocols use a shared key, configured on the device and the server, to protect their messages." },
      ],
    },
    {
      title: "Configure",
      caption: "aaa new-model switches R1 to AAA. The server gets a name, an address and a shared key. Then aaa authentication login default group tacacs+ local says: for every login, ask the TACACS+ server first, and use the local user list only if no server answers.",
      show: ["laptop", "r1", "aaa"],
      highlight: ["r1"],
      facts: [{ label: "Piece", value: "authentication" }, { label: "Answers", value: "group tacacs+ local" }],
      detail: [
        { code: "configure terminal\naaa new-model\ntacacs server AAA1\naddress ipv4 192.168.1.60\nkey Tacacs-Shared-Key-2026\nexit\naaa authentication login default group tacacs+ local", lang: "ios", where: "device:R1" },
        { p: "default applies the method list to every line, console and VTY alike, unless a line names another list. The same key must be entered on the AAA server, together with R1's address, or the server ignores R1." },
      ],
    },
    {
      title: "Authorise",
      caption: "Authorisation and accounting use the same pattern. Here the server decides whether an engineer gets an EXEC session and which level 15 commands they may run, and R1 reports every session and every level 15 command back to the server.",
      show: ["laptop", "r1", "aaa"],
      highlight: ["aaa"],
      flow: { from: "r1", to: "aaa", label: "admin ran: show running-config", tone: "request" },
      facts: [{ label: "Piece", value: "authorisation, accounting" }, { label: "Answers", value: "allowed commands, audit trail" }],
      detail: [
        { code: "aaa authorization exec default group tacacs+ local\naaa authorization commands 15 default group tacacs+ local\naaa accounting exec default start-stop group tacacs+\naaa accounting commands 15 default start-stop group tacacs+\nend", lang: "ios", where: "device:R1" },
        { p: "start-stop sends a record when something begins and another when it ends. After a problem, the accounting log shows exactly who changed what and when." },
      ],
    },
    {
      title: "Fallback",
      caption: "The word local at the end of each authentication and authorisation list is the safety net. If the AAA server is down or unreachable, R1 falls back to the local admin user from lesson 134. If the server answers and refuses the login, R1 does not try the local list.",
      show: ["laptop", "r1", "aaa"],
      highlight: ["laptop"],
      facts: [{ label: "Piece", value: "fallback" }, { label: "Answers", value: "local user if no server" }],
      detail: [
        { p: "Without a fallback, a broken link to the server locks every engineer out, including on the console. Keep a strong local user, and test from a second session before closing the first after any AAA change." },
        { warn: "For the exam: AAA is authentication, who you are; authorisation, what you may do; and accounting, what you did. TACACS+ uses TCP 49, encrypts the whole message body, separates the three As and suits device administration. RADIUS uses UDP 1812 and 1813, encrypts only the password, combines authentication and authorisation and suits network access such as 802.1X. Configure with aaa new-model and method lists like group tacacs+ local." },
      ],
    },
  ],
};
