export default {
  id: "56-nat64",
  number: 56,
  title: "NAT64: when IPv6-only meets IPv4",
  track: "IP addressing",
  summary: "Follow an IPv6-only phone as it reaches an IPv4-only website: a DNS64 server invents an IPv6 address for the site, and a NAT64 gateway translates every packet between IPv6 and IPv4, much like the PAT from lesson 55.",
  kind: "walkthrough",
  learn: [
    "Why IPv6-only devices cannot reach IPv4-only servers directly",
    "What DNS64 does and the 64:ff9b::/96 prefix",
    "How a NAT64 gateway translates packets between the two versions",
    "When translation is skipped",
    "Where NAT64 is used and what it cannot fix",
  ],
  intro: [
    { p: "Many mobile networks now give phones only an IPv6 address, because they have run out of IPv4 addresses to hand out. But plenty of websites still have only an IPv4 address. IPv4 and IPv6 packets have different headers, so a device speaking only one cannot talk to a device speaking only the other." },
    { p: "Think of two people with no language in common, helped by an interpreter who sits between them and translates every sentence both ways. NAT64 is that interpreter, and DNS64 is the receptionist who points the caller to it." },
  ],
  diagram: {
    nodes: [
      { id: "phone", label: "IPv6-only phone", kind: "phone", x: 0, y: 320 },
      { id: "dns64", label: "DNS64 server", kind: "server", x: 480, y: 0 },
      { id: "nat64", label: "NAT64 gateway", kind: "router", x: 480, y: 320 },
      { id: "v6site", label: "Dual-stack site", kind: "server", x: 480, y: 640 },
      { id: "internet", label: "IPv4 internet", kind: "cloud", x: 880, y: 320 },
      { id: "site", label: "IPv4-only site 203.0.113.10", kind: "server", x: 1280, y: 320 },
    ],
    links: [
      { from: "phone", to: "dns64", medium: "wireless" },
      { from: "phone", to: "nat64", medium: "wireless" },
      { from: "phone", to: "v6site", medium: "wireless" },
      { from: "nat64", to: "internet", medium: "fiber" },
      { from: "internet", to: "site", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "The gap",
      caption: "The phone has only an IPv6 address. The website old.example.net has only an IPv4 address, 203.0.113.10. Neither can read the other's packets, so without help the phone cannot open the site.",
      show: ["phone", "nat64", "internet", "site"],
      highlight: ["phone", "site"],
      facts: [{ label: "Phone sees", value: "IPv6 only" }, { label: "Server sees", value: "IPv4 only" }],
      detail: [
        { p: "Running both versions everywhere, the dual stack from lesson 52, avoids the problem, but it needs an IPv4 address for every device, which is exactly what is running out. IPv6-only networks with translation at the edge need far fewer IPv4 addresses." },
      ],
    },
    {
      title: "Ask DNS64",
      caption: "The phone asks its DNS server for the site's IPv6 address, an AAAA record. The site has none, only an A record. The phone's DNS server is a DNS64 server, which does something unusual about that.",
      show: ["phone", "dns64"],
      highlight: ["dns64"],
      flow: { from: "phone", to: "dns64", label: "AAAA for old.example.net?", tone: "request" },
      facts: [{ label: "Phone sees", value: "asking for AAAA" }, { label: "Server sees", value: "only an A record" }],
      detail: [
        { p: "AAAA and A records came in lesson 32. An ordinary resolver would simply reply that there is no AAAA record, and the phone would give up." },
      ],
    },
    {
      title: "Invented",
      caption: "DNS64 takes the site's IPv4 address and wraps it inside a special IPv6 prefix, 64:ff9b::/96. 203.0.113.10 becomes 64:ff9b::cb00:710a. It hands this invented AAAA record to the phone.",
      show: ["phone", "dns64"],
      highlight: ["dns64"],
      flow: { from: "dns64", to: "phone", label: "64:ff9b::cb00:710a", tone: "response" },
      facts: [{ label: "Phone sees", value: "64:ff9b::cb00:710a" }, { label: "Server sees", value: "203.0.113.10" }],
      detail: [
        { p: "The last 32 bits of the invented address are the IPv4 address in hexadecimal: 203 is cb, 0 is 00, 113 is 71 and 10 is 0a, using the hex from lesson 2. 64:ff9b::/96 is the well-known prefix set aside for this job; networks may also choose their own prefix." },
        { code: "203 . 0 . 113 . 10\n cb   00   71   0a\n64:ff9b::cb00:710a", lang: "text" },
      ],
      http: {
        response: "DNS64 answer\n  old.example.net  AAAA  [[64:ff9b::cb00:710a]]",
        note: "An IPv6 address made from the IPv4 one",
      },
    },
    {
      title: "Send",
      caption: "The phone sends an ordinary IPv6 packet to 64:ff9b::cb00:710a. The network routes everything starting 64:ff9b to the NAT64 gateway, which sits at the edge between the IPv6 network and the IPv4 internet.",
      show: ["phone", "nat64"],
      highlight: ["nat64"],
      flow: { from: "phone", to: "nat64", label: "IPv6 to 64:ff9b::...", tone: "request" },
      facts: [{ label: "Phone sees", value: "a normal IPv6 site" }, { label: "Server sees", value: "nothing yet" }],
      detail: [
        { p: "The phone has no idea anything special is happening. As far as it knows, the site has an IPv6 address and it is simply connecting to it." },
      ],
    },
    {
      title: "Translate",
      caption: "The NAT64 gateway builds a new IPv4 packet. The destination is the IPv4 address taken from the last 32 bits, 203.0.113.10. The source is the gateway's own public IPv4 address, with a port that marks this conversation.",
      show: ["phone", "nat64", "internet", "site"],
      highlight: ["nat64"],
      flow: { from: "nat64", to: "site", label: "IPv4 to 203.0.113.10", tone: "request" },
      facts: [{ label: "Phone sees", value: "IPv6 connection" }, { label: "Server sees", value: "from 198.51.100.64" }],
      detail: [
        { p: "This works like PAT from lesson 55: one public IPv4 address is shared by many phones, and a table of ports keeps their conversations apart. Because it keeps that table, it is called stateful NAT64." },
      ],
      http: {
        request: "IPv6 in\n  source:      2001:db8:5::23\n  destination: 64:ff9b::cb00:710a\nIPv4 out\n  source:      [[198.51.100.64]]:40112\n  destination: [[203.0.113.10]]:443",
        note: "Same conversation, new packet in the other version",
      },
    },
    {
      title: "Reply",
      caption: "The website replies to 198.51.100.64 in IPv4, as it would to any visitor. The gateway looks up the port in its table, builds an IPv6 packet from 64:ff9b::cb00:710a to the phone, and sends it on.",
      show: ["phone", "nat64", "internet", "site"],
      highlight: ["nat64", "phone"],
      flow: { from: "site", to: "phone", label: "IPv4, then IPv6", tone: "response" },
      facts: [{ label: "Phone sees", value: "reply from 64:ff9b::..." }, { label: "Server sees", value: "an IPv4 visitor" }],
      detail: [
        { p: "Each side sees only its own version: the website thinks an IPv4 visitor came by, and the phone thinks it reached an IPv6 site. Only the gateway knows both halves." },
      ],
    },
    {
      title: "Skip it",
      caption: "When a site has a real IPv6 address, DNS64 simply returns its real AAAA record, and the phone connects over IPv6 directly, with no translation at all. NAT64 is only used for IPv4-only sites.",
      show: ["phone", "dns64", "v6site"],
      highlight: ["v6site"],
      flow: { from: "phone", to: "v6site", label: "native IPv6", tone: "request" },
      facts: [{ label: "Phone sees", value: "real IPv6 address" }, { label: "Server sees", value: "IPv6 visitor" }],
      detail: [
        { p: "As more sites add IPv6, less traffic needs translating. Most of today's large sites, such as search engines, video services and social networks, already have IPv6 addresses." },
      ],
    },
    {
      title: "Limits",
      caption: "This method relies on DNS64, so on its own it only helps when an app looks up a name. An app that has an IPv4 address written into it, such as 203.0.113.10, never asks DNS, so NAT64 alone cannot help it.",
      show: ["phone", "dns64", "nat64", "internet", "site"],
      highlight: ["phone"],
      facts: [{ label: "Phone sees", value: "no way to reach it" }, { label: "Server sees", value: "nothing" }],
      detail: [
        { p: "Phones on IPv6-only mobile networks solve this with a small translator of their own that gives apps a fake IPv4 address and turns their packets into IPv6. Together with NAT64 at the provider, this is called 464XLAT. You will rarely have to set it up, but now you know why your phone may have no IPv4 address yet still opens every site." },
        { warn: "NAT64 translates between IPv6 and IPv4 packets; DNS64 creates AAAA records for IPv4-only names, using a prefix such as the well-known 64:ff9b::/96. NAT44, the ordinary NAT and PAT of lesson 55, translates IPv4 to IPv4." },
      ],
    },
  ],
};
