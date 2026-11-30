export default {
  id: "91-stp-why",
  number: 91,
  title: "Why loops break networks: Spanning Tree basics",
  track: "Switching",
  summary: "Add a spare link between three switches for safety and watch one broadcast turn into a storm that takes the network down in seconds. See the MAC table flap and frames arrive twice, then watch Spanning Tree block one port to break the loop and open it again when a link fails.",
  kind: "walkthrough",
  learn: [
    "Why networks have redundant links between switches",
    "Why a loop at layer 2 never dies out by itself",
    "What a broadcast storm, MAC table flapping and duplicate frames are",
    "How Spanning Tree Protocol stops loops by blocking a port",
    "How Spanning Tree reopens the port when a link fails",
  ],
  intro: [
    { p: "If there is only one path between two switches, that cable is a single point of failure: cut it and part of the office goes dark. So engineers add spare links. But at layer 2, a spare link creates a loop, and loops are deadly for Ethernet. Spanning Tree Protocol, STP, is what makes the spare links safe." },
    { p: "Think of a roundabout with no exits. Cars entering it go round and round for ever, and more keep coming until nothing moves. Here SW1, SW2 and DSW1 are joined in a triangle, each linked to the other two. PC1 in VLAN 10 is on SW1." },
  ],
  diagram: {
    nodes: [
      { id: "pc1", label: "PC1", kind: "pc", x: 0, y: 0 },
      { id: "sw1", label: "SW1", kind: "switch", x: 400, y: 0 },
      { id: "sw2", label: "SW2", kind: "switch", x: 400, y: 800 },
      { id: "dsw1", label: "DSW1", kind: "l3switch", x: 1120, y: 400 },
    ],
    links: [
      { from: "pc1", to: "sw1", medium: "copper" },
      { from: "sw1", to: "sw2", medium: "copper" },
      { from: "sw1", to: "dsw1", medium: "copper" },
      { from: "sw2", to: "dsw1", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "Redundancy",
      caption: "With links SW1 to SW2, SW1 to DSW1 and SW2 to DSW1, any one cable can fail and every switch can still reach every other. That is redundancy, and every serious network has it. It also creates a loop: a frame can travel round the triangle.",
      show: ["pc1", "sw1", "sw2", "dsw1"],
      highlight: ["sw1", "sw2", "dsw1"],
      facts: [{ label: "Stage", value: "redundant links" }, { label: "Effect", value: "a physical loop" }],
      detail: [
        { p: "Imagine for now that Spanning Tree is switched off, to see why it exists. On real Cisco switches it is on by default, and turning it off is almost never a good idea." },
      ],
    },
    {
      title: "Round",
      caption: "PC1 sends one broadcast, an ARP request. SW1 floods it to SW2 and DSW1. SW2 floods its copy to DSW1, and DSW1 floods its copy to SW2. Each passes it on again, back to SW1, which floods it again. The copies never stop.",
      show: ["pc1", "sw1", "sw2", "dsw1"],
      highlight: ["sw2", "dsw1"],
      flow: { from: "sw2", to: "dsw1", label: "the same broadcast, again", tone: "request" },
      facts: [{ label: "Stage", value: "the loop" }, { label: "Effect", value: "frames circle for ever" }],
      detail: [
        { p: "IP packets have a time to live that runs out after a number of routers, but Ethernet frames have nothing like it. A switch has no way to tell that it has seen a frame before, so a looping frame lives until something breaks the loop." },
      ],
    },
    {
      title: "Storm",
      caption: "Every new broadcast joins the circling ones. Within seconds the links are full of copies, the switches' processors are overwhelmed, and every PC is flooded with broadcasts it must examine. This is a broadcast storm, and the whole network stops working.",
      show: ["pc1", "sw1", "sw2", "dsw1"],
      highlight: ["sw1", "sw2", "dsw1"],
      facts: [{ label: "Stage", value: "broadcast storm" }, { label: "Effect", value: "network down" }],
      detail: [
        { p: "Storms are among the few network faults that take down everything at once. Unplugging one of the looped cables ends the storm immediately, which is often how engineers find the cause." },
      ],
    },
    {
      title: "Flapping",
      caption: "The loop also confuses the MAC address tables. SW2 sees frames from PC1 arrive on Gi0/1, from SW1, and moments later copies arrive on Gi0/2, from DSW1. Its table keeps moving PC1's address between the two ports, which the switch reports as MAC address flapping.",
      show: ["pc1", "sw1", "sw2", "dsw1"],
      highlight: ["sw2"],
      facts: [{ label: "Stage", value: "MAC flapping" }, { label: "Effect", value: "unstable table" }],
      detail: [
        { p: "With the table wrong, frames for PC1 are sent the wrong way. This log message is a strong sign of a layer 2 loop." },
      ],
      result: {
        view: "terminal",
        title: "SW2",
        where: "device:SW2",
        prompt: "SW2#",
        lines: [
          "[[%SW_MATM-4-MACFLAP_NOTIF: Host 0200.5e10.0001 in vlan 10 is flapping between port Gi0/1 and port Gi0/2]]",
        ],
      },
    },
    {
      title: "Twice",
      caption: "Even ordinary unicast frames suffer. A frame for a device the switches do not know yet is flooded, travels both ways round the loop, and reaches its destination twice or more. Applications receive duplicate data.",
      show: ["pc1", "sw1", "sw2", "dsw1"],
      highlight: ["dsw1"],
      facts: [{ label: "Stage", value: "duplicate frames" }, { label: "Effect", value: "same frame twice" }],
      detail: [
        { p: "Broadcast storms, MAC table instability and duplicate frames are the three problems a layer 2 loop causes. They are a favourite exam list." },
      ],
    },
    {
      title: "STP",
      caption: "Spanning Tree Protocol prevents all of this. The switches exchange messages called BPDUs, agree on the loop-free set of links, and block one port. Here DSW1's port towards SW2 stops forwarding user frames, and the triangle becomes a tree.",
      show: ["pc1", "sw1", "sw2", "dsw1"],
      highlight: ["dsw1"],
      flow: { from: "sw1", to: "dsw1", label: "BPDUs agree on a tree", tone: "response" },
      facts: [{ label: "Stage", value: "STP on" }, { label: "Effect", value: "one port blocked" }],
      detail: [
        { p: "BPDU stands for Bridge Protocol Data Unit; bridge is the old name for a switch. The blocked port still receives BPDUs, so it knows the network is healthy. Lesson 92 shows exactly how the switches decide which port to block." },
      ],
    },
    {
      title: "Failover",
      caption: "If the link between SW1 and DSW1 fails, the BPDUs from that direction stop. The switches recalculate, and DSW1's blocked port starts forwarding. DSW1 is reached through SW2 instead, and the network carries on.",
      show: ["pc1", "sw1", "sw2", "dsw1"],
      highlight: ["sw2", "dsw1"],
      flow: { from: "sw2", to: "dsw1", label: "blocked port now forwards", tone: "request" },
      facts: [{ label: "Stage", value: "link failure" }, { label: "Effect", value: "spare link used" }],
      detail: [
        { p: "The original standard, 802.1D, takes 30 to 50 seconds to reopen a port. Rapid Spanning Tree, 802.1w, in lesson 93, does it in a few seconds or less." },
        { warn: "For the exam: STP, IEEE 802.1D, prevents layer 2 loops on redundant links by blocking ports. Without it, loops cause broadcast storms, MAC address table instability and duplicate frames, because Ethernet frames have no time to live. Switches exchange BPDUs, and a blocked port forwards again if the active path fails." },
      ],
    },
  ],
};
