export default {
  id: "116-wlan-wiring",
  number: 116,
  title: "Wiring APs and controllers: access ports, trunks and LAG",
  track: "Wireless",
  summary: "Connect a wireless network to the switches correctly: a lightweight access point on an access port, the controller on a trunk carrying every WLAN's VLAN, the controller's ports bundled into a LAG with EtherChannel in mode on, and a FlexConnect access point on a trunk at the branch.",
  kind: "walkthrough",
  learn: [
    "Why a lightweight AP in local mode needs only an access port",
    "Why the WLC connects with a trunk",
    "How a WLC LAG is configured on the switch, and why mode on",
    "Why a FlexConnect AP needs a trunk",
    "How to map each WLAN to its VLAN through the wiring",
  ],
  intro: [
    { p: "Lesson 115 explained lightweight access points, controllers and FlexConnect. Each of them connects to a switch port, and each needs a different kind of port. Getting this wrong is one of the commonest reasons a new wireless network does not work." },
    { p: "Think of a post room. A courier who carries sealed bags straight to head office needs one door; the head office sorting room, which receives post for every department, needs a door for each department, or one big door with signs. Here AP1 and AP2 hang off DSW1, the controller sits beside DSW1, and a branch AP connects to the branch switch." },
  ],
  diagram: {
    nodes: [
      { id: "wlc", label: "WLC, LAG to DSW1", kind: "wlc", x: 720, y: 0 },
      { id: "dsw1", label: "DSW1", kind: "l3switch", x: 720, y: 360 },
      { id: "ap1", label: "AP1, local mode", kind: "ap", x: 240, y: 720 },
      { id: "ap2", label: "AP2, local mode", kind: "ap", x: 720, y: 720 },
      { id: "brsw", label: "Branch switch", kind: "switch", x: 1240, y: 360 },
      { id: "brap", label: "Branch AP, FlexConnect", kind: "ap", x: 1240, y: 720 },
    ],
    links: [
      { from: "wlc", to: "dsw1", medium: "trunk" },
      { from: "dsw1", to: "ap1", medium: "copper" },
      { from: "dsw1", to: "ap2", medium: "copper" },
      { from: "brsw", to: "brap", medium: "trunk" },
    ],
  },
  steps: [
    {
      title: "Local AP",
      caption: "A lightweight access point in local mode sends all its users' traffic and its controller messages inside CAPWAP tunnels addressed from its own IP. So it needs just one VLAN: an access port in the AP VLAN, 99, with PortFast and PoE.",
      show: ["wlc", "dsw1", "ap1", "ap2"],
      highlight: ["ap1"],
      flow: { from: "ap1", to: "wlc", label: "everything inside CAPWAP", tone: "request" },
      facts: [{ label: "Device", value: "AP in local mode" }, { label: "Port", value: "access port, AP VLAN" }],
      detail: [
        { code: "configure terminal\ninterface GigabitEthernet1/0/10\ndescription AP1\nswitchport mode access\nswitchport access vlan 99\nspanning-tree portfast\nend", lang: "ios", where: "device:DSW1" },
        { p: "Users on STAFF-WIFI and GUEST-WIFI end up in VLANs 20 and 50, but those VLANs never reach the access point's port: the controller does the mapping. This is the same port as in lesson 89." },
      ],
    },
    {
      title: "WLC trunk",
      caption: "The controller is where tunnelled traffic leaves CAPWAP and enters the wired network. It must reach every VLAN its WLANs use, VLAN 20 for STAFF-WIFI and 50 for GUEST-WIFI, plus its own management VLAN, 99. So the controller connects with an 802.1Q trunk.",
      show: ["wlc", "dsw1"],
      highlight: ["wlc"],
      facts: [{ label: "Device", value: "WLC" }, { label: "Port", value: "trunk, VLANs 20, 50, 99" }],
      detail: [
        { p: "On the controller, each VLAN has an interface with an address: the management interface in VLAN 99, at 192.168.99.20, and one dynamic interface per WLAN VLAN. Each WLAN is then tied to an interface, which decides the VLAN its users join." },
      ],
    },
    {
      title: "LAG",
      caption: "A controller like the 3504 has four gigabit uplink ports, plus one faster multigigabit port. Bundling two of them, here into DSW1's Gi1/0/20 and 21, as a LAG, link aggregation, gives more bandwidth and keeps working if a cable fails. On the switch side this is an EtherChannel, but in mode on, because the controller does not speak LACP or PAgP.",
      show: ["wlc", "dsw1"],
      highlight: ["wlc", "dsw1"],
      facts: [{ label: "Device", value: "WLC uplinks" }, { label: "Port", value: "LAG, EtherChannel mode on" }],
      detail: [
        { code: "configure terminal\ninterface range GigabitEthernet1/0/20 - 21\nchannel-group 3 mode on\nexit\ninterface port-channel 3\nswitchport mode trunk\nswitchport trunk native vlan 999\nswitchport trunk allowed vlan 20,50,99\nend", lang: "ios", where: "device:DSW1" },
        { p: "Lesson 95 explained EtherChannel and its modes; VLAN 999 is the unused native VLAN from lesson 87, and the controller tags VLANs 20, 50 and 99 itself. Mode on bundles without negotiation, so both sides must be configured correctly; with the controller's LAG enabled, all its ports act as one. Newer Catalyst 9800 controllers do support LACP." },
      ],
    },
    {
      title: "FlexConnect",
      caption: "The branch access point uses FlexConnect, switching users' traffic locally. It puts each user's frames straight onto that WLAN's VLAN at the branch, tagged. So its port must be a trunk, carrying the WLAN VLANs, with the access point's own management VLAN as the native, untagged VLAN.",
      show: ["brsw", "brap"],
      highlight: ["brap"],
      flow: { from: "brap", to: "brsw", label: "tagged user VLANs", tone: "request" },
      facts: [{ label: "Device", value: "FlexConnect AP" }, { label: "Port", value: "trunk, native AP VLAN" }],
      detail: [
        { code: "configure terminal\ninterface GigabitEthernet0/5\ndescription BRANCH-AP\nswitchport mode trunk\nswitchport trunk native vlan 99\nswitchport trunk allowed vlan 20,50,99\nspanning-tree portfast trunk\nend", lang: "ios", where: "device:BRSW1" },
        { p: "The access point's CAPWAP traffic to the controller travels untagged in the native VLAN, while users' frames are tagged with their own VLANs. An autonomous access point offering several SSIDs on different VLANs is wired the same way." },
      ],
    },
    {
      title: "Mistakes",
      caption: "Common wiring mistakes: a local-mode access point on a trunk with the wrong native VLAN, so it cannot reach DHCP or the controller; a FlexConnect access point on an access port, so only one WLAN works; a controller trunk missing a WLAN's VLAN; a controller LAG facing an EtherChannel set to LACP.",
      show: ["wlc", "dsw1", "ap1", "ap2", "brsw", "brap"],
      highlight: ["dsw1", "brsw"],
      facts: [{ label: "Device", value: "troubleshooting" }, { label: "Port", value: "check port type and VLANs" }],
      detail: [
        { p: "Each mistake shows up differently: an access point that never joins the controller points at its port or VLAN; one WLAN working and another not points at the trunk's allowed list or the FlexConnect VLAN mapping." },
        { warn: "For the exam: a lightweight access point in local mode connects to an access port, because all its traffic is tunnelled in CAPWAP. A WLC connects to the switch with a trunk carrying its management and WLAN VLANs, often as a LAG, which on AireOS controllers is EtherChannel mode on, with no LACP or PAgP. FlexConnect and autonomous access points that switch traffic locally need trunks." },
      ],
    },
  ],
};
