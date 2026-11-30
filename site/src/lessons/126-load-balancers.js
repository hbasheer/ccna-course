export default {
  id: "126-load-balancers",
  number: 126,
  title: "Load balancers: round robin and least connections",
  track: "High availability and QoS",
  summary: "Put a load balancer in front of three web servers. Watch it share requests by round robin, then by least connections, see health checks quietly remove a server that has died and bring it back when it recovers, and learn about sticky sessions, layer 4 versus layer 7, and keeping the load balancer itself redundant.",
  kind: "walkthrough",
  learn: [
    "What a load balancer and a virtual IP address are",
    "How round robin and weighted round robin share requests",
    "Why least connections suits uneven requests",
    "How health checks remove and restore servers",
    "What sticky sessions and layer 7 load balancing add",
  ],
  intro: [
    { p: "One web server is a single point of failure, and it can only answer so many visitors at once. Running several identical servers fixes both, as long as something spreads visitors across them and stops sending them to a server that has failed. That something is a load balancer." },
    { p: "Think of a bank with several cashiers and one queue. A person at the front sends each customer to a free window, and if a cashier goes on a break, nobody is sent there. Here the company website, www.example.com, resolves to the load balancer's address, 203.0.113.50, with three web servers behind it." },
  ],
  diagram: {
    nodes: [
      { id: "users", label: "Visitors", kind: "cloud", x: 0, y: 400 },
      { id: "lb", label: "Load balancer, VIP 203.0.113.50", kind: "service", x: 520, y: 400 },
      { id: "web1", label: "WEB1 10.0.50.11", kind: "server", x: 1120, y: 0 },
      { id: "web2", label: "WEB2 10.0.50.12", kind: "server", x: 1120, y: 400 },
      { id: "web3", label: "WEB3 10.0.50.13", kind: "server", x: 1120, y: 800 },
    ],
    links: [
      { from: "users", to: "lb", medium: "fiber" },
      { from: "lb", to: "web1", medium: "copper" },
      { from: "lb", to: "web2", medium: "copper" },
      { from: "lb", to: "web3", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "VIP",
      caption: "Visitors connect to one address, the load balancer's virtual IP, or VIP, 203.0.113.50. They never see the servers' own addresses. For each new connection, the load balancer picks a server from its pool and forwards the request to it.",
      show: ["users", "lb", "web1", "web2", "web3"],
      highlight: ["lb"],
      flow: { from: "users", to: "lb", label: "to the VIP", tone: "request" },
      facts: [{ label: "Method", value: "the idea" }, { label: "Effect", value: "one address, many servers" }],
      detail: [
        { p: "The servers are called the pool, or the back end. Because visitors only know the VIP, servers can be added, removed or patched one at a time without anyone noticing." },
      ],
    },
    {
      title: "Round robin",
      caption: "Round robin hands out new connections in turn: the first to WEB1, the second to WEB2, the third to WEB3, the fourth to WEB1 again. It is simple and fair when every request takes about the same effort.",
      show: ["users", "lb", "web1", "web2", "web3"],
      highlight: ["web1", "web2", "web3"],
      flow: { from: "lb", to: "web2", label: "next in turn", tone: "request" },
      facts: [{ label: "Method", value: "round robin" }, { label: "Effect", value: "1, 2, 3, 1, 2, 3" }],
      detail: [
        { p: "Weighted round robin gives a bigger server a bigger share: with weights 2, 1 and 1, WEB1 gets two connections for every one the others get. It still ignores how busy each server actually is." },
      ],
    },
    {
      title: "Least conn",
      caption: "Least connections sends each new connection to the server with the fewest connections open right now. If WEB1 is busy with slow downloads, new visitors go to WEB2 and WEB3 until it catches up. It suits services where some requests take far longer than others.",
      show: ["users", "lb", "web1", "web2", "web3"],
      highlight: ["web3"],
      flow: { from: "lb", to: "web3", label: "fewest open connections", tone: "request" },
      facts: [{ label: "Method", value: "least connections" }, { label: "Effect", value: "follows real load" }],
      detail: [
        { p: "Other methods exist, such as least response time or choosing by a hash of the visitor's address, but round robin and least connections are the two everyone meets first." },
      ],
    },
    {
      title: "Health check",
      caption: "Every few seconds the load balancer checks each server, for example by requesting a test page. WEB2 stops answering. After three failed checks, the load balancer marks it down and stops sending it visitors. Only the few visitors caught in those seconds see an error.",
      show: ["lb", "web1", "web2", "web3"],
      highlight: ["web2"],
      flow: { from: "lb", to: "web2", label: "health check fails", tone: "request" },
      facts: [{ label: "Method", value: "health checks" }, { label: "Effect", value: "WEB2 removed" }],
      detail: [
        { p: "A simple check only tests that a port answers; a better one asks for a page and checks the reply, so a server that is running but broken is caught too. When WEB2 passes its checks again, it is put back in the pool automatically." },
      ],
    },
    {
      title: "Sticky",
      caption: "Some applications keep a visitor's session, such as a shopping basket, on one server. Session persistence, or sticky sessions, keeps sending the same visitor to the same server, often by a cookie the load balancer sets.",
      show: ["users", "lb", "web1"],
      highlight: ["web1"],
      facts: [{ label: "Method", value: "persistence" }, { label: "Effect", value: "same visitor, same server" }],
      detail: [
        { p: "Stickiness makes sharing less even, and a visitor's basket is lost if their server fails. Modern applications often store sessions in a shared database instead, so any server can serve anyone." },
      ],
    },
    {
      title: "Layers",
      caption: "A layer 4 load balancer shares out connections without reading their content, seeing only addresses and ports. A layer 7 load balancer reads the request itself, for example sending /images to one pool and /shop to another, and can handle the TLS encryption so the servers do not have to.",
      show: ["users", "lb", "web1", "web2", "web3"],
      highlight: ["lb"],
      facts: [{ label: "Method", value: "layer 4 or 7" }, { label: "Effect", value: "ports or content" }],
      detail: [
        { p: "Decrypting TLS at the load balancer is called TLS termination. Layer 7 load balancers often also act as web application firewalls, which lesson 139 covers." },
      ],
    },
    {
      title: "Redundant",
      caption: "The load balancer must not become the new single point of failure. Load balancers are deployed in pairs, usually active/standby as in lesson 123, sharing the VIP so the standby takes over if the active fails, much like the FHRPs in lesson 124.",
      show: ["users", "lb", "web1", "web2", "web3"],
      highlight: ["lb"],
      facts: [{ label: "Method", value: "high availability" }, { label: "Effect", value: "load balancer pairs" }],
      detail: [
        { p: "Cloud providers offer load balancing as a ready-made service, built redundant from the start; lesson 161 covers it." },
        { warn: "Key points: a load balancer presents a virtual IP and spreads connections across a pool of servers. Round robin takes turns, weighted round robin favours bigger servers, least connections follows the real load. Health checks remove failed servers and restore recovered ones. Sticky sessions keep a visitor on one server; load balancers are deployed in pairs." },
      ],
    },
  ],
};
