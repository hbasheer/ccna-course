export default {
  id: "166-overlay-fabric",
  number: 166,
  title: "Overlay, underlay and fabric",
  track: "Automation",
  summary: "See a virtual network drawn on top of the physical one, as in Cisco SD-Access. The underlay is a simple routed network that connects every switch; the overlay is a set of VXLAN tunnels carrying users' traffic; together, managed by a controller, they form a fabric with edge, border and control plane nodes, where users keep their address and policy wherever they plug in.",
  kind: "walkthrough",
  learn: [
    "What the underlay network does and why it is kept simple",
    "How an overlay builds virtual networks with tunnels",
    "What a fabric is",
    "The jobs of edge, border and control plane nodes",
    "How a fabric applies policy by group instead of by address",
  ],
  intro: [
    { p: "Lesson 96 showed VXLAN stretching a layer 2 network across a routed one, and lesson 165 introduced controllers. Combine the two and you get the design used in modern campus and data centre networks: a physical network that only moves packets, with virtual networks laid on top and run by a controller." },
    { p: "Think of a city's roads and its bus routes. The roads are built once and just need to connect every place. The bus routes, drawn on top, can be added, changed and removed without digging up a single road. Here the company rebuilds its campus as a fabric, managed by its controller at 192.168.99.30." },
  ],
  diagram: {
    nodes: [
      { id: "ctrl", label: "Controller", kind: "service", x: 640, y: 0 },
      { id: "cp", label: "Control plane node", kind: "l3switch", x: 1100, y: 0 },
      { id: "edge1", label: "Edge node, floor 1", kind: "switch", x: 160, y: 720 },
      { id: "edge2", label: "Edge node, floor 2", kind: "switch", x: 640, y: 720 },
      { id: "border", label: "Border node", kind: "l3switch", x: 1100, y: 720 },
      { id: "laptop", label: "Maya's laptop", kind: "laptop", x: 160, y: 360 },
      { id: "out", label: "Data centre and internet", kind: "cloud", x: 1500, y: 720 },
    ],
    links: [
      { from: "ctrl", to: "cp", medium: "copper" },
      { from: "edge1", to: "edge2", medium: "fiber" },
      { from: "edge2", to: "border", medium: "fiber" },
      { from: "cp", to: "border", medium: "fiber" },
      { from: "laptop", to: "edge1", medium: "copper" },
      { from: "border", to: "out", medium: "fiber" },
      { from: "ctrl", to: "edge2", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "Underlay",
      caption: "The underlay is the physical network: switches joined by routed links, running a routing protocol such as IS-IS or OSPF. Its only job is to let every switch reach every other switch's loopback address. It carries no VLANs between switches and needs no spanning tree, so it stays simple and stable.",
      show: ["cp", "edge1", "edge2", "border"],
      highlight: ["edge1", "edge2", "border"],
      facts: [{ label: "Layer", value: "underlay" }, { label: "Job", value: "connect every switch" }],
      detail: [
        { p: "Routed links between switches avoid the loops and blocked ports of lessons 91 to 94. Every link can carry traffic at once, with traffic spread across equal-cost paths." },
      ],
    },
    {
      title: "Overlay",
      caption: "The overlay is the virtual network built on top: tunnels between switches that carry users' traffic. When Maya's laptop sends to a server, her edge switch wraps the frame in a VXLAN header, from lesson 96, and sends it across the underlay to the right switch, which unwraps it.",
      show: ["laptop", "edge1", "edge2", "border", "out"],
      highlight: ["laptop", "border"],
      flow: { from: "edge1", to: "border", label: "VXLAN tunnel over the underlay", tone: "request" },
      facts: [{ label: "Layer", value: "overlay" }, { label: "Job", value: "virtual networks in tunnels" }],
      detail: [
        { p: "The underlay switches in between only see packets from one switch to another and forward them by address; they never need to know about users, VLANs or policy. Overlays can be added or changed without touching the underlay." },
      ],
    },
    {
      title: "Fabric",
      caption: "Underlay plus overlay, built and managed by a controller, is called a fabric. In Cisco SD-Access the controller is Catalyst Center: engineers define virtual networks and policies there, and it configures every switch. Data centres use the same idea in Cisco ACI.",
      show: ["ctrl", "cp", "edge1", "edge2", "border"],
      highlight: ["ctrl"],
      facts: [{ label: "Layer", value: "fabric" }, { label: "Job", value: "underlay, overlay, controller" }],
      detail: [
        { p: "SD-Access uses VXLAN for the overlay data plane, a protocol called LISP for its control plane, and Cisco TrustSec group tags for policy." },
      ],
    },
    {
      title: "Roles",
      caption: "Switches in a fabric have roles. Edge nodes are where users and devices connect. Border nodes connect the fabric to the outside: the data centre, the WAN and the internet. The control plane node keeps a map of which endpoint is behind which edge node, so traffic can be tunnelled to the right place.",
      show: ["cp", "edge1", "edge2", "border", "out"],
      highlight: ["cp", "border"],
      facts: [{ label: "Layer", value: "node roles" }, { label: "Job", value: "edge, border, control plane" }],
      detail: [
        { p: "The control plane node works like a directory: edge nodes register who is connected to them and ask where a destination lives, instead of flooding to find out." },
      ],
    },
    {
      title: "Move",
      caption: "Maya takes her laptop to a meeting on floor 2 and plugs in there. She keeps the same IP address and the same access rights. Her new edge node registers her with the control plane node, and traffic for her is tunnelled to floor 2 from then on.",
      show: ["laptop", "cp", "edge1", "edge2"],
      highlight: ["edge2"],
      flow: { from: "edge2", to: "cp", label: "Maya is now here", tone: "request" },
      facts: [{ label: "Layer", value: "mobility" }, { label: "Job", value: "same address anywhere" }],
      detail: [
        { p: "In a traditional network, a different floor often means a different VLAN and subnet, a new address, and different ACL entries. The fabric removes that link between where you sit and who you are." },
      ],
    },
    {
      title: "Policy",
      caption: "Policy follows groups, not addresses. Maya's account puts her in the Sales group, the printers in a Printers group, and rules say which groups may talk to which. The same rule applies wherever each device connects, and virtual networks keep whole departments completely apart.",
      show: ["ctrl", "laptop", "edge1", "edge2", "border"],
      highlight: ["ctrl"],
      facts: [{ label: "Layer", value: "group policy" }, { label: "Job", value: "rules by group" }],
      detail: [
        { p: "Virtual networks in a fabric are VRFs, from lesson 81, carried across the overlay. Group rules are the zero trust idea from lesson 147 applied inside the campus." },
        { warn: "For the exam: the underlay is the physical routed network connecting the devices; the overlay is the virtual network of tunnels, such as VXLAN, built on top; a fabric is underlay plus overlay managed by a controller, as in Cisco SD-Access with Catalyst Center. Fabric roles include edge, border and control plane nodes." },
      ],
    },
  ],
};
