export default {
  id: "94-stp-guards",
  number: 94,
  title: "PortFast, BPDU guard, root guard, loop guard and BPDU filter",
  track: "Switching",
  summary: "Make PC ports come up instantly with PortFast, then protect the tree from the wrong thing plugged into the wrong port: BPDU guard shuts a port when a switch appears on it, root guard stops a stranger becoming root, loop guard catches one-way links, and BPDU filter switches spanning tree off where you must.",
  kind: "walkthrough",
  learn: [
    "What PortFast does and where it belongs",
    "How BPDU guard protects PortFast ports, and how to recover an err-disabled port",
    "Where root guard goes and what root-inconsistent means",
    "What loop guard protects against",
    "What BPDU filter does, and why it is risky",
  ],
  intro: [
    { p: "Spanning Tree trusts every BPDU it hears. That is a weakness: a small switch brought from home, a misconfigured device, or a faulty cable can disturb the tree or create a loop. Cisco switches have a set of features that each protect against one such mistake." },
    { p: "Think of a building's safety features: a fast-opening door for staff, an alarm on the fire exit, a lock on the manager's office. Each covers one risk at one place. Here PCs connect to SW1's access ports, SW1 and SW2 uplink to DSW1, the root, and SW2's Gi0/1 is the alternate port." },
  ],
  diagram: {
    nodes: [
      { id: "pc1", label: "PC1", kind: "pc", x: 0, y: 0 },
      { id: "rogue", label: "Home switch, Fa0/12", kind: "switch", x: 0, y: 560 },
      { id: "sw1", label: "SW1", kind: "switch", x: 480, y: 280 },
      { id: "sw2", label: "SW2", kind: "switch", x: 480, y: 1000 },
      { id: "dsw1", label: "DSW1, root", kind: "l3switch", x: 1200, y: 640 },
    ],
    links: [
      { from: "pc1", to: "sw1", medium: "copper" },
      { from: "rogue", to: "sw1", medium: "copper" },
      { from: "sw1", to: "sw2", medium: "trunk" },
      { from: "sw1", to: "dsw1", medium: "trunk" },
      { from: "sw2", to: "dsw1", medium: "trunk" },
    ],
  },
  steps: [
    {
      title: "PortFast",
      caption: "A PC plugged into a normal port waits while spanning tree checks for loops, up to 30 seconds with classic STP. PortFast makes an access port an edge port that starts forwarding at once, because a single PC cannot create a loop.",
      show: ["pc1", "sw1", "sw2", "dsw1"],
      highlight: ["pc1", "sw1"],
      facts: [{ label: "Feature", value: "PortFast" }, { label: "Where", value: "ports to end devices" }],
      detail: [
        { code: "configure terminal\ninterface range FastEthernet0/1 - 24\nspanning-tree portfast\nend", lang: "ios", where: "device:SW1" },
        { p: "Without it, a PC may give up asking for an address before the port forwards. spanning-tree portfast default turns it on for every access port at once. PortFast on a port facing another switch is dangerous, which is what the next feature guards against." },
      ],
    },
    {
      title: "The risk",
      caption: "Someone plugs a small switch from home into Fa0/12 and also cables it back to another wall socket. Because Fa0/12 has PortFast, it forwards immediately, before spanning tree has a chance to notice, and a loop forms.",
      show: ["pc1", "rogue", "sw1", "sw2", "dsw1"],
      highlight: ["rogue"],
      flow: { from: "rogue", to: "sw1", label: "BPDUs on a PortFast port", tone: "request" },
      facts: [{ label: "Feature", value: "the danger" }, { label: "Where", value: "Fa0/12" }],
      detail: [
        { p: "A port with PortFast should never receive BPDUs, because only switches, or devices acting as switches, send them. Hearing one means a switch has appeared where a PC should be." },
      ],
    },
    {
      title: "BPDU guard",
      caption: "BPDU guard shuts the port down the moment a BPDU arrives on it. The port goes into the err-disabled state, the loop never forms, and the switch logs what happened.",
      show: ["rogue", "sw1"],
      highlight: ["sw1"],
      facts: [{ label: "Feature", value: "BPDU guard" }, { label: "Where", value: "all PortFast ports" }],
      detail: [
        { code: "configure terminal\ninterface range FastEthernet0/1 - 24\nspanning-tree bpduguard enable\nend", lang: "ios", where: "device:SW1" },
        { p: "spanning-tree portfast bpduguard default enables it on every PortFast port. PortFast and BPDU guard are used together on every access port." },
      ],
      result: {
        view: "terminal",
        title: "SW1",
        where: "device:SW1",
        prompt: "SW1#",
        lines: [
          "[[%SPANTREE-2-BLOCK_BPDUGUARD: Received BPDU on port Fa0/12 with BPDU Guard enabled. Disabling port.]]",
          "%PM-4-ERR_DISABLE: bpduguard error detected on Fa0/12, putting Fa0/12 in err-disable state",
        ],
      },
    },
    {
      title: "Recover",
      caption: "By default, an err-disabled port stays down until someone acts. After removing the home switch, shutdown then no shutdown on the port brings it back. Alternatively, errdisable recovery can retry it automatically after a set time.",
      show: ["sw1"],
      highlight: ["sw1"],
      facts: [{ label: "Feature", value: "err-disabled" }, { label: "Where", value: "shutdown, no shutdown" }],
      detail: [
        { code: "configure terminal\ninterface FastEthernet0/12\nshutdown\nno shutdown\nexit\nerrdisable recovery cause bpduguard\nerrdisable recovery interval 300\nend", lang: "ios", where: "device:SW1" },
        { p: "show interfaces status lists the port as err-disabled, and show errdisable recovery lists the timers. Automatic recovery is convenient, but if the cause is still there the port simply shuts again." },
      ],
    },
    {
      title: "Root guard",
      caption: "Root guard goes on ports where the root should never appear, such as DSW1's downlinks to the access switches. If a superior BPDU, one claiming a better root, arrives on such a port, it is put in a root-inconsistent state and blocked, and DSW1 stays root.",
      show: ["sw1", "sw2", "dsw1"],
      highlight: ["dsw1"],
      facts: [{ label: "Feature", value: "root guard" }, { label: "Where", value: "distribution downlinks" }],
      detail: [
        { code: "configure terminal\ninterface range GigabitEthernet1/0/1 - 2\nspanning-tree guard root\nend", lang: "ios", where: "device:DSW1" },
        { p: "Without it, a new switch with priority 0 plugged in anywhere below would take over as root and pull the whole tree towards itself. Unlike BPDU guard, root guard unblocks the port by itself once the superior BPDUs stop." },
      ],
      result: {
        view: "terminal",
        title: "DSW1",
        where: "device:DSW1",
        prompt: "DSW1#",
        lines: [
          "[[%SPANTREE-2-ROOTGUARD_BLOCK: Root guard blocking port GigabitEthernet1/0/1 on VLAN0010.]]",
        ],
      },
    },
    {
      title: "Loop guard",
      caption: "SW2's alternate port Gi0/1 stays blocked because it keeps hearing BPDUs from SW1. If a fault lets traffic flow only one way, the BPDUs stop, and after the timers run out the port would start forwarding into a loop. Loop guard keeps it blocked instead, in a loop-inconsistent state, while the link stays up.",
      show: ["sw1", "sw2", "dsw1"],
      highlight: ["sw2"],
      facts: [{ label: "Feature", value: "loop guard" }, { label: "Where", value: "root and alternate ports" }],
      detail: [
        { code: "configure terminal\ninterface GigabitEthernet0/1\nspanning-tree guard loop\nend", lang: "ios", where: "device:SW2" },
        { p: "A one-way link usually comes from a damaged fibre strand. When BPDUs return, loop guard releases the port by itself. spanning-tree loopguard default enables it on all ports between switches." },
      ],
    },
    {
      title: "BPDU filter",
      caption: "BPDU filter stops a port sending BPDUs. Configured directly on an interface, it also ignores incoming BPDUs, which turns spanning tree off on that port entirely, so a loop through it would go unnoticed. It is used only in special cases, such as a link to another company's network.",
      show: ["sw1", "dsw1"],
      highlight: ["sw1"],
      facts: [{ label: "Feature", value: "BPDU filter" }, { label: "Where", value: "rarely, with care" }],
      detail: [
        { p: "The global form, spanning-tree portfast bpdufilter default, is gentler: PortFast ports stop sending BPDUs, but if one arrives, the port drops PortFast and runs normal spanning tree. Never combine BPDU filter with BPDU guard on the same port; the filter stops the guard from ever seeing a BPDU." },
        { p: "In short: PortFast goes on ports to end devices, so they forward at once. BPDU guard goes on PortFast ports and err-disables a port where a switch appears. Root guard goes on downlinks from the root and blocks a rogue root as root-inconsistent. Loop guard goes on root and alternate ports and blocks a one-way link as loop-inconsistent. BPDU filter is for special cases only, because it stops BPDUs altogether." },
        { warn: "For the exam: PortFast puts an access port straight into forwarding; BPDU guard err-disables a PortFast port that receives a BPDU. Root guard blocks a port that receives a superior BPDU, keeping the root where it belongs. Loop guard stops a blocked port forwarding when BPDUs stop. BPDU filter stops BPDUs and, per interface, disables STP on the port." },
      ],
    },
  ],
};
