export default {
  id: "138-firewalls",
  number: 138,
  title: "Firewalls: packet filtering, stateful inspection and NGFW",
  track: "Network security",
  summary: "Watch the same traffic judged by three kinds of firewall: a packet filter that checks each packet on its own, a stateful firewall that remembers every conversation and only lets replies back in, and a next-generation firewall that recognises the application, the user and known threats. Then see where zones and a DMZ fit.",
  kind: "walkthrough",
  learn: [
    "What a firewall does and what zones are",
    "How a stateless packet filter decides, and its weakness",
    "How a stateful firewall uses its state table",
    "What a next-generation firewall adds",
    "Why public servers go in a DMZ",
  ],
  intro: [
    { p: "Lesson 18 introduced the firewall as a guard between networks. This lesson looks at how that guard decides. Every firewall compares traffic with rules, but they differ a lot in how much they look at and how much they remember." },
    { p: "Think of security at an office entrance. One guard only checks that each visitor's badge has the right colour. A better guard also remembers who went out, so they let the same people back in. The best guard knows each person by name, what they are carrying and whether they are on a watch list. Here PC1 visits a website through the company firewall, FW1." },
  ],
  diagram: {
    nodes: [
      { id: "pc1", label: "PC1 192.168.1.23", kind: "pc", x: 0, y: 360 },
      { id: "fw1", label: "FW1", kind: "firewall", x: 520, y: 360 },
      { id: "dmz", label: "Company web server, DMZ", kind: "server", x: 520, y: 720 },
      { id: "internet", label: "Internet", kind: "cloud", x: 1000, y: 360 },
      { id: "site", label: "Website 203.0.113.80", kind: "server", x: 1440, y: 0 },
      { id: "attacker", label: "Attacker", kind: "attacker", x: 1440, y: 720 },
    ],
    links: [
      { from: "pc1", to: "fw1", medium: "copper" },
      { from: "fw1", to: "dmz", medium: "copper" },
      { from: "fw1", to: "internet", medium: "fiber" },
      { from: "internet", to: "site", medium: "fiber" },
      { from: "internet", to: "attacker", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "Zones",
      caption: "A firewall sits between zones with different levels of trust: the inside, the company LAN, is trusted; the outside, the internet, is not. Its rules say which traffic may pass between zones. The usual starting point: inside may start connections out, outside may start nothing in.",
      show: ["pc1", "fw1", "internet", "site", "attacker"],
      highlight: ["fw1"],
      facts: [{ label: "Type", value: "any firewall" }, { label: "Decides by", value: "rules between zones" }],
      detail: [
        { p: "Anything not explicitly allowed is denied. Firewalls come as dedicated appliances, as software on a router, as virtual machines in a cloud, and as host firewalls built into Windows, macOS and Linux." },
      ],
    },
    {
      title: "Filter",
      caption: "A packet filter judges each packet on its own, using its addresses, protocol and ports. To let PC1 browse, one rule allows TCP to port 443 out. But the website's replies arrive from port 443 to a random high port on PC1, so a second rule must let those in.",
      show: ["pc1", "fw1", "internet", "site"],
      highlight: ["fw1"],
      flow: { from: "pc1", to: "site", label: "TCP to port 443", tone: "request" },
      facts: [{ label: "Type", value: "packet filter" }, { label: "Decides by", value: "addresses and ports" }],
      detail: [
        { p: "A packet filter is stateless: it remembers nothing between packets. Router ACLs, from lessons 141 to 143, are packet filters. They are fast and simple, but the rule for replies has to be broad, and anything that looks like a reply can slip through it." },
      ],
    },
    {
      title: "Stateful",
      caption: "A stateful firewall remembers each conversation in a state table. When PC1 opens a connection to the website, FW1 records it. Replies that match the entry are let back in automatically; no inbound rule is needed. The entry is removed when the connection ends or goes quiet.",
      show: ["pc1", "fw1", "internet", "site"],
      highlight: ["fw1"],
      flow: { from: "site", to: "pc1", label: "reply matches the state table", tone: "response" },
      facts: [{ label: "Type", value: "stateful firewall" }, { label: "Decides by", value: "known conversations" }],
      detail: [
        { code: "proto  inside               outside              state\nTCP    192.168.1.23:51514   203.0.113.80:443     ESTABLISHED\nUDP    192.168.1.23:53120   203.0.113.53:53      active", lang: "text" },
        { p: "Stateful inspection also checks that TCP follows the rules of the handshake from lesson 23, so a packet claiming to be part of a connection that never started is dropped." },
      ],
    },
    {
      title: "Unasked",
      caption: "The attacker sends a packet to PC1, crafted to look like a reply. FW1 finds no matching conversation in its state table, so it drops the packet. Traffic from outside only gets in if someone inside asked for it, or if a rule deliberately allows it.",
      show: ["pc1", "fw1", "internet", "attacker"],
      highlight: ["attacker"],
      flow: { from: "attacker", to: "fw1", label: "fake reply, no matching entry", tone: "request" },
      facts: [{ label: "Type", value: "stateful firewall" }, { label: "Decides by", value: "drop the unasked" }],
      detail: [
        { p: "Most firewalls in use today are at least stateful. Home routers do the same thing, which is why devices at home cannot be reached from the internet unless a port is forwarded." },
      ],
    },
    {
      title: "NGFW",
      caption: "A next-generation firewall, NGFW, looks deeper. It recognises the application whatever port it uses, knows which user sent the traffic, filters websites by category, and has an intrusion prevention system, IPS, built in. A rule can say: staff may use the CRM, but not file sharing apps.",
      show: ["pc1", "fw1", "internet", "site"],
      highlight: ["fw1"],
      facts: [{ label: "Type", value: "next-generation firewall" }, { label: "Decides by", value: "application, user, threats" }],
      detail: [
        { p: "NGFWs often decrypt and inspect TLS traffic, with a certificate the company's devices trust, and download updates about new threats. Cisco's NGFWs are the Cisco Secure Firewall range. Lesson 140 explains the IPS part." },
      ],
    },
    {
      title: "DMZ",
      caption: "The company website must be reachable from the internet, but if it is ever broken into, the attacker should not land inside the LAN. So it sits in a third zone, the DMZ: the outside may reach the web server on port 443, and the web server may not start connections to the inside.",
      show: ["pc1", "fw1", "dmz", "internet", "attacker"],
      highlight: ["dmz"],
      flow: { from: "attacker", to: "dmz", label: "only port 443 allowed", tone: "request" },
      facts: [{ label: "Type", value: "zones and DMZ" }, { label: "Decides by", value: "public servers kept apart" }],
      detail: [
        { p: "DMZ comes from demilitarised zone. Mail servers, VPN gateways and public web servers usually live there." },
        { warn: "For the exam: firewalls enforce rules between zones. A packet filter is stateless and checks each packet's addresses and ports; a stateful firewall tracks connections and allows matching return traffic; a next-generation firewall adds application awareness, user identity, URL filtering and an integrated IPS. Public servers go in a DMZ." },
      ],
    },
  ],
};
