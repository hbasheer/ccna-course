export default {
  id: "128-qos-queues",
  number: 128,
  title: "QoS: queuing, congestion, policing and shaping",
  track: "High availability and QoS",
  summary: "Look inside a busy interface: packets wait in queues, a full queue drops newcomers, and WRED drops a few early to prevent worse. See how a priority queue lets voice skip ahead while other classes get guaranteed shares, and how policing drops excess traffic while shaping delays it.",
  kind: "walkthrough",
  learn: [
    "Why queues form and what tail drop does",
    "How WRED avoids congestion by dropping early",
    "How CBWFQ and LLQ give classes shares and voice priority",
    "The difference between policing and shaping",
    "How a QoS policy is put together on a Cisco router",
  ],
  intro: [
    { p: "Lesson 127 classified and marked traffic. The marks pay off at the place where packets queue: the output of a busy interface, such as R1's WAN link. What the router does with its queues decides who gets through quickly, who waits and who is dropped." },
    { p: "Think of a supermarket checkout. Without rules, one long line forms and people at the back give up. Add an express lane for small baskets and dedicated tills for each department, and everyone moves more predictably. R1's WAN service, 100 Mbps from the provider, carries voice, video, business applications and downloads." },
  ],
  diagram: {
    nodes: [
      { id: "lan", label: "Office LAN, 1 Gbps", kind: "switch", x: 0, y: 360 },
      { id: "r1", label: "R1, output queues", kind: "router", x: 640, y: 360 },
      { id: "wan", label: "WAN, 100 Mbps", kind: "cloud", x: 1280, y: 360 },
    ],
    links: [
      { from: "lan", to: "r1", medium: "trunk" },
      { from: "r1", to: "wan", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "Queues",
      caption: "Traffic arrives from a 1 Gbps LAN but the WAN service only carries 100 Mbps. When more arrives than can leave, packets wait in a queue. By default the queue is first in, first out, FIFO: whatever arrived first leaves first, voice or not.",
      show: ["lan", "r1", "wan"],
      highlight: ["r1"],
      flow: { from: "lan", to: "r1", label: "faster in than out", tone: "request" },
      facts: [{ label: "Tool", value: "queue" }, { label: "Effect", value: "FIFO by default" }],
      detail: [
        { p: "A queue absorbs short bursts, which is good. But every packet in the queue adds delay to the ones behind it, and a long queue adds jitter, both of which lesson 127 showed voice cannot tolerate." },
      ],
    },
    {
      title: "Tail drop",
      caption: "A queue has a limited size. When it is full, every new packet is simply dropped, called tail drop. It hits everything equally, voice included, and makes many TCP connections slow down and speed up together, which wastes the link.",
      show: ["lan", "r1", "wan"],
      highlight: ["r1"],
      facts: [{ label: "Tool", value: "tail drop" }, { label: "Effect", value: "full queue drops all" }],
      detail: [
        { p: "When many TCP senders lose packets at the same moment, they all back off at once and then all speed up again, a cycle called TCP global synchronisation. The link swings between overloaded and half empty." },
      ],
    },
    {
      title: "WRED",
      caption: "WRED, weighted random early detection, starts dropping a few packets before the queue is full, more as it grows, and drops packets with low-priority marks first. The TCP senders that lose a packet slow down gently, one at a time, and the queue never overflows.",
      show: ["lan", "r1", "wan"],
      highlight: ["r1"],
      facts: [{ label: "Tool", value: "WRED" }, { label: "Effect", value: "drop a few, early" }],
      detail: [
        { p: "WRED is congestion avoidance: it uses TCP's own reaction to loss to keep queues short. It is pointless for voice, which does not slow down when packets are lost, so voice is protected by other means." },
      ],
    },
    {
      title: "CBWFQ",
      caption: "Class-based weighted fair queuing, CBWFQ, gives each class of traffic its own queue and a guaranteed share of the link during congestion, for example 30 percent for business applications and 20 for video. Unused shares are lent to other classes.",
      show: ["r1", "wan"],
      highlight: ["r1"],
      facts: [{ label: "Tool", value: "CBWFQ" }, { label: "Effect", value: "a share per class" }],
      detail: [
        { p: "The router serves the queues in turn, in proportion to their shares. Classes come from the classification and marks of lesson 127: a class can be matched by DSCP, by ACL or by application." },
      ],
    },
    {
      title: "LLQ",
      caption: "Low latency queuing, LLQ, adds one strict priority queue to CBWFQ. Voice marked EF goes into it and is always sent first, ahead of every other queue, so its delay and jitter stay tiny. The priority queue is limited, for example to 20 percent as in the configuration at the end, so voice can never starve everything else.",
      show: ["lan", "r1", "wan"],
      highlight: ["r1", "wan"],
      flow: { from: "r1", to: "wan", label: "voice always first", tone: "request" },
      facts: [{ label: "Tool", value: "LLQ" }, { label: "Effect", value: "strict priority for voice" }],
      detail: [
        { p: "LLQ is the standard QoS design for voice and interactive video. Traffic that goes over the priority queue's limit during congestion is dropped, which is why calls are planned to fit within it." },
      ],
    },
    {
      title: "Policing",
      caption: "Policing enforces a rate limit by dropping, or re-marking, traffic above it. A provider polices what a customer sends at the contracted rate. It acts instantly and uses no buffer, but dropped packets make TCP retransmit.",
      show: ["r1", "wan"],
      highlight: ["wan"],
      facts: [{ label: "Tool", value: "policing" }, { label: "Effect", value: "excess dropped" }],
      detail: [
        { p: "Policing is often used where traffic enters a network, to protect it from any one customer or user." },
      ],
    },
    {
      title: "Shaping",
      caption: "Shaping smooths traffic to a rate by holding excess packets in a buffer and sending them a little later. R1's port runs at 1 Gbps but the provider contract is 100 Mbps, so R1 shapes its output to 100 Mbps: traffic is delayed instead of being dropped by the provider's policer.",
      show: ["lan", "r1", "wan"],
      highlight: ["r1"],
      facts: [{ label: "Tool", value: "shaping" }, { label: "Effect", value: "excess delayed" }],
      detail: [
        { code: "class-map match-any VOICE\nmatch dscp ef\nclass-map match-any VIDEO\nmatch dscp af41\npolicy-map WAN-QUEUES\nclass VOICE\npriority percent 20\nclass VIDEO\nbandwidth percent 20\nclass class-default\nfair-queue\nrandom-detect dscp-based\npolicy-map WAN-OUT\nclass class-default\nshape average 100000000\nservice-policy WAN-QUEUES\ninterface GigabitEthernet0/1/0\nservice-policy output WAN-OUT", lang: "ios", where: "device:R1" },
        { p: "On Cisco routers, QoS is built with the modular QoS CLI, MQC: class-maps classify, policy-maps decide what to do with each class, and service-policy applies the policy to an interface. Here the shaper creates the congestion point at 100 Mbps, and the queuing policy inside it decides who goes first." },
        { warn: "For the exam: queues form when traffic arrives faster than it can leave; tail drop discards new packets when a queue is full, and WRED drops some early to avoid it. CBWFQ guarantees bandwidth per class; LLQ adds a strict priority queue for voice. Policing drops or re-marks excess traffic; shaping buffers and delays it." },
      ],
    },
  ],
};
