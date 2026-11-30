export default {
  id: "115-wireless-architectures",
  number: 115,
  title: "Cisco wireless architectures and AP modes",
  track: "Wireless",
  summary: "Compare three ways to run many access points: autonomous ones configured one by one, lightweight ones run by a wireless LAN controller through CAPWAP tunnels, and cloud-managed ones run from a web dashboard. Then meet the AP modes: local, FlexConnect, monitor and sniffer, and when each is used.",
  kind: "walkthrough",
  learn: [
    "What autonomous access points are and where they still fit",
    "How lightweight access points and a WLC split the work",
    "What CAPWAP carries and on which ports",
    "How centralized, FlexConnect, embedded and cloud-managed designs differ",
    "What local, FlexConnect, monitor and sniffer modes do",
  ],
  intro: [
    { p: "A home has one access point. An office building may have hundreds, all needing the same SSIDs, the same security, sensible channels and smooth roaming. Configuring each by hand does not scale, so Cisco offers several architectures, and the CCNA expects you to know them." },
    { p: "Think of a chain of shops. Each manager can run their own shop independently, or head office can set the rules centrally while each shop handles its own customers, or everything can be run from an app in the cloud. Here head office has a controller, and a branch office sits across the WAN." },
  ],
  diagram: {
    nodes: [
      { id: "wlc", label: "WLC 192.168.99.20", kind: "wlc", x: 720, y: 0 },
      { id: "dsw1", label: "DSW1", kind: "l3switch", x: 720, y: 320 },
      { id: "ap1", label: "AP1, head office", kind: "ap", x: 240, y: 640 },
      { id: "ap2", label: "AP2, head office", kind: "ap", x: 720, y: 640 },
      { id: "wan", label: "WAN", kind: "cloud", x: 1200, y: 320 },
      { id: "brap", label: "Branch AP", kind: "ap", x: 1440, y: 640 },
      { id: "cloud", label: "Cloud dashboard", kind: "cloud", x: 1440, y: 0 },
    ],
    links: [
      { from: "wlc", to: "dsw1", medium: "trunk" },
      { from: "dsw1", to: "ap1", medium: "copper" },
      { from: "dsw1", to: "ap2", medium: "copper" },
      { from: "dsw1", to: "wan", medium: "fiber" },
      { from: "wan", to: "brap", medium: "fiber" },
      { from: "wan", to: "cloud", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "Autonomous",
      caption: "An autonomous access point is a complete device on its own: each has its own configuration, its own web page or command line, and switches its users' traffic straight onto the wired network. Fine for a few access points, painful for a hundred.",
      show: ["dsw1", "ap1", "ap2"],
      highlight: ["ap1", "ap2"],
      facts: [{ label: "Topic", value: "autonomous APs" }, { label: "Detail", value: "each configured alone" }],
      detail: [
        { p: "Changing a password on a hundred autonomous access points means a hundred changes, and channels and roaming are not coordinated between them. Home routers with built-in Wi-Fi are autonomous access points." },
      ],
    },
    {
      title: "Split-MAC",
      caption: "With a wireless LAN controller, a WLC, access points become lightweight. Each access point handles the time-critical radio work: beacons, acknowledgements and encryption. The controller does the rest: configuration, security, channel and power planning, and roaming.",
      show: ["wlc", "dsw1", "ap1", "ap2"],
      highlight: ["wlc"],
      facts: [{ label: "Topic", value: "controller-based" }, { label: "Detail", value: "split-MAC" }],
      detail: [
        { p: "Dividing the 802.11 work between the access point and the controller is called split-MAC. One controller can run hundreds or thousands of access points, configured once, in one place." },
      ],
    },
    {
      title: "CAPWAP",
      caption: "Each lightweight access point builds CAPWAP tunnels to the controller. The control tunnel, UDP 5246, carries configuration and management, encrypted with DTLS. The data tunnel, UDP 5247, carries users' traffic to the controller, which then puts it onto the right VLAN.",
      show: ["wlc", "dsw1", "ap1", "ap2"],
      highlight: ["ap1", "wlc"],
      flow: { from: "ap1", to: "wlc", label: "CAPWAP, UDP 5246 and 5247", tone: "request" },
      facts: [{ label: "Topic", value: "CAPWAP" }, { label: "Detail", value: "UDP 5246 control, 5247 data" }],
      detail: [
        { p: "A new access point finds its controller automatically: by DHCP option 43, by looking up the DNS name CISCO-CAPWAP-CONTROLLER, or by a broadcast on its own subnet. Then it downloads its settings and software from the controller." },
      ],
    },
    {
      title: "Designs",
      caption: "In a centralized design, the controller sits in the core or data centre and all traffic is tunnelled to it. An embedded controller runs inside a switch, or even on one of the access points, for smaller sites. Cisco's Catalyst 9800 controller can be a box, run on a switch, or run as a virtual machine in a data centre or public cloud.",
      show: ["wlc", "dsw1", "ap1", "ap2", "wan", "brap"],
      highlight: ["wlc", "dsw1"],
      facts: [{ label: "Topic", value: "deployment designs" }, { label: "Detail", value: "centralized, embedded" }],
      detail: [
        { p: "Older Cisco controllers, such as the 3504 used in many CCNA labs, run AireOS; the Catalyst 9800 runs IOS XE. The ideas are the same, and lesson 118 uses the AireOS web interface." },
      ],
    },
    {
      title: "Cloud",
      caption: "Cloud-managed access points, such as Cisco Meraki, have no controller on site. They connect over the internet to a dashboard run by the vendor, which holds their configuration and shows their status. Users' traffic still goes straight onto the local network.",
      show: ["wan", "brap", "cloud"],
      highlight: ["cloud"],
      flow: { from: "brap", to: "cloud", label: "management only", tone: "request" },
      facts: [{ label: "Topic", value: "cloud-managed" }, { label: "Detail", value: "web dashboard" }],
      detail: [
        { p: "Only management traffic goes to the cloud, so if the internet link fails, the access points keep serving users with their last settings. Cloud management suits organisations with many small sites and few network staff." },
      ],
    },
    {
      title: "Local mode",
      caption: "Local mode is the default for a lightweight access point. It serves clients and tunnels their traffic to the controller. Between transmissions, it briefly visits other channels to listen for interference and rogue access points.",
      show: ["wlc", "dsw1", "ap1", "ap2"],
      highlight: ["ap2"],
      facts: [{ label: "Topic", value: "local mode" }, { label: "Detail", value: "serve clients, tunnel data" }],
      detail: [
        { p: "A rogue access point is one plugged into the network without permission, often by an employee wanting better coverage. Detecting them is part of wireless security." },
      ],
    },
    {
      title: "FlexConnect",
      caption: "The branch access point uses FlexConnect mode. It is still managed by the controller over the WAN, but switches users' traffic straight onto the branch LAN instead of tunnelling it back to head office. If the WAN fails, it keeps serving its users.",
      show: ["wlc", "dsw1", "wan", "brap"],
      highlight: ["brap"],
      flow: { from: "wlc", to: "brap", label: "control over the WAN", tone: "response" },
      facts: [{ label: "Topic", value: "FlexConnect" }, { label: "Detail", value: "local switching at branch" }],
      detail: [
        { p: "Without FlexConnect, every branch user's traffic would cross the WAN to head office and back, even to reach a printer in the same room. Lesson 116 shows why a FlexConnect access point usually needs a trunk port." },
      ],
    },
    {
      title: "Monitor",
      caption: "In monitor mode, an access point serves no clients. It listens to every channel full time, detecting rogue access points, attacks and interference, and helping locate devices. In sniffer mode, it captures frames on one channel and sends them to a PC running a tool such as Wireshark.",
      show: ["wlc", "dsw1", "ap1", "ap2"],
      highlight: ["ap1"],
      facts: [{ label: "Topic", value: "monitor and sniffer" }, { label: "Detail", value: "no clients served" }],
      detail: [
        { p: "Other modes include rogue detector, which watches the wired side for rogue devices, SE-Connect for spectrum analysis, and bridge mode for wireless links between buildings." },
        { warn: "For the exam: autonomous access points are configured individually; lightweight access points are managed by a WLC with CAPWAP, control on UDP 5246 and data on UDP 5247, in a split-MAC design; cloud-managed access points use a cloud dashboard. AP modes: local serves clients and tunnels data, FlexConnect switches data locally at branches, monitor and sniffer serve no clients." },
      ],
    },
  ],
};
