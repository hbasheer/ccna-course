export default {
  id: "49-ip-mac-arp",
  number: 49,
  title: "IP vs MAC vs ARP: how a packet crosses each hop",
  track: "IP addressing",
  summary: "Follow one packet from a PC, through two routers, to a web server, and watch which addresses change at each hop: the IP addresses stay the same end to end, while the MAC addresses are rewritten on every link, found each time with ARP.",
  kind: "walkthrough",
  learn: [
    "The separate jobs of IP addresses, MAC addresses and ARP",
    "Why a PC sends a packet for a distant server to its default gateway's MAC address",
    "What a router rewrites at each hop, and what it leaves alone",
    "How ARP is used again on every link",
    "The exam rule: IPs end to end, MACs hop by hop",
  ],
  intro: [
    { p: "Think of posting a parcel to another country. The address on the parcel, the final destination, never changes. But at each stage it goes in a different van with a different driver's delivery sheet: from your house to the local depot, from the depot to the airport, and so on. Each sheet covers one trip only." },
    { p: "On a network, the IP addresses are the address on the parcel and the MAC addresses are the delivery sheet for one trip. Lessons 6, 8 and 9 introduced each piece. This lesson puts them together on one journey, hop by hop." },
  ],
  diagram: {
    nodes: [
      { id: "pc", label: "PC 192.168.1.23", kind: "pc", x: 0, y: 320 },
      { id: "switch", label: "Switch", kind: "switch", x: 320, y: 320 },
      { id: "r1", label: "R1", kind: "router", x: 640, y: 320 },
      { id: "r2", label: "R2", kind: "router", x: 960, y: 320 },
      { id: "server", label: "Server 203.0.113.10", kind: "server", x: 1280, y: 320 },
    ],
    links: [
      { from: "pc", to: "switch", medium: "copper" },
      { from: "switch", to: "r1", medium: "copper" },
      { from: "r1", to: "r2", medium: "fiber" },
      { from: "r2", to: "server", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "Three jobs",
      caption: "The IP addresses say where the packet starts and where it finally goes. The MAC addresses say which two devices are on each end of the current link. ARP finds the MAC address that belongs to an IP address on the local link.",
      show: ["pc", "switch", "r1", "r2", "server"],
      highlight: ["pc", "server"],
      facts: [{ label: "IP addresses", value: "end to end" }, { label: "MAC addresses", value: "one link at a time" }],
      detail: [
        { p: "In the layers of lesson 20, IP is layer 3 and MAC addresses are layer 2. Every router interface has both: an IP address on its network and a MAC address on its link. Here R1 has one interface towards the office and one towards R2, and R2 has one towards R1 and one towards the server." },
      ],
    },
    {
      title: "Not local",
      caption: "The PC wants to send a packet to the server at 203.0.113.10. It compares the address with its own network, 192.168.1.0 with 24 network bits, as in lesson 47. The server is on a different network, so the packet must go to the default gateway, R1, at 192.168.1.1.",
      show: ["pc", "switch", "r1"],
      highlight: ["pc"],
      facts: [{ label: "IP addresses", value: "192.168.1.23 > 203.0.113.10" }, { label: "MAC addresses", value: "not yet known" }],
      detail: [
        { p: "This is the single most important decision a host makes. Same network: deliver directly. Different network: hand it to the gateway. A wrong mask or a wrong gateway breaks exactly this step, which is why lesson 63 starts troubleshooting here." },
      ],
    },
    {
      title: "ARP R1",
      caption: "The PC needs R1's MAC address, not the server's. It sends an ARP request: who has 192.168.1.1? R1 replies with the MAC address of its office interface, 02:00:5e:10:00:01.",
      show: ["pc", "switch", "r1"],
      highlight: ["r1"],
      flow: { from: "r1", to: "pc", label: "192.168.1.1 is ..00:01", tone: "response" },
      facts: [{ label: "IP addresses", value: "192.168.1.23 > 203.0.113.10" }, { label: "MAC addresses", value: "..00:0a > ..00:01" }],
      detail: [
        { p: "The PC never asks for the server's MAC address: the server is not on its link, and ARP broadcasts never cross a router, as lesson 9 explained. If the answer is already in the PC's ARP table, it skips the question." },
      ],
    },
    {
      title: "Frame 1",
      caption: "The PC builds the first frame. The packet inside has the PC as source IP and the server as destination IP. The frame around it has the PC as source MAC and R1 as destination MAC.",
      show: ["pc", "switch", "r1"],
      highlight: ["pc", "r1"],
      flow: { from: "pc", to: "r1", label: "frame 1", tone: "request" },
      facts: [{ label: "IP addresses", value: "192.168.1.23 > 203.0.113.10" }, { label: "MAC addresses", value: "..00:0a > ..00:01" }],
      detail: [
        { p: "The switch in between reads only the destination MAC address and forwards the frame to R1's port, as lesson 16 showed. It never looks at the IP addresses inside." },
      ],
      http: {
        request: "Frame 1\n  source MAC:      02:00:5e:10:00:0a\n  destination MAC: [[02:00:5e:10:00:01]]\n  source IP:       192.168.1.23\n  destination IP:  [[203.0.113.10]]",
        note: "Destination MAC is R1, destination IP is the server",
      },
    },
    {
      title: "R1 decides",
      caption: "R1 removes the frame and reads the destination IP address. Its routing table says that 203.0.113.0 is reached through R2, at 198.51.100.1. R1 lowers the time to live by one.",
      show: ["r1", "r2"],
      highlight: ["r1"],
      facts: [{ label: "IP addresses", value: "192.168.1.23 > 203.0.113.10" }, { label: "MAC addresses", value: "frame removed" }],
      detail: [
        { p: "The router uses the destination IP address to choose the next hop, as in lesson 17. The next hop's IP address, 198.51.100.1, is only used to find its MAC address; it is never written into the packet." },
      ],
    },
    {
      title: "Frame 2",
      caption: "R1 uses ARP on the link to R2 to find R2's MAC address, then builds a new frame: source MAC R1's outgoing interface, destination MAC R2. The packet inside still says from 192.168.1.23 to 203.0.113.10.",
      show: ["r1", "r2"],
      highlight: ["r1", "r2"],
      flow: { from: "r1", to: "r2", label: "frame 2", tone: "request" },
      facts: [{ label: "IP addresses", value: "192.168.1.23 > 203.0.113.10" }, { label: "MAC addresses", value: "..00:02 > ..00:03" }],
      detail: [
        { p: "Each link needs its own frame, because each link has its own pair of MAC addresses. If this link were a different technology, such as a serial line, the new frame would even be a different kind of frame altogether; the IP addresses in the packet inside would be the same." },
      ],
      http: {
        request: "Frame 2\n  source MAC:      [[02:00:5e:10:00:02]]\n  destination MAC: [[02:00:5e:10:00:03]]\n  source IP:       192.168.1.23\n  destination IP:  203.0.113.10",
        note: "New MAC addresses, same IP addresses",
      },
    },
    {
      title: "Frame 3",
      caption: "R2 sees that the server's network is directly connected. It uses ARP for 203.0.113.10 itself, gets the server's MAC address, and builds the last frame. The server receives the packet.",
      show: ["r2", "server"],
      highlight: ["r2", "server"],
      flow: { from: "r2", to: "server", label: "frame 3", tone: "request" },
      facts: [{ label: "IP addresses", value: "192.168.1.23 > 203.0.113.10" }, { label: "MAC addresses", value: "..00:04 > ..00:05" }],
      detail: [
        { p: "Only on the last link does the destination MAC address belong to the final destination. On every earlier link it belonged to the next router." },
      ],
      http: {
        request: "Frame 3\n  source MAC:      [[02:00:5e:10:00:04]]\n  destination MAC: [[02:00:5e:10:00:05]]\n  source IP:       192.168.1.23\n  destination IP:  203.0.113.10",
        note: "Only now is the destination MAC the server's",
      },
    },
    {
      title: "Reply",
      caption: "The server's reply makes the same trip backwards: from 203.0.113.10 to 192.168.1.23 all the way, in three new frames. The server sends its first frame to R2, its own default gateway.",
      show: ["pc", "switch", "r1", "r2", "server"],
      highlight: ["server"],
      flow: { from: "server", to: "pc", label: "reply", tone: "response" },
      facts: [{ label: "IP addresses", value: "203.0.113.10 > 192.168.1.23" }, { label: "MAC addresses", value: "rewritten each hop" }],
      detail: [
        { p: "The routers have usually learned each other's MAC addresses from the first trip, so the reply often needs no new ARP questions. The one common exception to IPs staying the same is NAT, from lessons 19 and 55, where a router deliberately rewrites an IP address." },
      ],
    },
    {
      title: "Exam traps",
      caption: "What the CCNA exam asks about addresses crossing a network.",
      show: ["pc", "switch", "r1", "r2", "server"],
      highlight: ["r1", "r2"],
      facts: [{ label: "IP addresses", value: "unchanged" }, { label: "MAC addresses", value: "rewritten" }],
      detail: [
        { warn: "As a packet crosses routers, the source and destination IP addresses stay the same (unless NAT is used), while the source and destination MAC addresses change on every link. Switches do not change either." },
        { warn: "When a host sends to another network, the destination MAC in its frame is the default gateway's MAC address, and the destination IP is the final destination's IP address. A host uses ARP for its gateway's IP address, never for a remote host's." },
      ],
    },
  ],
};
