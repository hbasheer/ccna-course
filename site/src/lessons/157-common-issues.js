export default {
  id: "157-common-issues",
  number: 157,
  title: "Common network issues: a casebook",
  track: "Troubleshooting",
  summary: "Ten short cases that cover most real network faults: a bad cable, a duplex mismatch, a wrong access VLAN, a trunk problem, a duplicate IP address, a wrong gateway, DNS, an exhausted DHCP pool, an err-disabled port and an MTU problem. For each, learn the clue that gives it away, the layer it lives at and the fix.",
  kind: "walkthrough",
  learn: [
    "How cable and duplex faults show up",
    "How VLAN and trunk mistakes cut devices off",
    "How duplicate addresses and wrong gateways behave",
    "How DNS, DHCP and err-disabled ports give themselves away",
    "Why some websites hang when the MTU is wrong",
  ],
  intro: [
    { p: "After a while, network faults start to look familiar. The same ten or so causes account for most calls, and each leaves a recognisable clue. Knowing them turns a long investigation into a quick check, using the method from lesson 148 and the commands from lessons 149 to 156." },
    { p: "Think of a doctor's book of common illnesses: each entry lists the tell-tale symptom, what causes it and the treatment. Here the patients are the office network: PCs on SW1, the distribution switches, R1 and its links." },
  ],
  diagram: {
    nodes: [
      { id: "pc1", label: "PC1", kind: "pc", x: 0, y: 0 },
      { id: "pc3", label: "PC3", kind: "pc", x: 0, y: 720 },
      { id: "sw1", label: "SW1", kind: "switch", x: 440, y: 360 },
      { id: "dsw1", label: "DSW1", kind: "l3switch", x: 880, y: 360 },
      { id: "r1", label: "R1", kind: "router", x: 1320, y: 360 },
      { id: "dhcp", label: "DHCP and DNS", kind: "server", x: 880, y: 0 },
    ],
    links: [
      { from: "pc1", to: "sw1", medium: "copper" },
      { from: "pc3", to: "sw1", medium: "copper" },
      { from: "sw1", to: "dsw1", medium: "trunk" },
      { from: "dsw1", to: "r1", medium: "copper" },
      { from: "dsw1", to: "dhcp", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "Physical",
      caption: "Case 1, bad cable: the link is slow or drops, and show interfaces shows CRC errors climbing; replace the cable. Case 2, duplex mismatch: one side full duplex, the other half, often after someone fixed the speed on one end only. Late collisions on the half-duplex side give it away; set both ends to auto.",
      show: ["pc1", "sw1"],
      highlight: ["pc1", "sw1"],
      facts: [{ label: "Case", value: "1 and 2: cable, duplex" }, { label: "Clue", value: "CRC, late collisions" }],
      detail: [
        { p: "Lesson 84 covered both in detail. Both live at layers 1 and 2, so the bottom-up method finds them in its first two checks. A cable that only fails when moved is almost always a damaged connector." },
      ],
    },
    {
      title: "VLANs",
      caption: "Case 3, wrong access VLAN: PC3 has a link but gets no address, or an address in the wrong subnet; show interfaces status shows its port in the wrong VLAN. Case 4, trunk problems: a VLAN missing from the allowed list, or a native VLAN mismatch, which CDP reports in the log.",
      show: ["pc3", "sw1", "dsw1"],
      highlight: ["sw1"],
      facts: [{ label: "Case", value: "3 and 4: VLAN, trunk" }, { label: "Clue", value: "wrong subnet, CDP warning" }],
      detail: [
        { p: "Lessons 85 to 87 explained access ports, trunks and the native VLAN. show interfaces trunk lists the VLANs each trunk carries; a VLAN missing there cannot reach the other switch at all. Here SW1 uses native VLAN 999, but DSW1 was left at 1." },
      ],
      result: {
        view: "terminal",
        title: "SW1",
        where: "device:SW1",
        prompt: "SW1#",
        lines: [
          "[[%CDP-4-NATIVE_VLAN_MISMATCH: Native VLAN mismatch discovered on GigabitEthernet0/1 (999), with DSW1 GigabitEthernet1/0/1 (1).]]",
        ],
      },
    },
    {
      title: "Addresses",
      caption: "Case 5, duplicate IP address: two devices were given the same address, often one set by hand inside the DHCP range. Both work on and off, and Windows warns about an address conflict. Case 6, wrong gateway: the device reaches its own subnet but nothing beyond it; check the gateway setting.",
      show: ["pc1", "sw1", "dsw1", "r1"],
      highlight: ["r1"],
      facts: [{ label: "Case", value: "5 and 6: duplicate, gateway" }, { label: "Clue", value: "conflict warning, local only" }],
      detail: [
        { p: "Cisco devices log a duplicate of their own address, naming the MAC address of the culprit, so you can find its port in the MAC address table. Excluding manually set addresses from the DHCP pool, as lesson 98 did, prevents most duplicates." },
      ],
      result: {
        view: "terminal",
        title: "R1",
        where: "device:R1",
        prompt: "R1#",
        lines: [
          "[[%IP-4-DUPADDR: Duplicate address 192.168.1.1 on GigabitEthernet0/0/0, sourced by 0200.5e10.0099]]",
        ],
      },
    },
    {
      title: "Services",
      caption: "Case 7, DNS: websites fail by name but ping by address works; check the DNS server setting and test with nslookup, as in lesson 152. Case 8, exhausted DHCP pool: new devices get 169.254 addresses while existing ones work; show ip dhcp pool shows no free addresses. Enlarge the pool or shorten the lease.",
      show: ["pc1", "dsw1", "dhcp"],
      highlight: ["dhcp"],
      facts: [{ label: "Case", value: "7 and 8: DNS, DHCP" }, { label: "Clue", value: "names fail, 169.254" }],
      detail: [
        { p: "A pool that runs out every morning is a sign of growth, or of a guest network with a lease far longer than visitors stay. Lesson 99 showed show ip dhcp pool and show ip dhcp binding." },
      ],
    },
    {
      title: "Disabled",
      caption: "Case 9, err-disabled port: a device worked yesterday and today has no link, and the port light is off or amber. show interfaces status shows err-disabled. Port security, BPDU guard or DHCP snooping limits shut it, as lessons 94, 144 and 145 showed. Find the cause, then shut and no shut the port.",
      show: ["pc1", "sw1"],
      highlight: ["sw1"],
      facts: [{ label: "Case", value: "9: err-disabled" }, { label: "Clue", value: "no link, err-disabled" }],
      detail: [
        { p: "show interfaces status err-disabled lists such ports with the reason. Re-enabling the port without removing the cause, a small switch under a desk for example, just shuts it again." },
      ],
    },
    {
      title: "MTU",
      caption: "Case 10, MTU: ping and small pages work, but some large pages or file transfers hang, often only over a VPN. Tunnels add headers, as lesson 105 showed, so full-size 1500-byte packets no longer fit and are dropped when the signals that should shrink them are blocked.",
      show: ["dsw1", "r1"],
      highlight: ["r1"],
      facts: [{ label: "Case", value: "10: MTU" }, { label: "Clue", value: "big transfers hang" }],
      detail: [
        { code: "ping -f -l 1472 203.0.113.53\nping -D -s 1472 203.0.113.53\nping -M do -s 1472 203.0.113.53", lang: "text" },
        { p: "These pings, for Windows, macOS and Linux in that order, send a full-size packet that may not be split. If it fails while smaller sizes work, the path MTU is smaller than 1500. Lowering the MTU or adjusting the TCP maximum segment size on the tunnel fixes it." },
      ],
    },
    {
      title: "Pattern",
      caption: "Each case pairs a clue with a layer: errors and lights at layers 1 and 2, wrong subnets and VLANs at layers 2 and 3, names at the application layer. Read the clue, jump to the right layer, confirm with one command, fix, and verify.",
      show: ["pc1", "pc3", "sw1", "dsw1", "r1", "dhcp"],
      highlight: ["sw1", "r1"],
      facts: [{ label: "Case", value: "the pattern" }, { label: "Clue", value: "clue, layer, check, fix" }],
      detail: [
        { p: "Keep your own casebook: every solved problem, with its clue and fix, makes the next one faster, for you and for whoever reads your notes." },
        { warn: "For the exam: recognise common issues by their clues: CRC errors for cabling, late collisions for duplex mismatch, wrong subnet for a wrong access VLAN, CDP native VLAN warnings, conflict warnings for duplicate IP addresses, local-only reachability for a wrong gateway, names failing for DNS, 169.254 for DHCP, err-disabled ports, and hanging large transfers for MTU." },
      ],
    },
  ],
};
