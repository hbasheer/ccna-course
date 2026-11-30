export default {
  id: "158-cloud-basics",
  number: 158,
  title: "Cloud networking basics: public, private and hybrid",
  track: "Cloud networking",
  summary: "Follow an office that moves its servers out of the wiring closet and into a cloud provider. Compare on-premises, public, private and hybrid cloud, learn the IaaS, PaaS and SaaS service models and what a region and availability zone are, see what stays in the office, and how the office and the cloud are connected.",
  kind: "walkthrough",
  learn: [
    "How on-premises and public cloud differ",
    "What IaaS, PaaS and SaaS each hand to the provider",
    "What regions and availability zones are",
    "What private, hybrid and multicloud mean",
    "How an office connects to its cloud network",
  ],
  intro: [
    { p: "Lesson 38 introduced the cloud as someone else's data centre. For years the company kept its file server, web server and database in a rack next to SW1. Now the servers are old and the company wants to stop buying hardware. This track follows the move, from the big ideas to the cloud's own networking." },
    { p: "Think of moving from owning a house to renting a flat in a managed building. You stop worrying about the roof and the boiler, you pay monthly, and you can take a bigger flat next year. But you still furnish it, lock the door and decide who gets a key. Here the office network, 192.168.1.0/24, stays where it is." },
  ],
  diagram: {
    nodes: [
      { id: "office", label: "Office LAN 192.168.1.0/24", kind: "switch", x: 0, y: 360 },
      { id: "r1", label: "R1", kind: "router", x: 440, y: 360 },
      { id: "closet", label: "Old servers in the closet", kind: "server", x: 0, y: 0 },
      { id: "internet", label: "Internet", kind: "cloud", x: 880, y: 360 },
      { id: "cloud", label: "Cloud provider region", kind: "cloud", x: 1320, y: 360 },
      { id: "vm", label: "Servers in the cloud", kind: "server", x: 1320, y: 0 },
    ],
    links: [
      { from: "office", to: "r1", medium: "copper" },
      { from: "closet", to: "office", medium: "copper" },
      { from: "r1", to: "internet", medium: "fiber" },
      { from: "internet", to: "cloud", medium: "fiber" },
      { from: "cloud", to: "vm", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "On-premises",
      caption: "On-premises means the company owns and runs everything itself: servers, storage, power, cooling and the network, in its own building. It has full control, but must buy hardware in advance, replace it every few years and fix it at 3 a.m. when it fails.",
      show: ["office", "r1", "closet"],
      highlight: ["closet"],
      facts: [{ label: "Model", value: "on-premises" }, { label: "Who runs it", value: "the company, all of it" }],
      detail: [
        { p: "On-premises is often shortened to on-prem. Capacity has to be bought for the busiest day, so most of the time much of it sits idle." },
      ],
    },
    {
      title: "Public cloud",
      caption: "In a public cloud, a provider such as AWS, Microsoft Azure or Google Cloud runs huge data centres and rents out computing, storage and networking by the hour or second. The company creates servers in minutes from a web console or an API, and pays only for what it uses.",
      show: ["r1", "internet", "cloud", "vm"],
      highlight: ["cloud"],
      facts: [{ label: "Model", value: "public cloud" }, { label: "Who runs it", value: "provider, shared hardware" }],
      detail: [
        { p: "Public does not mean anyone can see your servers: it means the provider's hardware is shared between many customers, each kept separate. Lesson 44 showed the virtualisation that makes this possible." },
      ],
    },
    {
      title: "Services",
      caption: "Cloud services come in layers. With infrastructure as a service, IaaS, you rent virtual machines and networks and manage everything on them. With platform as a service, PaaS, the provider also runs the operating system and you bring the application. With software as a service, SaaS, you just use the finished application, such as web email.",
      show: ["cloud", "vm"],
      highlight: ["vm"],
      facts: [{ label: "Model", value: "IaaS, PaaS, SaaS" }, { label: "Who runs it", value: "more for the provider" }],
      detail: [
        { p: "The further up the layers, the less the company manages and the less it can change. Whatever the model, the customer stays responsible for its data and for who has access to it: the shared responsibility model." },
      ],
    },
    {
      title: "Regions",
      caption: "Providers group their data centres into regions, each a geographical area such as a country or city. A region contains several availability zones: separate buildings with their own power and networking, close enough to be fast together. Spreading servers across zones survives the loss of a whole building.",
      show: ["cloud", "vm"],
      highlight: ["cloud"],
      facts: [{ label: "Model", value: "region and zones" }, { label: "Who runs it", value: "choose where data lives" }],
      detail: [
        { p: "Choosing a region near your users reduces latency, and laws sometimes require data to stay in a particular country. This is the high availability idea from lesson 123, applied to whole buildings." },
      ],
    },
    {
      title: "Private",
      caption: "A private cloud gives one organisation the same self-service and automation, but on hardware dedicated to it, in its own data centre or hosted by a provider. A hybrid cloud combines on-premises or private systems with public cloud, connected so they work together. Using several public providers is multicloud.",
      show: ["office", "closet", "internet", "cloud", "vm"],
      highlight: ["closet", "vm"],
      facts: [{ label: "Model", value: "private, hybrid, multicloud" }, { label: "Who runs it", value: "mixed" }],
      detail: [
        { p: "Most companies end up hybrid: the company here moves its web server and database to the public cloud, keeps a small on-premises server for a machine on the factory floor, and uses SaaS for email." },
      ],
    },
    {
      title: "Connect",
      caption: "The office still needs to reach its servers. The cheapest way is a site-to-site VPN over the internet, from lesson 104, between R1 and the cloud. For more speed and predictability, providers sell dedicated private connections from the office or a data centre straight into the cloud.",
      show: ["office", "r1", "internet", "cloud", "vm"],
      highlight: ["r1", "cloud"],
      flow: { from: "r1", to: "cloud", label: "site-to-site VPN", tone: "request" },
      facts: [{ label: "Model", value: "connectivity" }, { label: "Who runs it", value: "VPN or private link" }],
      detail: [
        { p: "Each provider names its private link differently: AWS Direct Connect, Azure ExpressRoute, Google Cloud Interconnect. SD-WAN, from lesson 82, can use both and pick the best path. Printers, Wi-Fi and the switches themselves stay in the office." },
        { warn: "For the exam: on-premises means the organisation owns and runs everything; public cloud rents shared infrastructure from a provider; private cloud is dedicated to one organisation; hybrid combines them. Service models are IaaS, PaaS and SaaS. Offices connect to the cloud over the internet, a VPN or a dedicated private connection." },
      ],
    },
  ],
};
