export default {
  id: "20-osi-lower",
  number: 20,
  title: "The OSI model, part 1: layers 1 to 3",
  track: "Network models",
  summary: "Meet the seven-layer OSI model as a seven-floor building, then follow a message down the bottom three floors: signals on the wire, frames with MAC addresses, and packets with IP addresses.",
  kind: "walkthrough",
  learn: [
    "What the OSI model is and why networks are split into layers",
    "The names of all seven layers, and a way to remember them",
    "What the physical, data link and network layers each do",
    "Which devices work at layers 1, 2 and 3",
    "How engineers use the layers to troubleshoot",
  ],
  intro: [
    { p: "Picture a seven-floor office building where a letter is prepared. On the top floor someone writes it. Each floor below adds something, an envelope, an address, a stamp, until the ground floor hands it to the courier. At the other end, the floors undo the work in reverse." },
    { p: "Engineers describe networks the same way, with a seven-layer model called OSI. You have already met the bottom floors: signals in lesson 11, frames and MAC addresses in lessons 6 and 8, packets and IP addresses in lesson 8. This lesson puts them in order." },
  ],
  diagram: {
    nodes: [
      { id: "laptop", label: "Laptop", kind: "laptop", x: 0, y: 0 },
      { id: "hub", label: "Hub", kind: "hub", x: 320, y: 320 },
      { id: "switch", label: "Switch", kind: "switch", x: 640, y: 0 },
      { id: "router", label: "Router", kind: "router", x: 960, y: 320 },
      { id: "server", label: "Web server", kind: "server", x: 1280, y: 0 },
    ],
    links: [
      { from: "laptop", to: "hub", medium: "copper" },
      { from: "hub", to: "switch", medium: "copper" },
      { from: "switch", to: "router", medium: "copper" },
      { from: "router", to: "server", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "Seven floors",
      caption: "The OSI model splits the work of networking into seven layers, numbered from the bottom: 1 physical, 2 data link, 3 network, 4 transport, 5 session, 6 presentation and 7 application.",
      show: ["laptop", "hub", "switch", "router", "server"],
      highlight: ["laptop", "server"],
      facts: [{ label: "Layer", value: "1 to 7" }, { label: "Unit", value: "depends on layer" }],
      detail: [
        { p: "OSI stands for Open Systems Interconnection. It was published in the 1980s by ISO, an international standards body. The internet does not follow it exactly, as lesson 22 shows, but engineers everywhere use its layer numbers as a shared vocabulary: a layer 2 problem, a layer 3 switch." },
        { tip: "A common way to remember the layers from 1 to 7 is the sentence Please Do Not Throw Sausage Pizza Away: Physical, Data link, Network, Transport, Session, Presentation, Application." },
      ],
    },
    {
      title: "Why layers",
      caption: "Each layer does one job and only talks to the layer just above and just below it. So one layer can change without the others noticing. Your browser works the same on Wi-Fi or a cable.",
      show: ["laptop", "hub", "switch", "router", "server"],
      highlight: [],
      facts: [{ label: "Layer", value: "1 to 7" }, { label: "Unit", value: "depends on layer" }],
      detail: [
        { p: "Layers also let different companies build different parts. A cable maker only needs to follow the layer 1 rules; a browser maker only cares about the top layers. As long as each follows its layer's rules, the parts work together." },
        { p: "This lesson covers the bottom three layers, which move data across the network. Lesson 21 covers the top four, which serve the programs at each end." },
      ],
    },
    {
      title: "Layer 1",
      caption: "Layer 1, the physical layer, sends bits as signals: electrical pulses in copper, flashes of light in fiber, radio waves in Wi-Fi. It does not know what the bits mean; it just moves them.",
      show: ["laptop", "hub"],
      highlight: ["laptop", "hub"],
      flow: { from: "laptop", to: "hub", label: "signals", tone: "request" },
      facts: [{ label: "Layer", value: "1 physical" }, { label: "Unit", value: "bits" }],
      detail: [
        { p: "Layer 1 covers cables, connectors, pins, signal levels, speeds and distances: everything in lesson 11. Devices that work only at layer 1, such as hubs and repeaters, copy signals without reading them, as lesson 16 showed." },
      ],
    },
    {
      title: "Layer 2",
      caption: "Layer 2, the data link layer, puts data into frames with a source and destination MAC address, and gets them across one link to the next device. It also checks each frame for damage.",
      show: ["laptop", "hub", "switch"],
      highlight: ["switch"],
      flow: { from: "hub", to: "switch", label: "frame", tone: "request" },
      facts: [{ label: "Layer", value: "2 data link" }, { label: "Unit", value: "frame" }],
      detail: [
        { p: "At the end of every frame is a check value called the FCS, short for frame check sequence. The receiver recalculates it; if the numbers differ, some bits were damaged on the way and the frame is thrown away." },
        { p: "Switches and network cards work at layer 2. Ethernet and Wi-Fi each define their own layer 1 and layer 2 rules, which is why a frame on Wi-Fi looks different from one on a cable, while the packet inside is the same." },
      ],
    },
    {
      title: "Layer 3",
      caption: "Layer 3, the network layer, puts data into packets with a source and destination IP address, and finds a path across many networks from one end to the other. Routers work here.",
      show: ["switch", "router", "server"],
      highlight: ["router"],
      flow: { from: "router", to: "server", label: "packet", tone: "request" },
      facts: [{ label: "Layer", value: "3 network" }, { label: "Unit", value: "packet" }],
      detail: [
        { p: "Layer 2 gets data across one link; layer 3 gets it all the way across the internet. That is why the MAC addresses change at every router while the IP addresses stay the same, as lesson 6 showed, apart from the NAT swap at a home router from lesson 19." },
        { p: "IPv4 and IPv6 are layer 3 protocols. Routers and layer 3 switches read layer 3 addresses to decide where packets go." },
      ],
    },
    {
      title: "Going down",
      caption: "To send, the laptop works down the layers. Layer 3 builds the packet with IP addresses. Layer 2 wraps it in a frame with MAC addresses and a check value. Layer 1 turns the frame into signals.",
      show: ["laptop", "hub"],
      highlight: ["laptop"],
      facts: [{ label: "Layer", value: "3 to 1" }, { label: "Unit", value: "packet in frame" }],
      detail: [
        { p: "Each layer treats what it gets from above as data to carry, and adds its own information around it. The frame carries the packet; the packet carries the data from the layers above. Lesson 22 calls this wrapping encapsulation." },
      ],
      http: {
        request: "Layer 2 frame\n  destination MAC: 02:00:5e:10:00:01\n  source MAC:      02:00:5e:10:00:0a\n  Layer 3 packet\n    source IP:      192.168.1.23\n    destination IP: [[203.0.113.10]]\n    data\n  FCS: 0x3a5c91e2",
        note: "The frame wraps the packet; layer 1 sends it as signals",
      },
    },
    {
      title: "How deep",
      caption: "Each device reads only as many layers as its job needs. The hub reads none and repeats signals. The switch reads up to layer 2 for the MAC address. The router reads up to layer 3 for the IP address.",
      show: ["laptop", "hub", "switch", "router", "server"],
      highlight: ["hub", "switch", "router"],
      flow: { from: "laptop", to: "server", label: "one trip", tone: "request" },
      facts: [{ label: "Layer", value: "1, 2 and 3" }, { label: "Unit", value: "bits, frame, packet" }],
      detail: [
        { p: "This is the meaning of the phrases layer 1 device, layer 2 device and layer 3 device. The laptop and the web server, as endpoints, use all seven layers, because the programs that send and receive the data live at the top." },
      ],
    },
    {
      title: "Fix by layer",
      caption: "Layers give engineers a checklist. Is the cable plugged in and the light on? That is layer 1. Does the device see its neighbours? Layer 2. Does it have an IP address and a route? Layer 3.",
      show: ["laptop", "hub", "switch", "router", "server"],
      highlight: ["laptop"],
      facts: [{ label: "Layer", value: "1, 2 and 3" }, { label: "Unit", value: "bits, frame, packet" }],
      detail: [
        { p: "Starting at layer 1 and working up is called bottom-up troubleshooting, and it saves hours: there is no point checking IP settings on a computer whose cable is unplugged. Lesson 148 covers this and other troubleshooting methods." },
      ],
    },
    {
      title: "Recap",
      caption: "Layer 1 moves bits as signals. Layer 2 moves frames across one link using MAC addresses. Layer 3 moves packets across networks using IP addresses. Hubs, switches and routers work at layers 1, 2 and 3 respectively.",
      show: ["laptop", "hub", "switch", "router", "server"],
      highlight: ["hub", "switch", "router"],
      facts: [{ label: "Layer", value: "1, 2 and 3" }, { label: "Unit", value: "bits, frame, packet" }],
      detail: [
        { warn: "For the exam, learn each layer's unit: bits at layer 1, frames at layer 2, packets at layer 3. The general name for the unit at any layer is a PDU, protocol data unit. Lesson 21 adds the top four layers." },
      ],
    },
  ],
};
