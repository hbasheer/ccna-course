export default {
  id: "131-network-attacks",
  number: 131,
  title: "Network attacks: spoofing, man-in-the-middle, DoS and DDoS",
  track: "Network security",
  summary: "Meet the common network attacks: scanning to find targets, spoofing addresses, ARP and DHCP spoofing that put an attacker in the middle of a LAN, a fake access point in a café, and floods that take a server offline, from one machine or from thousands. For each, see what it targets and which defence stops it.",
  kind: "walkthrough",
  learn: [
    "What reconnaissance and spoofing are",
    "How ARP spoofing and DHCP spoofing create a man-in-the-middle",
    "How an evil twin access point works",
    "What denial of service and distributed denial of service attacks are",
    "Which later lessons provide the defences",
  ],
  intro: [
    { p: "Lesson 129 named threats and exploits. This lesson looks at specific attacks against networks. Most abuse the trust built into protocols you already know: ARP does not check who sent a reply, DHCP clients take an offer from whichever server answers, and servers have only so many resources for requests." },
    { p: "Think of a postal system. A thief could put false return addresses on letters, intercept post by pretending to be the sorting office, or bury a house in so many letters that real ones never get read. Here an attacker has a laptop on the office LAN, next to PC1, whose gateway is R1." },
  ],
  diagram: {
    nodes: [
      { id: "pc1", label: "PC1 192.168.1.23", kind: "pc", x: 0, y: 0 },
      { id: "attacker", label: "Attacker on the LAN", kind: "attacker", x: 0, y: 720 },
      { id: "sw1", label: "SW1", kind: "switch", x: 440, y: 360 },
      { id: "r1", label: "R1 192.168.1.1", kind: "router", x: 880, y: 360 },
      { id: "web", label: "Company website", kind: "server", x: 1400, y: 0 },
      { id: "bots", label: "Botnet", kind: "cloud", x: 1400, y: 720 },
    ],
    links: [
      { from: "pc1", to: "sw1", medium: "copper" },
      { from: "attacker", to: "sw1", medium: "copper" },
      { from: "sw1", to: "r1", medium: "copper" },
      { from: "r1", to: "web", medium: "fiber" },
      { from: "bots", to: "web", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "Recon",
      caption: "Attacks usually start with reconnaissance: finding out what is there. The attacker pings every address on the subnet to see which answer, then scans the live ones for open ports to learn what services they run.",
      show: ["pc1", "attacker", "sw1", "r1"],
      highlight: ["attacker"],
      flow: { from: "attacker", to: "pc1", label: "ping sweep, port scan", tone: "request" },
      facts: [{ label: "Attack", value: "reconnaissance" }, { label: "Defence", value: "fewer open services" }],
      detail: [
        { p: "Recon also uses public sources: DNS records, company websites and staff social media. Every unnecessary open port or service is information given away and a possible way in." },
      ],
    },
    {
      title: "Spoofing",
      caption: "Spoofing means forging an address to pretend to be someone else. IP spoofing puts a false source address on packets; MAC spoofing changes a device's MAC address. Both exploit the fact that networks mostly believe the source address they are given.",
      show: ["attacker", "sw1", "r1"],
      highlight: ["attacker"],
      facts: [{ label: "Attack", value: "spoofing" }, { label: "Defence", value: "filter impossible sources" }],
      detail: [
        { p: "Spoofed source addresses hide who is attacking and are central to the flood attacks later in this lesson. Routers can drop packets arriving with source addresses that cannot really come from that direction, and port security in lesson 144 limits MAC addresses per port." },
      ],
    },
    {
      title: "ARP spoof",
      caption: "The attacker sends PC1 fake ARP replies saying the gateway, 192.168.1.1, is at the attacker's MAC address. PC1 believes it and sends everything meant for the gateway to the attacker, who reads it and passes it on to R1. Neither side notices: the attacker is a man in the middle.",
      show: ["pc1", "attacker", "sw1", "r1"],
      highlight: ["attacker"],
      flow: { from: "attacker", to: "pc1", label: "192.168.1.1 is at my MAC", tone: "response" },
      facts: [{ label: "Attack", value: "ARP spoofing" }, { label: "Defence", value: "dynamic ARP inspection" }],
      detail: [
        { p: "ARP, from lesson 49, has no way to check who sent a reply, and devices accept replies they never asked for. Dynamic ARP inspection, in lesson 145, makes the switch drop ARP messages that do not match known address bindings." },
      ],
    },
    {
      title: "DHCP spoof",
      caption: "The attacker runs a rogue DHCP server on the LAN. When a new PC asks for an address, the fake server answers first, naming the attacker as the default gateway and DNS server. Every packet, and every name lookup, then passes through the attacker.",
      show: ["pc1", "attacker", "sw1"],
      highlight: ["attacker"],
      flow: { from: "attacker", to: "pc1", label: "Offer: gateway is me", tone: "response" },
      facts: [{ label: "Attack", value: "DHCP spoofing" }, { label: "Defence", value: "DHCP snooping" }],
      detail: [
        { p: "A related attack, DHCP starvation, requests every address in the real server's pool with fake MAC addresses, so legitimate clients get none and turn to the rogue server. DHCP snooping, in lesson 145, only allows DHCP offers from trusted ports." },
      ],
    },
    {
      title: "Evil twin",
      caption: "In a café, the attacker sets up an access point with the same name as the café's Wi-Fi. Phones that connect to the stronger signal send their traffic through the attacker, who can read anything not encrypted and show fake login pages.",
      show: ["attacker", "pc1"],
      highlight: ["attacker"],
      facts: [{ label: "Attack", value: "evil twin" }, { label: "Defence", value: "HTTPS, VPN" }],
      detail: [
        { p: "This man-in-the-middle needs no access to any company network. HTTPS from lesson 26 and a VPN from lesson 104 keep the content safe even on a hostile network; users should also be wary of open networks that ask for passwords." },
      ],
    },
    {
      title: "DoS",
      caption: "A denial of service attack, DoS, aims at availability: make a service unusable for real users. A classic is the SYN flood: thousands of TCP SYN packets with spoofed sources, each making the server reserve resources for a connection that is never completed, until it can accept no more.",
      show: ["r1", "web"],
      highlight: ["web"],
      facts: [{ label: "Attack", value: "DoS, SYN flood" }, { label: "Defence", value: "limits, firewalls" }],
      detail: [
        { p: "The SYN flood abuses the TCP handshake from lesson 23: the server answers SYN, ACK and waits for an ACK that never comes. Firewalls and servers can defend with SYN cookies and limits on half-open connections." },
      ],
    },
    {
      title: "DDoS",
      caption: "A distributed denial of service, DDoS, uses thousands of devices at once, a botnet of hacked computers, cameras and routers, all flooding the target. Blocking any one source barely helps, and the combined traffic can fill even very large internet links.",
      show: ["r1", "web", "bots"],
      highlight: ["bots"],
      flow: { from: "bots", to: "web", label: "flood from thousands of devices", tone: "request" },
      facts: [{ label: "Attack", value: "DDoS" }, { label: "Defence", value: "provider scrubbing" }],
      detail: [
        { p: "Reflection and amplification attacks send small requests with the victim's address spoofed to public servers, such as DNS, which then send large replies to the victim. Defending usually needs help upstream: providers and DDoS protection services filter the flood before it reaches the site." },
        { warn: "For the exam: spoofing forges a source address; ARP spoofing and DHCP spoofing create man-in-the-middle attacks on a LAN, stopped by dynamic ARP inspection and DHCP snooping; a DoS attack makes a service unavailable, and a DDoS does it from many sources at once, often a botnet." },
      ],
    },
  ],
};
