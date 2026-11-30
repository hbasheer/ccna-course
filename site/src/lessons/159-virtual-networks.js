export default {
  id: "159-virtual-networks",
  number: 159,
  title: "Virtual networks in the cloud: VPCs, VNets and subnets",
  track: "Cloud networking",
  summary: "Draw the office network again, this time inside a cloud provider. Create a private virtual network with its own address range, split it into a public and a private subnet across availability zones, see which addresses the provider keeps for itself, how servers get their addresses, and why the range must not overlap the office.",
  kind: "walkthrough",
  learn: [
    "What a VPC or VNet is",
    "How to choose its address range and split it into subnets",
    "What public and private subnets are for",
    "Which addresses the provider reserves in each subnet",
    "Why cloud address ranges must not overlap the office",
  ],
  intro: [
    { p: "In the office, a network is switches, cables and VLANs. In the cloud there are no switches to touch: the provider gives you a virtual network made entirely of software. But the ideas are the same ones from the addressing and subnetting tracks: a private address range, subnets, gateways and routes." },
    { p: "Think of renting an empty floor in an office building. The building provides the walls, power and lifts; you decide how to divide your floor into rooms and who may enter each. Here the company creates its virtual network for the web server and database it is moving out of the office." },
  ],
  diagram: {
    nodes: [
      { id: "vpc", label: "Virtual network 10.20.0.0/16", kind: "cloud", x: 640, y: 0 },
      { id: "pub", label: "Public subnet 10.20.1.0/24", kind: "switch", x: 320, y: 360 },
      { id: "priv", label: "Private subnet 10.20.2.0/24", kind: "switch", x: 960, y: 360 },
      { id: "web", label: "Web server 10.20.1.10", kind: "server", x: 320, y: 720 },
      { id: "db", label: "Database 10.20.2.20", kind: "db", x: 960, y: 720 },
    ],
    links: [
      { from: "vpc", to: "pub", medium: "fiber" },
      { from: "vpc", to: "priv", medium: "fiber" },
      { from: "pub", to: "web", medium: "copper" },
      { from: "priv", to: "db", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "VPC",
      caption: "A virtual network is your own private, isolated network inside the provider's cloud. AWS and Google Cloud call it a virtual private cloud, VPC; Azure calls it a virtual network, VNet. You choose its address range, here 10.20.0.0/16, from the private ranges of lesson 48.",
      show: ["vpc", "pub", "priv"],
      highlight: ["vpc"],
      facts: [{ label: "Part", value: "virtual network" }, { label: "Example", value: "10.20.0.0/16" }],
      detail: [
        { p: "Other customers' networks may use exactly the same addresses; the provider keeps them completely separate, much as VRFs in lesson 81 keep several routing tables apart in one router." },
      ],
    },
    {
      title: "Subnets",
      caption: "The range is split into subnets, as in lessons 59 and 61. A public subnet, 10.20.1.0/24, holds servers that must be reachable from the internet, such as the web server. A private subnet, 10.20.2.0/24, holds servers that must not be, such as the database.",
      show: ["vpc", "pub", "priv", "web", "db"],
      highlight: ["pub", "priv"],
      facts: [{ label: "Part", value: "public and private subnets" }, { label: "Example", value: "10.20.1.0/24, 10.20.2.0/24" }],
      detail: [
        { p: "What makes a subnet public is its route to the internet, which lesson 160 adds; the subnet itself is just a range of addresses. Keeping the database in a private subnet means even a mistake in its firewall rules cannot expose it directly to the internet." },
      ],
    },
    {
      title: "Zones",
      caption: "In AWS, each subnet lives in one availability zone, from lesson 158; in Azure and Google Cloud a subnet spans the zones of its region. For high availability on AWS, the company creates a second pair of subnets in another zone, for example 10.20.11.0/24 and 10.20.12.0/24, and runs a copy of each server there.",
      show: ["vpc", "pub", "priv"],
      highlight: ["vpc"],
      facts: [{ label: "Part", value: "subnets per zone" }, { label: "Example", value: "a pair in each zone" }],
      detail: [
        { p: "A /16 holds 256 subnets of /24, so there is plenty of room to add zones, environments for testing, and new applications later. Planning the range generously at the start avoids painful changes." },
      ],
    },
    {
      title: "Reserved",
      caption: "The provider keeps a few addresses in every subnet for itself. AWS and Azure reserve five: the network address, the virtual router at .1, two more at .2 and .3 for the provider's own services, and the last address. So a /24 offers 251 usable addresses, not 254.",
      show: ["pub", "web"],
      highlight: ["pub"],
      facts: [{ label: "Part", value: "reserved addresses" }, { label: "Example", value: ".0 to .3 and the last" }],
      detail: [
        { code: "10.20.1.0     network\n10.20.1.1     virtual router\n10.20.1.2     reserved\n10.20.1.3     reserved\n10.20.1.255   reserved", lang: "text" },
        { p: "Google Cloud reserves four. The exact list varies by provider, but the lesson is the same: the gateway already exists at the first usable address, and you never configure it yourself." },
      ],
    },
    {
      title: "Addresses",
      caption: "When a server is created, it gets a virtual network card and a private address from its subnet, handed out by the provider's built-in DHCP: the web server gets 10.20.1.10 and the database 10.20.2.20. A public address can be added separately to servers that need one.",
      show: ["pub", "priv", "web", "db"],
      highlight: ["web", "db"],
      facts: [{ label: "Part", value: "server addresses" }, { label: "Example", value: "private, plus optional public" }],
      detail: [
        { p: "A public address is often mapped to the private one by the provider, a one-to-one NAT like lesson 97's static NAT; the server itself only knows its private address." },
      ],
    },
    {
      title: "Software",
      caption: "There are no switches, VLANs or spanning tree to manage. The provider's software handles delivery between servers, answers ARP itself, and keeps customers apart using overlays like the VXLAN of lesson 96. Broadcasts and multicasts are generally not passed on.",
      show: ["vpc", "pub", "priv", "web", "db"],
      highlight: ["vpc"],
      facts: [{ label: "Part", value: "software-defined" }, { label: "Example", value: "no switches to manage" }],
      detail: [
        { p: "One rule from the office still matters a great deal: the cloud range must not overlap any network it will connect to. 10.20.0.0/16 does not overlap the office's 192.168.1.0/24, so the VPN in lesson 160 can route between them." },
        { warn: "Key points: a VPC or VNet is a private, isolated virtual network with an address range you choose from the private ranges. Split it into subnets, in AWS each in one availability zone; public subnets have a route to the internet, private ones do not. Providers reserve a few addresses per subnet, including the router at the first usable address. Never overlap ranges you will connect." },
      ],
    },
  ],
};
