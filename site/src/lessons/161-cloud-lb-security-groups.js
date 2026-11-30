export default {
  id: "161-cloud-lb-security-groups",
  number: 161,
  title: "Cloud load balancing and security groups",
  track: "Cloud networking",
  summary: "Put a managed load balancer in front of two web servers in different availability zones, then protect every server with a security group, the cloud's stateful firewall attached to each network card. Write rules that refer to other groups instead of addresses, compare security groups with stateless network ACLs, and layer the defences.",
  kind: "walkthrough",
  learn: [
    "What a managed cloud load balancer does",
    "Why the web servers can move into private subnets",
    "How security groups work as stateful firewalls on each server",
    "Why rules that refer to other groups are useful",
    "How network ACLs differ from security groups",
  ],
  intro: [
    { p: "The company's website now runs in the cloud, but on one server in one zone. Lesson 126 explained load balancers and lesson 138 stateful firewalls. In the cloud, both come as services you switch on rather than appliances you buy, and the firewall travels with each server." },
    { p: "Think of a theatre. A box office at the entrance sends each visitor to whichever door is free, and checks the doors are open. Then every room inside has its own guard who knows exactly which visitors may enter. Here two web servers, in two zones, sit behind a load balancer, with the database behind them." },
  ],
  diagram: {
    nodes: [
      { id: "users", label: "Visitors", kind: "browser", x: 0, y: 360 },
      { id: "lb", label: "Managed load balancer", kind: "service", x: 440, y: 360 },
      { id: "web1", label: "Web 1, zone A, 10.20.2.11", kind: "server", x: 880, y: 0 },
      { id: "web2", label: "Web 2, zone B, 10.20.12.11", kind: "server", x: 880, y: 720 },
      { id: "db", label: "Database 10.20.2.20", kind: "db", x: 1320, y: 360 },
    ],
    links: [
      { from: "users", to: "lb", medium: "fiber" },
      { from: "lb", to: "web1", medium: "fiber" },
      { from: "lb", to: "web2", medium: "fiber" },
      { from: "web1", to: "db", medium: "fiber" },
      { from: "web2", to: "db", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "Balancer",
      caption: "A managed load balancer is a service the provider runs across several zones. Visitors connect to its public name; it spreads their requests across the healthy web servers, checks each server every few seconds, and stops sending visitors to one that fails, as in lesson 126.",
      show: ["users", "lb", "web1", "web2"],
      highlight: ["lb"],
      flow: { from: "users", to: "lb", label: "HTTPS to the balancer's name", tone: "request" },
      facts: [{ label: "Piece", value: "managed load balancer" }, { label: "Does", value: "spreads load, health checks" }],
      detail: [
        { p: "Providers offer layer 7 balancers that read HTTP and can route by path, and layer 4 balancers for any TCP or UDP traffic. The layer 7 kind usually holds the website's certificate and handles TLS, from lessons 26 and 132, so the servers do not have to." },
      ],
    },
    {
      title: "Private",
      caption: "Because visitors only ever talk to the load balancer, the web servers no longer need public addresses. They move into private subnets, one in each zone, and only the load balancer sits in the public subnets. Now nothing on the internet can reach a web server directly.",
      show: ["lb", "web1", "web2"],
      highlight: ["web1", "web2"],
      facts: [{ label: "Piece", value: "servers in private subnets" }, { label: "Does", value: "only the balancer is public" }],
      detail: [
        { p: "Losing zone A now costs half the capacity, not the website. The private servers still fetch updates through the NAT gateway from lesson 160." },
      ],
    },
    {
      title: "Groups",
      caption: "A security group is a stateful firewall attached to each server's virtual network card. It holds allow rules only; anything not allowed is dropped. Because it is stateful, replies to allowed traffic are let back automatically, exactly like the firewall in lesson 138.",
      show: ["lb", "web1", "web2", "db"],
      highlight: ["web1", "web2", "db"],
      facts: [{ label: "Piece", value: "security group" }, { label: "Does", value: "stateful, allow rules only" }],
      detail: [
        { p: "AWS calls them security groups; Azure calls the equivalent network security groups, which can also deny; Google Cloud uses firewall rules attached by tags. The idea is the same: a firewall on every server, not just at the edge." },
      ],
    },
    {
      title: "Rules",
      caption: "Rules can name another security group instead of addresses. The web servers' group allows HTTPS only from the load balancer's group; the database's group allows its port only from the web servers' group. Add a third web server to the group and it is allowed automatically.",
      show: ["lb", "web1", "web2", "db"],
      highlight: ["db"],
      flow: { from: "web1", to: "db", label: "allowed: from web group", tone: "request" },
      facts: [{ label: "Piece", value: "group references" }, { label: "Does", value: "rules follow the servers" }],
      detail: [
        { code: "group    direction  protocol  port   source\nlb-sg    inbound    TCP       443    0.0.0.0/0\nweb-sg   inbound    TCP       80     lb-sg\ndb-sg    inbound    TCP       5432   web-sg", lang: "text" },
        { p: "Port 5432 is the usual port of the PostgreSQL database. Rules by group survive servers being replaced and addresses changing, which happens constantly in the cloud." },
      ],
    },
    {
      title: "NACLs",
      caption: "Some providers add network ACLs at the subnet level. They are stateless, like the router ACLs in lessons 141 to 143: numbered rules checked in order, with allow and deny, and return traffic must be allowed by its own rule, including the high random ports clients use.",
      show: ["web1", "web2", "db"],
      highlight: ["db"],
      facts: [{ label: "Piece", value: "network ACL" }, { label: "Does", value: "stateless, subnet level" }],
      detail: [
        { p: "Network ACLs suit broad rules, such as blocking an address range from a whole subnet. Most day-to-day control lives in security groups, because they are stateful and easier to get right." },
      ],
    },
    {
      title: "Layers",
      caption: "Together the layers protect the database: it has no public address, sits in a private subnet with no route from the internet, and its security group only accepts the web servers. A mistake in any one layer still leaves the others.",
      show: ["users", "lb", "web1", "web2", "db"],
      highlight: ["db"],
      facts: [{ label: "Piece", value: "defence in depth" }, { label: "Does", value: "several layers" }],
      detail: [
        { p: "A WAF from lesson 139 can sit in front of the load balancer for web attacks, and the zero trust ideas from lesson 147 apply fully in the cloud." },
        { warn: "Key points: a managed cloud load balancer spreads traffic across servers in several zones and checks their health; servers behind it can live in private subnets. Security groups are stateful firewalls on each server's network card with allow rules, which can refer to other groups. Network ACLs are stateless, ordered, subnet-level rules." },
      ],
    },
  ],
};
