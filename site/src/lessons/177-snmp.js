export default {
  id: "177-snmp",
  number: 177,
  title: "SNMP",
  track: "Observability",
  summary: "Learn the protocol that monitoring systems have used for decades. A manager polls agents on routers and switches, and agents send traps when something happens. Values live in a tree called the MIB, each with a numeric OID. Compare SNMPv1, v2c and v3, configure SNMPv3 with authentication and encryption on R1, and poll it from the monitoring server.",
  kind: "walkthrough",
  learn: [
    "What the SNMP manager and agent do",
    "What the MIB and OIDs are",
    "The SNMP operations: get, set, trap and inform",
    "Why SNMPv3 is preferred over v1 and v2c",
    "How to configure SNMPv3 on a Cisco router",
  ],
  intro: [
    { p: "Lesson 176 said metrics are collected by polling, and SNMP, the simple network management protocol, is how most monitoring systems still poll network devices. Almost every router, switch, printer and firewall supports it." },
    { p: "Think of a head office that phones each branch every five minutes to ask for its sales figures, while each branch also rings head office straight away if there is a fire. Here the monitoring server at 192.168.1.80 polls R1 and the switches, and they alert it when something happens." },
  ],
  diagram: {
    nodes: [
      { id: "mon", label: "SNMP manager 192.168.1.80", kind: "server", x: 0, y: 360 },
      { id: "r1", label: "R1, agent", kind: "router", x: 760, y: 0 },
      { id: "sw1", label: "SW1, agent", kind: "switch", x: 760, y: 720 },
    ],
    links: [
      { from: "mon", to: "r1", medium: "copper" },
      { from: "mon", to: "sw1", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "Roles",
      caption: "The SNMP manager, part of a network management system, asks questions and collects the answers. Each managed device runs an SNMP agent that answers them. The manager polls agents on UDP port 161; agents send unrequested alerts to the manager on UDP port 162.",
      show: ["mon", "r1", "sw1"],
      highlight: ["mon"],
      flow: { from: "mon", to: "r1", label: "poll, UDP 161", tone: "request" },
      facts: [{ label: "Part", value: "manager and agent" }, { label: "Detail", value: "UDP 161 and 162" }],
      detail: [
        { p: "Network management system, NMS, is the general name for the monitoring software that includes the manager, the stored data and the graphs. Lesson 181 looks at such platforms." },
      ],
    },
    {
      title: "MIB",
      caption: "Every value an agent can report is listed in a management information base, MIB: a tree of objects. Each object has a numeric address called an object identifier, OID. 1.3.6.1.2.1.1.5.0 is the device's name; the interface counters of lesson 155 have OIDs too.",
      show: ["mon", "r1"],
      highlight: ["r1"],
      facts: [{ label: "Part", value: "MIB and OID" }, { label: "Detail", value: "1.3.6.1.2.1.1.5.0" }],
      detail: [
        { code: "1.3.6.1.2.1.1.5.0         sysName\n1.3.6.1.2.1.1.3.0         sysUpTime\n1.3.6.1.2.1.2.2.1.10      ifInOctets\n1.3.6.1.2.1.2.2.1.14      ifInErrors", lang: "text" },
        { p: "Standard MIBs cover common things such as interfaces; vendors publish their own MIBs for device-specific values such as temperature sensors. Monitoring software translates the numbers into these names." },
      ],
    },
    {
      title: "Operations",
      caption: "Get asks for a value, GetNext and GetBulk walk through many values, and Set changes one. A trap is a message the agent sends on its own when something happens, such as a link going down. An inform is a trap that the manager must acknowledge, so it is resent if lost.",
      show: ["mon", "r1", "sw1"],
      highlight: ["sw1"],
      flow: { from: "sw1", to: "mon", label: "trap: link down, UDP 162", tone: "response" },
      facts: [{ label: "Part", value: "operations" }, { label: "Detail", value: "get, set, trap, inform" }],
      detail: [
        { p: "Traps use UDP, so a lost trap is simply gone; informs fix that at the cost of a little extra traffic. Set is rarely used today; configuration is done with the tools of lessons 168 to 173." },
      ],
    },
    {
      title: "Versions",
      caption: "SNMPv1 and v2c protect access only with a community string, a shared word sent in plain text, often left as public or private. Anyone capturing traffic can read it. SNMPv3 adds users, authentication of every message and encryption of its contents, so it is the version to use.",
      show: ["mon", "r1"],
      highlight: ["mon"],
      facts: [{ label: "Part", value: "versions" }, { label: "Detail", value: "v3 adds auth and privacy" }],
      detail: [
        { p: "v2c added GetBulk and informs to v1. SNMPv3 security levels are noAuthNoPriv, authNoPriv and authPriv, the last both authenticating and encrypting. Leaving a v2c community of public with write access is a classic serious security hole." },
      ],
    },
    {
      title: "Configure",
      caption: "On R1, a group sets the security level, a user in that group gets an authentication password and an encryption password, and snmp-server host says where to send traps. Location and contact help whoever reads the data later.",
      show: ["mon", "r1"],
      highlight: ["r1"],
      facts: [{ label: "Part", value: "SNMPv3 on R1" }, { label: "Detail", value: "authPriv, SHA and AES" }],
      detail: [
        { code: "configure terminal\nsnmp-server group MONITOR v3 priv\nsnmp-server user nms MONITOR v3 auth sha Snmp-Auth-Phrase-2026 priv aes 128 Snmp-Priv-Phrase-2026\nsnmp-server host 192.168.1.80 version 3 priv nms\nsnmp-server enable traps\nsnmp-server location Office wiring closet\nsnmp-server contact netops@example.com\nend", lang: "ios", where: "device:R1" },
        { p: "SNMPv3 users do not appear in show running-config, for security; show snmp user lists them. An ACL can limit which addresses may query the agent, as lesson 142 did for the VTY lines." },
      ],
    },
    {
      title: "Poll",
      caption: "From the monitoring server, snmpget asks R1 for sysName with the same user and passwords. The answer comes back authenticated and encrypted: R1.example.com. Monitoring software does the same for every counter, every few minutes, and draws the graphs.",
      show: ["mon", "r1"],
      highlight: ["mon"],
      flow: { from: "r1", to: "mon", label: "sysName = R1.example.com", tone: "response" },
      facts: [{ label: "Part", value: "poll" }, { label: "Detail", value: "snmpget" }],
      detail: [
        { p: "snmpget comes with the free Net-SNMP tools on Linux. snmpwalk, from the same tools, lists a whole branch of the MIB, a good way to explore what a device offers." },
        { warn: "For the exam: SNMP has a manager, part of the NMS, and agents on devices; managers poll on UDP 161 and agents send traps or informs to UDP 162. Values are organised in the MIB and identified by OIDs. v1 and v2c use plain-text community strings; v3 adds users, authentication and encryption and should be used." },
      ],
      result: {
        view: "terminal",
        title: "Monitoring server",
        where: "device:mon",
        prompt: "admin@mon:~$",
        lines: [
          "admin@mon:~$ snmpget -v3 -l authPriv -u nms -a SHA -A Snmp-Auth-Phrase-2026 -x AES -X Snmp-Priv-Phrase-2026 192.168.1.1 1.3.6.1.2.1.1.5.0",
          "[[SNMPv2-MIB::sysName.0 = STRING: R1.example.com]]",
        ],
      },
    },
  ],
};
