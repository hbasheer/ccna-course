export default {
  id: "96-vxlan",
  number: 96,
  title: "VXLAN: stretching layer 2 across layer 3",
  track: "Switching",
  summary: "In a modern data centre every link between switches is routed, yet two virtual machines in different racks still need to share one subnet. See how VXLAN wraps each Ethernet frame in UDP to cross the routed network, how tunnel endpoints and 24-bit VNIs replace VLAN IDs, and what the extra header costs.",
  kind: "walkthrough",
  learn: [
    "Why data centres need layer 2 segments across a routed network",
    "What VXLAN tunnel endpoints, VTEPs, do",
    "What is inside a VXLAN packet, and why the MTU must grow",
    "How VNIs replace VLAN IDs, and why there are millions of them",
    "How VTEPs learn where each device is",
  ],
  intro: [
    { p: "Large data centres avoid spanning tree altogether: every switch-to-switch link is routed, so all links carry traffic and failures are handled by routing. But servers and virtual machines often still need to share one subnet across racks, for example so a VM can move to another rack and keep its IP address. VXLAN, Virtual Extensible LAN, gives both." },
    { p: "Think of posting a letter inside another envelope. The inner letter is addressed to a person in an office; the outer envelope only needs the postal address of the building. The postal service never opens it. Here VM-A in rack 1 and VM-B in rack 2 are both in 10.10.10.0/24, behind leaf switches LEAF1 and LEAF2, joined through the routed switch SPINE1." },
  ],
  diagram: {
    nodes: [
      { id: "vma", label: "VM-A 10.10.10.11", kind: "server", x: 0, y: 800 },
      { id: "leaf1", label: "LEAF1, VTEP 10.255.0.1", kind: "l3switch", x: 320, y: 400 },
      { id: "spine", label: "SPINE1", kind: "l3switch", x: 720, y: 0 },
      { id: "leaf2", label: "LEAF2, VTEP 10.255.0.2", kind: "l3switch", x: 1120, y: 400 },
      { id: "vmb", label: "VM-B 10.10.10.12", kind: "server", x: 1440, y: 800 },
    ],
    links: [
      { from: "vma", to: "leaf1", medium: "copper" },
      { from: "leaf1", to: "spine", medium: "fiber" },
      { from: "spine", to: "leaf2", medium: "fiber" },
      { from: "leaf2", to: "vmb", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "The need",
      caption: "LEAF1 and LEAF2 are joined only by routed links through SPINE1, so there is no VLAN between them. Yet VM-A and VM-B are in the same subnet and expect to reach each other directly, at layer 2, as if on one switch.",
      show: ["vma", "leaf1", "spine", "leaf2", "vmb"],
      highlight: ["vma", "vmb"],
      facts: [{ label: "Part", value: "the problem" }, { label: "VXLAN", value: "same subnet, routed path" }],
      detail: [
        { p: "Stretching a VLAN across the data centre with trunks would bring back spanning tree and its blocked links, and VLAN IDs run out at 4094, too few for a provider hosting thousands of customers." },
      ],
    },
    {
      title: "Overlay",
      caption: "VXLAN builds a layer 2 overlay on top of the routed underlay. The routed links between switches stay exactly as they are; layer 2 frames travel across them inside tunnels, much as SD-WAN tunnels did in lesson 82.",
      show: ["vma", "leaf1", "spine", "leaf2", "vmb"],
      highlight: ["leaf1", "leaf2"],
      facts: [{ label: "Part", value: "overlay and underlay" }, { label: "VXLAN", value: "layer 2 inside layer 3" }],
      detail: [
        { p: "The underlay is the real routed network, usually running OSPF or BGP between the leaf and spine switches. The overlay is the virtual network the servers see. Lesson 166 returns to overlays and fabrics." },
      ],
    },
    {
      title: "VTEPs",
      caption: "The tunnels end on VXLAN tunnel endpoints, VTEPs, here the leaf switches. Each VTEP has an address in the underlay, usually on a loopback interface: 10.255.0.1 for LEAF1 and 10.255.0.2 for LEAF2.",
      show: ["leaf1", "spine", "leaf2"],
      highlight: ["leaf1", "leaf2"],
      facts: [{ label: "Part", value: "VTEPs" }, { label: "VXLAN", value: "the leaf switches" }],
      detail: [
        { p: "A VTEP can also be software inside a server's hypervisor, wrapping VM traffic before it even reaches the physical switch. Either way, only the VTEPs know about the tunnels; the spine just routes IP." },
      ],
    },
    {
      title: "Wrapping",
      caption: "LEAF1 takes VM-A's Ethernet frame, everything except its final check value, and puts it behind a VXLAN header, a UDP header to port 4789, and an IP header from 10.255.0.1 to 10.255.0.2. To SPINE1 it is an ordinary UDP packet, routed like any other.",
      show: ["vma", "leaf1", "spine"],
      highlight: ["leaf1"],
      flow: { from: "leaf1", to: "spine", label: "UDP 4789 to 10.255.0.2", tone: "request" },
      facts: [{ label: "Part", value: "encapsulation" }, { label: "VXLAN", value: "frame in UDP" }],
      detail: [
        { code: "| outer Ethernet | outer IP | outer UDP | VXLAN | original frame |\n\nouter IP     10.255.0.1 -> 10.255.0.2\nouter UDP    port 4789\nVXLAN        VNI 10010\noriginal     10.10.10.11 -> 10.10.10.12\noverhead     50 bytes", lang: "text" },
        { p: "The wrapping adds about 50 bytes. A full 1500-byte packet becomes too big for a standard link, so the underlay's MTU is raised, typically to 9000 bytes, or at least 1550. Forgetting this causes the MTU problems seen in lesson 77." },
      ],
    },
    {
      title: "VNI",
      caption: "The VXLAN header carries a 24-bit VXLAN network identifier, the VNI. It plays the role of the VLAN ID, but 24 bits allow about 16 million segments instead of 4094. On LEAF1 and LEAF2, local VLAN 10 is mapped to VNI 10010.",
      show: ["leaf1", "leaf2"],
      highlight: ["leaf1", "leaf2"],
      facts: [{ label: "Part", value: "VNI" }, { label: "VXLAN", value: "24 bits, 16 million" }],
      detail: [
        { p: "The VLAN number only has meaning on each leaf's own ports; the VNI is what identifies the segment across the data centre. Two leaves could even use different local VLANs for the same VNI." },
      ],
    },
    {
      title: "Unwrap",
      caption: "LEAF2 receives the UDP packet addressed to itself, sees port 4789, removes the outer headers, reads VNI 10010, and delivers the original frame out of its VLAN 10 port to VM-B. VM-B sees an ordinary frame from VM-A, as if they shared a switch.",
      show: ["spine", "leaf2", "vmb"],
      highlight: ["leaf2", "vmb"],
      flow: { from: "leaf2", to: "vmb", label: "original frame, VLAN 10", tone: "request" },
      facts: [{ label: "Part", value: "decapsulation" }, { label: "VXLAN", value: "VNI back to VLAN" }],
      detail: [
        { p: "Neither VM knows VXLAN exists. If VM-A later moves to rack 2, it keeps 10.10.10.11, because the subnet exists on every leaf that carries VNI 10010." },
      ],
    },
    {
      title: "Learning",
      caption: "Each VTEP must know behind which other VTEP every MAC address lives. The original method floods unknown frames to all VTEPs and learns from replies, like a switch. Modern data centres use BGP EVPN instead: the VTEPs announce their local MAC and IP addresses to each other, so far less needs flooding.",
      show: ["leaf1", "spine", "leaf2"],
      highlight: ["spine"],
      facts: [{ label: "Part", value: "learning" }, { label: "VXLAN", value: "flood or BGP EVPN" }],
      detail: [
        { p: "EVPN uses the BGP from lesson 79 to carry addresses instead of internet routes. VXLAN is beyond what the CCNA exam asks you to configure, but it is the standard way to build data centre networks today." },
        { warn: "Key points: VXLAN carries Ethernet frames inside UDP, port 4789, across a routed underlay. Tunnels start and end on VTEPs. A 24-bit VNI identifies each segment, allowing about 16 million. The extra 50 bytes mean the underlay MTU must be raised. VTEPs learn addresses by flooding or, in modern designs, with BGP EVPN." },
      ],
    },
  ],
};
