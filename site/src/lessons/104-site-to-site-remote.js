export default {
  id: "104-site-to-site-remote",
  number: 104,
  title: "Site-to-site vs remote access VPNs",
  track: "Tunnels and VPNs",
  summary: "Compare the two main uses of a VPN: joining two offices permanently, router to router, so nobody inside notices, and letting one person connect from a café with software on their laptop. See who builds each tunnel, when it is up, what the user does, and how split tunnelling changes where traffic goes.",
  kind: "walkthrough",
  learn: [
    "What a site-to-site VPN connects and who builds it",
    "What a remote access VPN connects and what the user needs",
    "How a remote user gets an address inside the company network",
    "What full and split tunnelling mean",
    "How the two types compare",
  ],
  intro: [
    { p: "Lesson 103 built the idea of a locked tunnel. Companies use such tunnels in two quite different ways. One joins whole networks together; the other joins a single device to a network. The CCNA expects you to tell them apart." },
    { p: "Think of a private road built between two office buildings, used by everyone in them without a second thought, compared with a security pass that lets one employee into the building from anywhere. Here head office is behind R1, the branch behind BR1, and an employee is working in a café." },
  ],
  diagram: {
    nodes: [
      { id: "srv", label: "Head office server", kind: "server", x: 0, y: 320 },
      { id: "r1", label: "R1, head office", kind: "router", x: 400, y: 320 },
      { id: "internet", label: "Internet", kind: "cloud", x: 800, y: 320 },
      { id: "br1", label: "BR1, branch", kind: "router", x: 1200, y: 0 },
      { id: "bpc", label: "Branch PC", kind: "pc", x: 1520, y: 0 },
      { id: "laptop", label: "Laptop in a café", kind: "laptop", x: 1200, y: 720 },
    ],
    links: [
      { from: "srv", to: "r1", medium: "copper" },
      { from: "r1", to: "internet", medium: "fiber" },
      { from: "internet", to: "br1", medium: "fiber" },
      { from: "br1", to: "bpc", medium: "copper" },
      { from: "internet", to: "laptop", medium: "wireless" },
    ],
  },
  steps: [
    {
      title: "Two needs",
      caption: "The branch needs to reach head office all day, every day, for every user and device. The employee in the café needs to reach head office for an hour, from a network the company does not control. Two needs, two kinds of VPN.",
      show: ["srv", "r1", "internet", "br1", "bpc", "laptop"],
      highlight: ["br1", "laptop"],
      facts: [{ label: "Type", value: "both" }, { label: "Detail", value: "sites or single users" }],
      detail: [
        { p: "Both use the same building blocks from lesson 103: encapsulation plus encryption, integrity and authentication. What differs is where the tunnel ends and who starts it." },
      ],
    },
    {
      title: "Site-to-site",
      caption: "A site-to-site VPN runs between two gateways, here the routers R1 and BR1. It joins the branch network, 172.16.10.0/24, to head office's, 192.168.1.0/24. It is set up once by engineers and stays up permanently.",
      show: ["srv", "r1", "internet", "br1", "bpc"],
      highlight: ["r1", "br1"],
      flow: { from: "br1", to: "r1", label: "permanent tunnel, gateway to gateway", tone: "request" },
      facts: [{ label: "Type", value: "site-to-site" }, { label: "Detail", value: "router to router" }],
      detail: [
        { p: "The gateways are often routers, as here, or firewalls. Site-to-site VPNs usually use IPsec, which lesson 105 explains. They are the cheaper alternative to the leased lines and MPLS links of lesson 80." },
      ],
    },
    {
      title: "Invisible",
      caption: "The branch PC knows nothing about the VPN. It sends packets for 192.168.1.10 to its default gateway, BR1, as usual. BR1 encrypts them into the tunnel; R1 decrypts them and delivers them. No software and no login are needed on any PC.",
      show: ["srv", "r1", "internet", "br1", "bpc"],
      highlight: ["bpc"],
      flow: { from: "bpc", to: "srv", label: "ordinary packets, encrypted by BR1", tone: "request" },
      facts: [{ label: "Type", value: "site-to-site" }, { label: "Detail", value: "no client software" }],
      detail: [
        { p: "Printers, phones and cameras at the branch benefit too, because the protection is in the network, not on the devices." },
      ],
    },
    {
      title: "Remote access",
      caption: "A remote access VPN runs from a single device to the company's VPN gateway. The employee starts VPN client software on the laptop, logs in, ideally with a second factor, and the laptop builds its own tunnel to head office.",
      show: ["srv", "r1", "internet", "laptop"],
      highlight: ["laptop", "r1"],
      flow: { from: "laptop", to: "r1", label: "tunnel from the laptop itself", tone: "request" },
      facts: [{ label: "Type", value: "remote access" }, { label: "Detail", value: "client on the device" }],
      detail: [
        { p: "Cisco's client is called Cisco Secure Client, formerly AnyConnect. The gateway is often a firewall rather than a router. The tunnel exists only while the user is connected." },
      ],
    },
    {
      title: "Inside address",
      caption: "Once connected, the gateway gives the laptop a second address from a VPN pool inside the company range, here 10.99.0.25. Head office servers see traffic from that address, as if the laptop were plugged in at the office.",
      show: ["srv", "r1", "laptop"],
      highlight: ["laptop"],
      facts: [{ label: "Type", value: "remote access" }, { label: "Detail", value: "address from a VPN pool" }],
      detail: [
        { p: "The laptop keeps its café address for the outer packets and uses the VPN address for the inner ones, the same two layers of addressing as in lesson 103." },
      ],
    },
    {
      title: "Split or full",
      caption: "With a full tunnel, all the laptop's traffic, even to public websites, goes through head office, where it can be filtered. With split tunnelling, only traffic for company networks uses the tunnel, and everything else goes straight to the internet from the café.",
      show: ["srv", "r1", "internet", "laptop"],
      highlight: ["internet"],
      facts: [{ label: "Type", value: "remote access" }, { label: "Detail", value: "full or split tunnel" }],
      detail: [
        { p: "Full tunnelling is safer and easier to monitor, but slower and heavier on head office's internet link. Split tunnelling is faster for users, but the laptop's internet traffic no longer passes through the security checks at head office." },
      ],
    },
    {
      title: "Compare",
      caption: "Site-to-site: gateway to gateway, joins networks, always on, nothing for users to do. Remote access: device to gateway, joins one user, on demand, and usually needs client software and a login. Many companies run both.",
      show: ["srv", "r1", "internet", "br1", "bpc", "laptop"],
      highlight: ["r1"],
      facts: [{ label: "Type", value: "comparison" }, { label: "Detail", value: "networks vs people" }],
      detail: [
        { p: "Some remote access VPNs need no installed client at all and work in a web browser, which lesson 106 explains when it compares IPsec and TLS VPNs." },
        { warn: "For the exam: a site-to-site VPN connects networks through VPN gateways and is transparent to hosts; a remote access VPN connects an individual device, usually running VPN client software, to a VPN gateway. Both can use IPsec; remote access often uses TLS." },
      ],
    },
  ],
};
