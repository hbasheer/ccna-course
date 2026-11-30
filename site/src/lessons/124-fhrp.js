export default {
  id: "124-fhrp",
  number: 124,
  title: "First hop redundancy: HSRP, VRRP and GLBP",
  track: "High availability and QoS",
  summary: "Give PCs a default gateway that survives the failure of a switch: DSW1 and DSW2 share one virtual IP address and MAC address with HSRP, the standby takes over when the active fails, and the PCs never notice. Then compare VRRP, the open standard, and GLBP, which shares the load.",
  kind: "walkthrough",
  learn: [
    "Why redundant gateways need a first hop redundancy protocol",
    "How a virtual IP address and virtual MAC address work",
    "How HSRP chooses the active router with priority and preemption",
    "What happens during failover",
    "How VRRP and GLBP differ from HSRP",
  ],
  intro: [
    { p: "Lesson 123 added a second distribution switch. But each PC has exactly one default gateway address, set by DHCP. If that address belongs to DSW1 and DSW1 fails, the PCs keep sending to a gateway that is gone, even though DSW2 is working perfectly." },
    { p: "Think of a shop's phone number. Customers always ring the same number; whichever member of staff is on duty picks it up. If they go home ill, a colleague answers the same number. Here VLAN 10's PCs use 192.168.10.1 as their gateway, and DSW1, 192.168.10.2, and DSW2, 192.168.10.3, share it." },
  ],
  diagram: {
    nodes: [
      { id: "pc1", label: "PC1, gateway 192.168.10.1", kind: "pc", x: 0, y: 400 },
      { id: "sw1", label: "SW1", kind: "switch", x: 400, y: 400 },
      { id: "dsw1", label: "DSW1 .2, active", kind: "l3switch", x: 880, y: 120 },
      { id: "dsw2", label: "DSW2 .3, standby", kind: "l3switch", x: 880, y: 680 },
      { id: "vip", label: "Virtual gateway 192.168.10.1", kind: "router", x: 1360, y: 400 },
    ],
    links: [
      { from: "pc1", to: "sw1", medium: "copper" },
      { from: "sw1", to: "dsw1", medium: "trunk" },
      { from: "sw1", to: "dsw2", medium: "trunk" },
      { from: "dsw1", to: "dsw2", medium: "trunk" },
    ],
  },
  steps: [
    {
      title: "The gap",
      caption: "PC1's default gateway is a single address. If it were DSW1's own address and DSW1 failed, PC1 would keep sending to a dead MAC address. Redundant switches are no use unless the gateway address itself can move.",
      show: ["pc1", "sw1", "dsw1", "dsw2"],
      highlight: ["pc1"],
      facts: [{ label: "Protocol", value: "the problem" }, { label: "Detail", value: "one gateway address" }],
      detail: [
        { p: "Changing the gateway on every PC after a failure is not practical. The answer is a first hop redundancy protocol, FHRP: the first hop being the gateway, the first router a packet meets." },
      ],
    },
    {
      title: "Virtual",
      caption: "DSW1 and DSW2 keep their own addresses, .2 and .3, and together present a third, virtual address, 192.168.10.1, with its own virtual MAC address. PC1 uses the virtual address as its gateway. Whichever switch is active answers for it.",
      show: ["pc1", "sw1", "dsw1", "dsw2", "vip"],
      highlight: ["vip"],
      facts: [{ label: "Protocol", value: "the idea" }, { label: "Detail", value: "virtual IP and MAC" }],
      detail: [
        { p: "When PC1 sends ARP for 192.168.10.1, the active switch replies with the virtual MAC. Because the MAC address is virtual too, it can move to the other switch without PC1 having to learn anything new." },
      ],
    },
    {
      title: "HSRP",
      caption: "HSRP, Hot Standby Router Protocol, is Cisco's FHRP. The switches in a group elect an active router, which forwards traffic, and a standby, which waits. The higher priority wins, 100 by default; on a tie, the higher interface IP address wins.",
      show: ["sw1", "dsw1", "dsw2", "vip"],
      highlight: ["dsw1", "dsw2"],
      facts: [{ label: "Protocol", value: "HSRP" }, { label: "Detail", value: "active and standby" }],
      detail: [
        { code: "configure terminal\ninterface vlan 10\nip address 192.168.10.2 255.255.255.0\nstandby 10 ip 192.168.10.1\nstandby 10 priority 110\nstandby 10 preempt\nend", lang: "ios", where: "device:DSW1" },
        { p: "DSW2 gets the same standby 10 ip line with its own address, 192.168.10.3, and the default priority, 100, so DSW1 becomes active. The 10 is the group number, matched to the VLAN for readability; both switches must use the same group." },
      ],
    },
    {
      title: "Preempt",
      caption: "Without preemption, a router that comes back with a higher priority does not take its role back; the current active keeps it. standby 10 preempt on DSW1 makes it take over again as soon as it recovers. HSRP leaves preemption off unless it is configured.",
      show: ["dsw1", "dsw2"],
      highlight: ["dsw1"],
      facts: [{ label: "Protocol", value: "HSRP" }, { label: "Detail", value: "preempt, off by default" }],
      detail: [
        { p: "Engineers usually make the same switch active for a VLAN's gateway and root bridge for its spanning tree, from lesson 93, so traffic takes the shortest path. Preemption keeps the two aligned after a failure is repaired." },
      ],
    },
    {
      title: "Failover",
      caption: "The active and standby send hellos every 3 seconds. DSW1 fails. When DSW2 has heard nothing for 10 seconds, the hold time, it becomes active and starts answering for 192.168.10.1 and the virtual MAC. PC1 keeps sending to the same address and never notices.",
      show: ["pc1", "sw1", "dsw1", "dsw2", "vip"],
      highlight: ["dsw2"],
      flow: { from: "pc1", to: "dsw2", label: "same gateway, new switch", tone: "request" },
      facts: [{ label: "Protocol", value: "failover" }, { label: "Detail", value: "hello 3 s, hold 10 s" }],
      detail: [
        { p: "DSW2 also sends a gratuitous ARP, an unrequested ARP reply for the virtual address, so SW1 updates its MAC address table and sends frames for the virtual MAC towards DSW2. Timers can be tuned down to sub-second failover." },
      ],
    },
    {
      title: "VRRP",
      caption: "VRRP, Virtual Router Redundancy Protocol, is the open standard version of the same idea, so it works across vendors. Its roles are master and backup. VLAN 20 uses VRRP group 20 with virtual address 192.168.20.1, and DSW2 as master with priority 110.",
      show: ["sw1", "dsw1", "dsw2", "vip"],
      highlight: ["dsw2"],
      facts: [{ label: "Protocol", value: "VRRP" }, { label: "Detail", value: "master and backup" }],
      detail: [
        { code: "configure terminal\ninterface vlan 20\nip address 192.168.20.3 255.255.255.0\nvrrp 20 ip 192.168.20.1\nvrrp 20 priority 110\nend", lang: "ios", where: "device:DSW2" },
        { p: "Unlike HSRP, VRRP preempts by default, and its virtual address may even be one of the routers' real addresses. Making DSW1 active for VLAN 10 and DSW2 master for VLAN 20 shares the work between the two switches." },
      ],
    },
    {
      title: "GLBP",
      caption: "GLBP, Gateway Load Balancing Protocol, is Cisco's FHRP that shares one VLAN's traffic across several routers. One router, the active virtual gateway, answers each PC's ARP with a different virtual MAC, each owned by a different router, so all of them forward at once.",
      show: ["pc1", "sw1", "dsw1", "dsw2", "vip"],
      highlight: ["dsw1", "dsw2"],
      facts: [{ label: "Protocol", value: "GLBP" }, { label: "Detail", value: "load balancing" }],
      detail: [
        { p: "With HSRP and VRRP only one router per group forwards; GLBP makes every router in the group forward for some of the hosts. Up to four routers can share one virtual address." },
        { warn: "For the exam: FHRPs give hosts a virtual gateway IP shared by several routers; HSRP and VRRP use one virtual MAC per group, GLBP several. HSRP is Cisco's, with active and standby roles, default priority 100, preemption off by default, hello 3 s and hold 10 s. VRRP is the open standard, with master and backup, preemption on by default. GLBP is Cisco's and load-balances across routers." },
      ],
    },
  ],
};
