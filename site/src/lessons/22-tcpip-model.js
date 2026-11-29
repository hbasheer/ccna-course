export default {
  id: "22-tcpip-model",
  number: 22,
  title: "The TCP/IP model and encapsulation",
  track: "Network models",
  summary: "Meet the four-layer model the internet actually runs on, lay it beside OSI, and watch a web request gain a header at each layer on the way down, then lose them again on the way up.",
  kind: "walkthrough",
  learn: [
    "The four layers of the TCP/IP model and what each does",
    "How the TCP/IP layers line up with the seven OSI layers",
    "What encapsulation and de-encapsulation mean",
    "Which header each layer adds, and the name of the result",
    "Why engineers use TCP/IP to build and OSI numbers to talk",
  ],
  intro: [
    { p: "OSI, from lessons 20 and 21, is the model people learn first. The internet itself was built on a simpler model with four layers, named after its two most famous protocols: TCP and IP." },
    { p: "Think of Russian nesting dolls. Your data is the smallest doll. Each layer puts it inside a slightly bigger doll with its own label on the outside. At the other end, the dolls are opened one by one until the smallest is reached." },
  ],
  diagram: {
    nodes: [
      { id: "laptop", label: "Laptop", kind: "laptop", x: 0, y: 0 },
      { id: "switch", label: "Switch", kind: "switch", x: 320, y: 320 },
      { id: "router", label: "Router", kind: "router", x: 640, y: 0 },
      { id: "internet", label: "Internet", kind: "cloud", x: 960, y: 320 },
      { id: "server", label: "Web server", kind: "server", x: 1280, y: 0 },
    ],
    links: [
      { from: "laptop", to: "switch", medium: "copper" },
      { from: "switch", to: "router", medium: "copper" },
      { from: "router", to: "internet", medium: "fiber" },
      { from: "internet", to: "server", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "Four layers",
      caption: "The TCP/IP model has four layers. From the top: application, transport, internet, and network access. It describes how the internet really works, and every computer and phone follows it.",
      show: ["laptop", "switch", "router", "internet", "server"],
      highlight: ["laptop", "server"],
      facts: [{ label: "Layer", value: "4 layers" }, { label: "Adds", value: "one header each" }],
      detail: [
        { p: "It is also called the internet protocol suite, or the DoD model, because the US Department of Defense paid for the early research. The network access layer is sometimes called the link layer." },
        { p: "Some books, including Cisco's own, split network access into two, data link and physical, giving five layers. The ideas are the same; only the counting differs." },
      ],
    },
    {
      title: "Side by side",
      caption: "OSI layers 5, 6 and 7 become the one application layer. Layer 4 is transport in both. Layer 3, network, is called internet. Layers 1 and 2 together are network access.",
      show: ["laptop", "server"],
      highlight: ["laptop", "server"],
      facts: [{ label: "Layer", value: "OSI and TCP/IP" }, { label: "Adds", value: "same jobs" }],
      detail: [
        { p: "Nothing is lost by merging. Programs such as browsers handle sessions, formats and encryption themselves, as lesson 21 showed, so one application layer fits reality. The bottom is merged because Ethernet and Wi-Fi each define their cables and frames together." },
      ],
    },
    {
      title: "Application",
      caption: "It starts at the application layer. The browser writes an HTTP request for the page. At this point it is just data: the smallest doll, with no addresses on it yet.",
      show: ["laptop"],
      highlight: ["laptop"],
      facts: [{ label: "Layer", value: "application" }, { label: "Adds", value: "the data" }],
      detail: [
        { p: "Application layer protocols include HTTP and HTTPS, DNS, SMTP and IMAP for email, SSH, FTP, DHCP and NTP. The rest of this track covers each of them." },
      ],
      http: {
        request: "[ [[HTTP data]] ]",
        note: "Data from the application",
      },
    },
    {
      title: "Transport",
      caption: "The transport layer adds a TCP header with the source port and the destination port, 443, plus numbers for keeping the pieces in order. Data plus TCP header is called a segment.",
      show: ["laptop"],
      highlight: ["laptop"],
      facts: [{ label: "Layer", value: "transport" }, { label: "Adds", value: "ports" }],
      detail: [
        { p: "If the data is large, the transport layer first cuts it into pieces, and each piece gets its own header. Lesson 23 shows how TCP uses the numbers in its header to put pieces back in order and resend lost ones." },
      ],
      http: {
        request: "[ [[TCP 52144 > 443]] | HTTP data ]",
        note: "A segment",
      },
    },
    {
      title: "Internet",
      caption: "The internet layer adds an IP header with the source address and the destination address, 203.0.113.10. Segment plus IP header is called a packet.",
      show: ["laptop"],
      highlight: ["laptop"],
      facts: [{ label: "Layer", value: "internet" }, { label: "Adds", value: "IP addresses" }],
      detail: [
        { p: "The IP header also carries the time to live from lesson 17, and a field saying which transport protocol is inside, so the receiver knows whether to hand it to TCP or UDP." },
      ],
      http: {
        request: "[ [[IP 192.168.1.23 > 203.0.113.10]] | TCP 52144 > 443 | HTTP data ]",
        note: "A packet",
      },
    },
    {
      title: "Net access",
      caption: "The network access layer adds an Ethernet header with MAC addresses at the front, and the FCS check value at the end. Packet plus header and trailer is a frame, sent onto the cable as bits.",
      show: ["laptop", "switch"],
      highlight: ["laptop"],
      flow: { from: "laptop", to: "switch", label: "frame as bits", tone: "request" },
      facts: [{ label: "Layer", value: "network access" }, { label: "Adds", value: "MAC addresses" }],
      detail: [
        { p: "Only this layer adds something at the end as well as the front. The destination MAC address is the router's, because the server is on another network; the laptop found it with ARP, as in lesson 9." },
      ],
      http: {
        request: "[ [[Ethernet 02:00:5e:10:00:0a > 02:00:5e:10:00:01]] | IP | TCP | HTTP data | [[FCS]] ]",
        note: "A frame, the biggest doll",
      },
    },
    {
      title: "Encapsulation",
      caption: "Wrapping data in a header at each layer on the way down is called encapsulation. Each layer treats everything it receives from above as its data, and does not need to look inside it.",
      show: ["laptop", "switch", "router"],
      highlight: ["laptop"],
      facts: [{ label: "Layer", value: "all four" }, { label: "Adds", value: "one header each" }],
      detail: [
        { p: "The names follow the doll: data at the application layer, segment at transport, packet at internet, frame at network access, and bits on the wire. These are the same units as in OSI lessons 20 and 21." },
      ],
    },
    {
      title: "Unwrap",
      caption: "The router removes the frame, reads the IP header, and wraps the same packet in a new frame for the next link. At the server, each layer removes its own header until HTTP data reaches the web server program.",
      show: ["laptop", "switch", "router", "internet", "server"],
      highlight: ["router", "server"],
      flow: { from: "router", to: "server", label: "new frame each hop", tone: "request" },
      facts: [{ label: "Layer", value: "all four" }, { label: "Adds", value: "removed going up" }],
      detail: [
        { p: "Removing headers on the way up is called de-encapsulation. The router opens only two dolls, frame and packet, because its job ends at the internet layer; the server opens all of them. The reply is encapsulated at the server and travels back the same way." },
      ],
    },
    {
      title: "Which one",
      caption: "Engineers build networks with TCP/IP protocols, but talk in OSI layer numbers. A layer 2 problem, a layer 3 switch and a layer 7 firewall all use OSI numbers, even on a TCP/IP network.",
      show: ["laptop", "switch", "router", "internet", "server"],
      highlight: [],
      facts: [{ label: "Layer", value: "OSI and TCP/IP" }, { label: "Adds", value: "same jobs" }],
      detail: [
        { warn: "For the exam: know both models and how they line up. TCP/IP application covers OSI 5 to 7, transport is 4, internet is 3, and network access is 1 and 2. Know the unit at each layer and that encapsulation happens going down, de-encapsulation going up." },
      ],
    },
  ],
};
