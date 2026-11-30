export default {
  id: "179-netflow",
  number: 179,
  title: "NetFlow and sFlow",
  track: "Observability",
  summary: "Find out who is using the internet link, and for what, without capturing every packet. NetFlow groups packets into flows by addresses, ports and protocol, counts their bytes and exports the records to a collector. Configure Flexible NetFlow on R1, find the top talker, then compare sFlow, which samples packets instead, and IPFIX, the open standard.",
  kind: "walkthrough",
  learn: [
    "What a flow is and which fields define it",
    "How exporters send flow records to a collector",
    "How to configure Flexible NetFlow on a Cisco router",
    "What flow data reveals about who uses the network",
    "How sFlow and IPFIX compare with NetFlow",
  ],
  intro: [
    { p: "Lesson 176 said metrics show that a link is busy, and flows show why. A packet capture, as in lesson 121, shows everything but is far too much data to keep for a whole network. Flow records are a summary: who talked to whom, how much, and when." },
    { p: "Think of an itemised phone bill. It does not record what was said, only who called whom, when and for how long, which is usually enough to see where the money goes. Here office users complain that the internet is slow every afternoon, and R1's link to the provider is full." },
  ],
  diagram: {
    nodes: [
      { id: "pcs", label: "Office PCs", kind: "pc", x: 0, y: 360 },
      { id: "r1", label: "R1, exporter", kind: "router", x: 560, y: 360 },
      { id: "internet", label: "Internet", kind: "cloud", x: 1120, y: 0 },
      { id: "mon", label: "Collector 192.168.1.80", kind: "server", x: 1120, y: 720 },
    ],
    links: [
      { from: "pcs", to: "r1", medium: "copper" },
      { from: "r1", to: "internet", medium: "fiber" },
      { from: "r1", to: "mon", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "Flow",
      caption: "A flow is a group of packets that share the same key fields: source and destination address, source and destination port, protocol, and usually the input interface and QoS marking. For each flow the router counts packets and bytes and notes when it started and ended.",
      show: ["pcs", "r1", "internet"],
      highlight: ["r1"],
      facts: [{ label: "Part", value: "flow" }, { label: "Detail", value: "addresses, ports, protocol" }],
      detail: [
        { p: "One web page visit can create several flows, one per TCP connection. The router keeps current flows in a table called the flow cache and removes each one when it ends or has been idle for a while." },
      ],
    },
    {
      title: "Export",
      caption: "The router acts as an exporter: when a flow ends, or at regular intervals for long ones, it sends the flow record to a collector over UDP. The collector, here the monitoring server, stores millions of records and turns them into reports and graphs.",
      show: ["r1", "mon"],
      highlight: ["mon"],
      flow: { from: "r1", to: "mon", label: "flow records, UDP 2055", tone: "response" },
      facts: [{ label: "Part", value: "exporter and collector" }, { label: "Detail", value: "records over UDP" }],
      detail: [
        { p: "Common collector ports are 2055, 9995 and 4739, depending on the product. The records are small compared with the traffic they describe, so exporting them costs little bandwidth." },
      ],
    },
    {
      title: "Configure",
      caption: "Flexible NetFlow on IOS XE has three parts: an exporter that says where to send records, a monitor that says which fields to record and which exporter to use, and the interface where the monitor is applied, here the office interface, where addresses are not yet translated by NAT.",
      show: ["r1", "mon", "internet"],
      highlight: ["r1"],
      facts: [{ label: "Part", value: "Flexible NetFlow" }, { label: "Detail", value: "exporter, monitor, interface" }],
      detail: [
        { code: "configure terminal\nflow exporter TO-MON\ndestination 192.168.1.80\ntransport udp 2055\nexport-protocol netflow-v9\nexit\nflow monitor WAN-MON\nrecord netflow ipv4 original-input\nexporter TO-MON\nexit\ninterface GigabitEthernet0/0/0\nip flow monitor WAN-MON input\nip flow monitor WAN-MON output\nend", lang: "ios", where: "device:R1" },
        { p: "show flow monitor WAN-MON cache shows the current flows on the router itself, handy for a quick look without a collector." },
      ],
    },
    {
      title: "Answers",
      caption: "The collector's top talkers report explains the slow afternoons: one PC, 192.168.1.37, has sent 41 gigabytes to a cloud backup service on port 443 since noon. Everyone else's web browsing is small by comparison.",
      show: ["pcs", "r1", "internet", "mon"],
      highlight: ["pcs"],
      flow: { from: "pcs", to: "internet", label: "41 GB of backups", tone: "request" },
      facts: [{ label: "Part", value: "top talkers" }, { label: "Detail", value: "who uses the link" }],
      detail: [
        { code: "source          destination      port  protocol  bytes\n192.168.1.37    203.0.113.140    443   TCP       41.2 GB\n192.168.1.23    203.0.113.10     443   TCP       1.8 GB\n192.168.1.52    203.0.113.25     993   TCP       0.4 GB", lang: "text" },
        { p: "The fix is to schedule the backup at night, or limit it with the QoS policing and shaping of lesson 128. Without flow data, the only clue would have been a full link." },
      ],
    },
    {
      title: "sFlow",
      caption: "sFlow works differently: the switch or router samples packets, for example one in every 1000, and sends the first part of each sampled packet to the collector, along with interface counters. It scales easily to very fast links and many vendors, but the totals are estimates.",
      show: ["r1", "mon"],
      highlight: ["mon"],
      facts: [{ label: "Part", value: "sFlow and IPFIX" }, { label: "Detail", value: "sampling, open standard" }],
      detail: [
        { p: "NetFlow can also sample on very busy links. NetFlow version 9 was Cisco's; IPFIX is the open standard based on it, and many collectors accept NetFlow, IPFIX and sFlow alike." },
      ],
    },
    {
      title: "Uses",
      caption: "Flow data answers many questions: which applications use the WAN, which links need upgrading, whether a PC is scanning the network or a server is sending data somewhere it should not. It is also a record of who visited what, so it must be protected like any personal data.",
      show: ["pcs", "r1", "internet", "mon"],
      highlight: ["mon"],
      facts: [{ label: "Part", value: "uses" }, { label: "Detail", value: "capacity, security, billing" }],
      detail: [
        { p: "Security teams use flows to spot the reconnaissance and DDoS patterns of lesson 131: thousands of short flows from one address to many ports, or from many addresses to one server." },
        { warn: "Key points: a flow groups packets with the same addresses, ports and protocol; exporters such as routers send flow records to a collector over UDP. Flexible NetFlow uses an exporter, a monitor and an interface. sFlow samples packets and suits very fast links; IPFIX is the open standard based on NetFlow v9. Flow data shows top talkers and applications without full packet capture." },
      ],
    },
  ],
};
