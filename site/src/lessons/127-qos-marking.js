export default {
  id: "127-qos-marking",
  number: 127,
  title: "QoS: classification, marking and priority",
  track: "High availability and QoS",
  summary: "Find out why a video call stutters when someone starts a big download, what delay, jitter and loss do to voice and video, and how quality of service fixes it: classify traffic, mark it with CoS and DSCP values, trust marks only where it is safe, and let the marks decide who goes first.",
  kind: "walkthrough",
  learn: [
    "Why congestion hurts voice and video more than other traffic",
    "What delay, jitter and loss are, with typical voice limits",
    "What classification and marking mean",
    "How CoS and DSCP values are carried, and the common DSCP names",
    "What a trust boundary is and where it sits",
  ],
  intro: [
    { p: "Most of the time a network has spare capacity and everything flows. But every link fills up sometimes, and then packets queue. A file download does not mind waiting a little; a voice call does. Quality of service, QoS, decides which traffic waits and which goes first." },
    { p: "Think of an ambulance lane on a busy road. Most cars queue, but vehicles marked as ambulances are let through first, and the marking is checked at the entrance so ordinary cars cannot paint a siren on themselves. Here an IP phone and a PC share SW1, and R1's WAN link to the branch is often full." },
  ],
  diagram: {
    nodes: [
      { id: "phone", label: "IP phone", kind: "ipphone", x: 0, y: 0 },
      { id: "pc", label: "PC downloading", kind: "pc", x: 0, y: 720 },
      { id: "sw1", label: "SW1, trust boundary", kind: "switch", x: 480, y: 360 },
      { id: "r1", label: "R1", kind: "router", x: 960, y: 360 },
      { id: "wan", label: "WAN to branch", kind: "cloud", x: 1400, y: 360 },
    ],
    links: [
      { from: "phone", to: "sw1", medium: "copper" },
      { from: "pc", to: "sw1", medium: "copper" },
      { from: "sw1", to: "r1", medium: "trunk" },
      { from: "r1", to: "wan", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "Congestion",
      caption: "The PC starts a large download over the WAN link. The link is now full, so packets from the phone wait in the same queue as the download's. The call starts to break up, even though the link never stopped working.",
      show: ["phone", "pc", "sw1", "r1", "wan"],
      highlight: ["r1"],
      flow: { from: "pc", to: "r1", label: "big download fills the link", tone: "request" },
      facts: [{ label: "Idea", value: "congestion" }, { label: "Value", value: "everyone waits equally" }],
      detail: [
        { p: "Congestion happens wherever traffic arrives faster than it can leave, most often where a fast LAN meets a slower WAN link. Adding bandwidth helps, but cannot always be done, and bursts still happen." },
      ],
    },
    {
      title: "Delay, jitter",
      caption: "Three things hurt real-time traffic. Delay is how long a packet takes to arrive. Jitter is variation in that delay, so packets arrive unevenly. Loss is packets that never arrive. Voice needs one-way delay under about 150 milliseconds, jitter under about 30 and loss under 1 percent.",
      show: ["phone", "sw1", "r1", "wan"],
      highlight: ["phone"],
      facts: [{ label: "Idea", value: "delay, jitter, loss" }, { label: "Value", value: "150 ms, 30 ms, 1 %" }],
      detail: [
        { p: "A download simply resends a lost packet and finishes a moment later. A voice packet that arrives late is useless, because the moment it carried has already passed. Video has similar needs; email and file transfers barely care." },
      ],
    },
    {
      title: "Classify",
      caption: "Classification is recognising what kind of traffic each packet is. It can be done by address, by port number, by an ACL, or by NBAR, Cisco's application recognition, which identifies applications by what their traffic looks like.",
      show: ["phone", "pc", "sw1"],
      highlight: ["sw1"],
      facts: [{ label: "Idea", value: "classification" }, { label: "Value", value: "what is this traffic?" }],
      detail: [
        { p: "Classifying deeply on every device would be slow and repetitive, so it is done once, near the edge of the network. The result is then written into the packet itself: marking." },
      ],
    },
    {
      title: "CoS",
      caption: "At layer 2, the mark is CoS, class of service: the 3-bit priority field in the 802.1Q tag from lesson 87, a value from 0 to 7. The IP phone tags its voice frames with CoS 5, the priority value lesson 86 mentioned. CoS only exists on links that carry tags.",
      show: ["phone", "sw1"],
      highlight: ["phone"],
      flow: { from: "phone", to: "sw1", label: "CoS 5, DSCP EF", tone: "request" },
      facts: [{ label: "Idea", value: "layer 2 mark" }, { label: "Value", value: "CoS 0 to 7" }],
      detail: [
        { p: "Because CoS lives in the 802.1Q tag, it disappears when a router removes the frame's layer 2 header. A mark that survives across routers has to be in the IP header." },
      ],
    },
    {
      title: "DSCP",
      caption: "At layer 3, the mark is DSCP, Differentiated Services Code Point: 6 bits in the IP header, values 0 to 63, which stay with the packet across every router. Common values have names: EF for voice, AF41 for video, CS3 for call signalling, and DF, 0, for everything else.",
      show: ["phone", "sw1", "r1", "wan"],
      highlight: ["r1"],
      facts: [{ label: "Idea", value: "layer 3 mark" }, { label: "Value", value: "DSCP 0 to 63" }],
      detail: [
        { code: "EF      46\nAF41    34\nAF31    26\nCS3     24\nDF      0", lang: "text" },
        { p: "EF means expedited forwarding, the top priority, used for voice. The AF classes, assured forwarding, give groups of traffic such as video their own share. DF, default forwarding, is best effort, which is what unmarked traffic gets." },
      ],
    },
    {
      title: "Trust",
      caption: "A trust boundary is where the network decides whose marks to believe. SW1 trusts the phone's marks, but resets the PC's to 0: otherwise anyone could mark their download as EF and push ahead of the calls. The boundary sits as close to the user as possible.",
      show: ["phone", "pc", "sw1"],
      highlight: ["sw1"],
      facts: [{ label: "Idea", value: "trust boundary" }, { label: "Value", value: "trust the phone, not the PC" }],
      detail: [
        { p: "mls qos trust device cisco-phone, from lesson 86, trusts marks only when CDP confirms a Cisco phone is attached. Beyond the trust boundary, every device simply believes the marks it receives." },
      ],
    },
    {
      title: "Priority",
      caption: "Marks themselves change nothing. They are labels that devices act on: R1 sees EF on the phone's packets and puts them in a priority queue that is always served first, while the download waits its turn. Lesson 128 shows the queues.",
      show: ["phone", "pc", "sw1", "r1", "wan"],
      highlight: ["r1"],
      flow: { from: "r1", to: "wan", label: "EF first, download waits", tone: "request" },
      facts: [{ label: "Idea", value: "priority" }, { label: "Value", value: "marks drive queues" }],
      detail: [
        { p: "Across the internet, marks are usually ignored or reset, because providers do not trust them. QoS works best inside a company network, and across WAN services that honour the marks." },
        { warn: "For the exam: QoS manages delay, jitter and loss during congestion. Classification identifies traffic; marking records the class in CoS, 3 bits in the 802.1Q tag, or DSCP, 6 bits in the IP header. EF, DSCP 46, is for voice. The trust boundary is where marks start to be trusted, ideally at the access switch or IP phone." },
      ],
    },
  ],
};
