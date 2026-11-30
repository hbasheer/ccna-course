export default {
  id: "106-ipsec-vs-ssl-vpn",
  number: 106,
  title: "IPsec vs SSL/TLS VPNs",
  track: "Tunnels and VPNs",
  summary: "Compare the two families of VPN: IPsec, which protects IP packets at the network layer, and TLS VPNs, built on the same TLS that protects websites. See which layer each works at, what the user has to install, why hotel and café networks let one through more easily, and where each is the usual choice.",
  kind: "walkthrough",
  learn: [
    "At which layer IPsec and TLS VPNs work",
    "What a user installs for each, including clientless access in a browser",
    "Why TLS VPNs pass through firewalls more easily",
    "What DTLS adds",
    "When each type is the usual choice",
  ],
  intro: [
    { p: "Lesson 105 showed IPsec. Many remote workers use a different kind of VPN without knowing it: one built on TLS, the protocol behind the padlock in a web browser from lesson 26. It is still often called an SSL VPN, after TLS's older name." },
    { p: "Think of two ways to send a parcel securely: in an armoured van with its own road permit, or disguised as an ordinary delivery that every building lets through. The armoured van is IPsec; the ordinary-looking delivery is a TLS VPN. Here an employee connects from a hotel to head office's VPN gateway." },
  ],
  diagram: {
    nodes: [
      { id: "laptop", label: "Laptop in a hotel", kind: "laptop", x: 0, y: 320 },
      { id: "hotelfw", label: "Hotel firewall", kind: "firewall", x: 400, y: 320 },
      { id: "internet", label: "Internet", kind: "cloud", x: 760, y: 320 },
      { id: "gw", label: "VPN gateway", kind: "firewall", x: 1120, y: 320 },
      { id: "apps", label: "Company apps", kind: "server", x: 1480, y: 320 },
    ],
    links: [
      { from: "laptop", to: "hotelfw", medium: "wireless" },
      { from: "hotelfw", to: "internet", medium: "fiber" },
      { from: "internet", to: "gw", medium: "fiber" },
      { from: "gw", to: "apps", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "Two layers",
      caption: "IPsec works at the network layer, layer 3: it protects whole IP packets, whatever they carry. A TLS VPN works higher up, over a TCP connection, the same way a secure website does. Both give encryption, integrity and authentication; they differ in how.",
      show: ["laptop", "hotelfw", "internet", "gw", "apps"],
      highlight: ["laptop", "gw"],
      facts: [{ label: "Topic", value: "the layers" }, { label: "Point", value: "layer 3 vs over TCP" }],
      detail: [
        { p: "Because IPsec sits at layer 3, applications never notice it. A TLS VPN either carries IP packets inside its TLS session, or, in its simplest form, only gives access to particular web applications." },
      ],
    },
    {
      title: "IPsec client",
      caption: "For remote access over IPsec, the laptop needs VPN client software that speaks IKE and ESP. The tunnel uses UDP port 500, UDP 4500 and ESP, IP protocol 50, which some hotel and café networks block, so the VPN may simply fail to connect.",
      show: ["laptop", "hotelfw", "internet", "gw"],
      highlight: ["hotelfw"],
      flow: { from: "laptop", to: "hotelfw", label: "IKE and ESP, blocked here", tone: "request" },
      facts: [{ label: "Topic", value: "IPsec remote access" }, { label: "Point", value: "client, UDP 500 and 4500" }],
      detail: [
        { p: "When NAT is in the way, IPsec wraps ESP inside UDP 4500, called NAT traversal, which helps. But a network that only allows web browsing will still stop it." },
      ],
    },
    {
      title: "TLS tunnel",
      caption: "A TLS VPN uses TCP port 443, exactly like HTTPS. To the hotel firewall it looks like someone visiting a secure website, which almost every network allows. The laptop's packets travel inside that encrypted session.",
      show: ["laptop", "hotelfw", "internet", "gw"],
      highlight: ["hotelfw"],
      flow: { from: "laptop", to: "gw", label: "TLS on TCP 443, allowed", tone: "request" },
      facts: [{ label: "Topic", value: "TLS VPN" }, { label: "Point", value: "TCP 443, like HTTPS" }],
      detail: [
        { p: "Carrying packets inside TCP can be slow when the network loses packets, because TCP retransmits them. Many TLS VPNs therefore also use DTLS, Datagram TLS, which gives the same protection over UDP, usually on port 443, and fall back to TCP only when UDP is blocked." },
      ],
    },
    {
      title: "Clientless",
      caption: "The simplest TLS VPN needs nothing installed. The user opens a web browser, logs in to the gateway's portal, and reaches selected company web applications through it. This is called clientless access.",
      show: ["laptop", "internet", "gw", "apps"],
      highlight: ["laptop"],
      facts: [{ label: "Topic", value: "clientless" }, { label: "Point", value: "browser only" }],
      detail: [
        { p: "Clientless access suits contractors and borrowed computers, but only for web-based applications. Anything the portal does not offer needs a full client." },
      ],
    },
    {
      title: "Full client",
      caption: "With client software, such as Cisco Secure Client, a TLS VPN gives full network access: the laptop gets an address from the VPN pool, as in lesson 104, and every kind of traffic can use the tunnel, not just web pages.",
      show: ["laptop", "internet", "gw", "apps"],
      highlight: ["gw", "apps"],
      flow: { from: "gw", to: "apps", label: "any traffic, from a VPN address", tone: "request" },
      facts: [{ label: "Topic", value: "full TLS client" }, { label: "Point", value: "full network access" }],
      detail: [
        { p: "Cisco Secure Client can use either TLS or IPsec. The same software can therefore choose whichever the network allows." },
      ],
    },
    {
      title: "Which",
      caption: "Site-to-site VPNs between routers and firewalls almost always use IPsec: both ends are fixed, managed devices. Remote access, from laptops on unknown networks, more often uses TLS because it passes firewalls easily and can work in a browser.",
      show: ["laptop", "hotelfw", "internet", "gw", "apps"],
      highlight: ["gw"],
      facts: [{ label: "Topic", value: "the choice" }, { label: "Point", value: "sites IPsec, people TLS" }],
      detail: [
        { p: "In short: IPsec is layer 3, uses IKE on UDP 500 and 4500 and ESP, needs a client for remote access, and is the standard for site-to-site. A TLS VPN uses TCP 443, or DTLS on UDP 443, works clientless in a browser or with a full client, and is mostly used for remote access." },
        { warn: "Key points: IPsec protects IP packets at layer 3 and is the usual choice for site-to-site VPNs. TLS, or SSL, VPNs run over TCP 443 like HTTPS, so they cross most firewalls, and can be clientless through a browser or use a full client. Both provide confidentiality, integrity and authentication." },
      ],
    },
  ],
};
