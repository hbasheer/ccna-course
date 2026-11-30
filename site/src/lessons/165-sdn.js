export default {
  id: "165-sdn",
  number: 165,
  title: "Controller-based networking: planes and APIs",
  track: "Automation",
  summary: "Split a router's work into the data plane that forwards packets, the control plane that decides where they go and the management plane that engineers use. Compare traditional networks, where every device decides for itself, with controller-based networks, and learn the southbound APIs a controller uses to talk to devices and the northbound APIs that scripts use to talk to the controller.",
  kind: "walkthrough",
  learn: [
    "What the data, control and management planes do",
    "How traditional networks distribute the control plane",
    "What changes when a controller centralises control",
    "What southbound APIs are, with examples",
    "What northbound APIs are and who uses them",
  ],
  intro: [
    { p: "Lesson 164 mentioned controller-based management. To see what a controller really changes, it helps to split what a network device does into three jobs, called planes. Then the controller model, often called software-defined networking, SDN, becomes simple: some jobs move from every device to one central place." },
    { p: "Think of a city's traffic. The cars moving along the roads are the data plane. The traffic lights and the decisions about which way traffic flows are the control plane. In an old city every junction runs its own lights; in a smart city one control centre sees every junction and sets them all. Here a controller at 192.168.99.30 manages the campus switches." },
  ],
  diagram: {
    nodes: [
      { id: "app", label: "Script or app", kind: "laptop", x: 640, y: 0 },
      { id: "ctrl", label: "Controller 192.168.99.30", kind: "service", x: 640, y: 360 },
      { id: "sw1", label: "SW1", kind: "switch", x: 160, y: 720 },
      { id: "dsw1", label: "DSW1", kind: "l3switch", x: 640, y: 720 },
      { id: "r1", label: "R1", kind: "router", x: 1120, y: 720 },
    ],
    links: [
      { from: "app", to: "ctrl", medium: "copper" },
      { from: "ctrl", to: "sw1", medium: "copper" },
      { from: "ctrl", to: "dsw1", medium: "copper" },
      { from: "ctrl", to: "r1", medium: "copper" },
      { from: "sw1", to: "dsw1", medium: "trunk" },
      { from: "dsw1", to: "r1", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "Data plane",
      caption: "The data plane is the forwarding work: a frame or packet arrives, the device looks up its MAC address table or routing table, applies ACLs, and sends it out of the right port. It happens millions of times a second, usually in special hardware.",
      show: ["sw1", "dsw1", "r1"],
      highlight: ["sw1", "dsw1", "r1"],
      flow: { from: "sw1", to: "r1", label: "user traffic forwarded", tone: "request" },
      facts: [{ label: "Part", value: "data plane" }, { label: "Job", value: "forward each packet" }],
      detail: [
        { p: "The data plane is also called the forwarding plane. Everything users send, web pages, calls, files, travels through it." },
      ],
    },
    {
      title: "Control",
      caption: "The control plane builds the tables the data plane uses: OSPF exchanging routes, spanning tree choosing which ports forward, ARP filling the table of neighbours' addresses. The management plane is how people and tools reach the device: SSH, SNMP and the console.",
      show: ["sw1", "dsw1", "r1"],
      highlight: ["dsw1"],
      flow: { from: "dsw1", to: "r1", label: "OSPF hellos and routes", tone: "response" },
      facts: [{ label: "Part", value: "control and management planes" }, { label: "Job", value: "build tables, be managed" }],
      detail: [
        { p: "Routing protocols from lessons 71 to 79 and spanning tree from lessons 91 to 93 are all control plane work. Control plane traffic is between devices; it is not user traffic." },
      ],
    },
    {
      title: "Traditional",
      caption: "In a traditional network, every device has its own control plane and makes its own decisions, talking to neighbours to agree on routes and loops. Engineers configure each device separately. This distributed design is robust, but there is no single place to see or change the whole network.",
      show: ["sw1", "dsw1", "r1"],
      highlight: ["sw1", "dsw1", "r1"],
      facts: [{ label: "Part", value: "traditional networks" }, { label: "Job", value: "each device decides" }],
      detail: [
        { p: "Everything built so far in this course is traditional: OSPF on each router, spanning tree on each switch, each configured by hand." },
      ],
    },
    {
      title: "Controller",
      caption: "In a controller-based network, a central controller takes over much of the control and management work. It knows the whole topology, holds the policy, and programs the devices. The devices keep doing the data plane forwarding, fast, in hardware.",
      show: ["ctrl", "sw1", "dsw1", "r1"],
      highlight: ["ctrl"],
      facts: [{ label: "Part", value: "controller" }, { label: "Job", value: "centralised control" }],
      detail: [
        { p: "This separation of the control plane from the data plane is the core idea of SDN. In practice most controllers leave some control plane functions on the devices, so they keep working if the controller is unreachable." },
      ],
    },
    {
      title: "Southbound",
      caption: "The controller talks down to the devices through southbound interfaces, drawn below it. Examples are NETCONF and RESTCONF, from lesson 169, OpenFlow, which programs forwarding tables directly, and plain SSH with CLI commands for older devices.",
      show: ["ctrl", "sw1", "dsw1", "r1"],
      highlight: ["sw1", "dsw1", "r1"],
      flow: { from: "ctrl", to: "dsw1", label: "southbound: NETCONF", tone: "request" },
      facts: [{ label: "Part", value: "southbound API" }, { label: "Job", value: "controller to devices" }],
      detail: [
        { p: "OpFlex, used in Cisco ACI data centres, is another southbound protocol. Which ones a controller uses depends on the devices it supports." },
      ],
    },
    {
      title: "Northbound",
      caption: "Scripts and applications talk to the controller through northbound interfaces, drawn above it, almost always REST APIs exchanging JSON, from lessons 167 and 168. One API call can ask the controller for every device's health, or create a VLAN on every switch.",
      show: ["app", "ctrl", "sw1", "dsw1", "r1"],
      highlight: ["app"],
      flow: { from: "app", to: "ctrl", label: "northbound: REST API", tone: "request" },
      facts: [{ label: "Part", value: "northbound API" }, { label: "Job", value: "apps to controller" }],
      detail: [
        { p: "Cisco Catalyst Center for campuses, Catalyst SD-WAN Manager from lesson 82 for WANs and APIC for ACI data centres are controllers with both kinds of interface. Lesson 166 shows the overlay fabric such controllers build." },
        { warn: "For the exam: the data plane forwards traffic; the control plane builds forwarding tables; the management plane is used to configure and monitor. Traditional networks distribute the control plane across devices; controller-based networks centralise it. Southbound APIs connect the controller to devices, such as NETCONF, RESTCONF, OpenFlow and SSH; northbound APIs, usually REST, connect applications to the controller." },
      ],
    },
  ],
};
