export default {
  id: "103-vpn-tunnels",
  number: 103,
  title: "What a VPN tunnel is",
  track: "Tunnels and VPNs",
  summary: "Follow a packet from a branch office to head office across the internet: see it placed inside another packet so the internet can carry it, taken out at the far end, and then locked with encryption so nobody on the way can read or change it. That locked tunnel is a VPN.",
  kind: "walkthrough",
  learn: [
    "Why private networks cannot simply talk across the internet",
    "What tunnelling, or encapsulation, means",
    "Why a tunnel on its own is not private",
    "What encryption, integrity and authentication add to make a VPN",
    "What a tunnel costs in packet size",
  ],
  intro: [
    { p: "A company with a head office and a branch wants the two networks to work as one, as if joined by a private cable. Leasing a private line is expensive, and lesson 80 showed MPLS as one paid option. The cheaper way is to use the internet both sites already have, through a VPN, a virtual private network." },
    { p: "Think of sending a letter inside a second envelope addressed to your other office, then locking it in a small box only that office can open. The postal service carries the box without knowing, or being able to read, what is inside. Head office is behind R1, public address 198.51.100.2; the branch is behind BR1, public address 203.0.113.2." },
  ],
  diagram: {
    nodes: [
      { id: "srv", label: "Server 192.168.1.10", kind: "server", x: 0, y: 320 },
      { id: "r1", label: "R1 198.51.100.2", kind: "router", x: 400, y: 320 },
      { id: "internet", label: "Internet", kind: "cloud", x: 760, y: 320 },
      { id: "br1", label: "BR1 203.0.113.2", kind: "router", x: 1120, y: 320 },
      { id: "pc", label: "Branch PC 172.16.10.20", kind: "pc", x: 1480, y: 320 },
    ],
    links: [
      { from: "srv", to: "r1", medium: "copper" },
      { from: "r1", to: "internet", medium: "fiber" },
      { from: "internet", to: "br1", medium: "fiber" },
      { from: "br1", to: "pc", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "The problem",
      caption: "The branch PC, 172.16.10.20, wants to reach the head office server, 192.168.1.10. Both are private addresses, which internet routers drop, as lesson 48 explained. And anything sent across the internet in the open can be read by anyone on the path.",
      show: ["srv", "r1", "internet", "br1", "pc"],
      highlight: ["pc", "srv"],
      facts: [{ label: "Idea", value: "the problem" }, { label: "VPN", value: "private across public" }],
      detail: [
        { p: "NAT from lesson 97 lets the PC reach public websites, but it does not let two private networks reach into each other. Something else is needed." },
      ],
    },
    {
      title: "Wrap",
      caption: "BR1 takes the PC's whole packet, still addressed from 172.16.10.20 to 192.168.1.10, and puts it inside a new packet addressed from its own public address, 203.0.113.2, to R1's, 198.51.100.2. This is called encapsulation, or tunnelling.",
      show: ["br1", "pc"],
      highlight: ["br1"],
      facts: [{ label: "Idea", value: "encapsulation" }, { label: "VPN", value: "packet inside a packet" }],
      detail: [
        { code: "| outer IP 203.0.113.2 -> 198.51.100.2 | inner IP 172.16.10.20 -> 192.168.1.10 | data |", lang: "text" },
        { p: "The outer header is for the internet; the inner header is for the private networks. VXLAN in lesson 96 used the same trick for layer 2 frames inside a data centre." },
      ],
    },
    {
      title: "Across",
      caption: "Internet routers only look at the outer header: an ordinary packet between two public addresses. They forward it towards R1 like any other, never reading the private addresses inside.",
      show: ["r1", "internet", "br1"],
      highlight: ["internet"],
      flow: { from: "br1", to: "r1", label: "outer: 203.0.113.2 to 198.51.100.2", tone: "request" },
      facts: [{ label: "Idea", value: "transport" }, { label: "VPN", value: "outer header only" }],
      detail: [
        { p: "The path between the two ends of a tunnel looks like a single hop to the packets inside it, which is why it is called a tunnel." },
      ],
    },
    {
      title: "Unwrap",
      caption: "R1 receives the packet addressed to itself, sees there is another packet inside, removes the outer header, and routes the original packet to the server at 192.168.1.10. The reply travels back the same way, wrapped by R1.",
      show: ["srv", "r1"],
      highlight: ["r1", "srv"],
      flow: { from: "r1", to: "srv", label: "inner packet delivered", tone: "request" },
      facts: [{ label: "Idea", value: "decapsulation" }, { label: "VPN", value: "the two LANs connect" }],
      detail: [
        { p: "To the server and the PC, the two offices now seem directly connected. Each router just needs a route saying the other office's network is reached through the tunnel." },
      ],
    },
    {
      title: "Not private",
      caption: "A tunnel alone hides nothing. Anyone who captures the outer packet on the internet can open it and read the inner packet and its data, or even change it. Tunnelling solves the addressing problem, not the privacy problem.",
      show: ["r1", "internet", "br1"],
      highlight: ["internet"],
      facts: [{ label: "Idea", value: "the risk" }, { label: "VPN", value: "a tunnel is not a lock" }],
      detail: [
        { p: "GRE, in lesson 107, is a tunnel like this: useful, but with no protection of its own." },
      ],
    },
    {
      title: "Lock",
      caption: "A VPN adds protection to the tunnel. Encryption keeps the inner packet confidential, integrity checks detect any change on the way, and authentication proves each end is who it claims to be. Now the tunnel is private.",
      show: ["srv", "r1", "internet", "br1", "pc"],
      highlight: ["r1", "br1"],
      flow: { from: "br1", to: "r1", label: "encrypted inner packet", tone: "request" },
      facts: [{ label: "Idea", value: "protection" }, { label: "VPN", value: "encrypt, check, prove" }],
      detail: [
        { p: "Confidentiality, integrity and authentication are the three things lesson 132 explains with keys and hashes. IPsec, in lesson 105, and TLS, in lesson 106, are the two common ways to provide them." },
      ],
    },
    {
      title: "Overhead",
      caption: "Every tunnel adds headers, often 50 to 80 bytes, so less space is left for data in each packet. A full-sized packet no longer fits through a 1500-byte link and must be split, which slows things down. Engineers shrink the size of packets entering the tunnel to avoid it.",
      show: ["r1", "internet", "br1"],
      highlight: ["br1"],
      facts: [{ label: "Idea", value: "the cost" }, { label: "VPN", value: "extra headers" }],
      detail: [
        { p: "The usual fix is to lower the MTU of the tunnel and adjust the TCP maximum segment size, so devices send packets that fit even after wrapping. Lesson 104 next compares joining two offices with connecting one travelling laptop." },
        { warn: "For the exam: a tunnel encapsulates one packet inside another so it can cross a network that could not carry it directly. A VPN adds confidentiality through encryption, integrity and authentication. Tunnelling adds overhead, which can lead to fragmentation." },
      ],
    },
  ],
};
