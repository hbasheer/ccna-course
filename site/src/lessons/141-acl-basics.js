export default {
  id: "141-acl-basics",
  number: 141,
  title: "ACLs: how matching works",
  track: "Network security",
  summary: "Learn how a router reads an access control list: line by line from the top, stopping at the first match, with an invisible deny at the end. Read wildcard masks, tell standard from extended ACLs, and decide which interface and direction to apply an ACL to, and why standard and extended ACLs go in different places.",
  kind: "walkthrough",
  learn: [
    "What an ACL is and what it is used for",
    "How top-down, first-match processing works",
    "What the implicit deny does",
    "How to read and write wildcard masks",
    "How standard and extended ACLs differ, and where each is applied",
  ],
  intro: [
    { p: "Lesson 138 said router ACLs are packet filters. Lesson 97 already used one, access-list 1, to choose which addresses NAT translates. This lesson explains exactly how a router reads an ACL, before lessons 142 and 143 write real ones." },
    { p: "Think of a doorman with a typed list of rules. He reads from the top and acts on the first rule that fits the person in front of him, then stops reading. If nothing on the list fits, the answer is no. Here R1 joins the office LAN, 192.168.1.0/24, the guest LAN, 192.168.2.0/24, and the internet." },
  ],
  diagram: {
    nodes: [
      { id: "office", label: "Office LAN 192.168.1.0/24", kind: "switch", x: 0, y: 0 },
      { id: "server", label: "Server 192.168.1.10", kind: "server", x: 0, y: 360 },
      { id: "guest", label: "Guest LAN 192.168.2.0/24", kind: "switch", x: 0, y: 720 },
      { id: "r1", label: "R1", kind: "router", x: 640, y: 360 },
      { id: "internet", label: "Internet", kind: "cloud", x: 1280, y: 360 },
    ],
    links: [
      { from: "office", to: "r1", medium: "copper" },
      { from: "server", to: "office", medium: "copper" },
      { from: "guest", to: "r1", medium: "copper" },
      { from: "r1", to: "internet", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "ACLs",
      caption: "An access control list, ACL, is an ordered list of lines, each saying permit or deny for traffic that matches it. Applied to an interface, it filters packets. ACLs are also used to select traffic for other features, as NAT did in lesson 97.",
      show: ["office", "server", "guest", "r1", "internet"],
      highlight: ["r1"],
      facts: [{ label: "Rule", value: "ACL" }, { label: "Meaning", value: "ordered permit and deny lines" }],
      detail: [
        { p: "Each line is called an access control entry, ACE. QoS class-maps from lesson 128 can match traffic with an ACL too. An ACL does nothing until it is applied somewhere." },
      ],
    },
    {
      title: "Top-down",
      caption: "R1 checks a packet against the lines in order, from the top. At the first line that matches, it permits or denies the packet and stops; later lines are never read. So order matters: here guest PC 192.168.2.50 matches line 10 and is permitted, even though line 20 denies its subnet.",
      show: ["guest", "r1"],
      highlight: ["r1"],
      flow: { from: "guest", to: "r1", label: "192.168.2.50 matches line 10", tone: "request" },
      facts: [{ label: "Rule", value: "top-down" }, { label: "Meaning", value: "first match wins" }],
      detail: [
        { code: "10 permit host 192.168.2.50\n20 deny   192.168.2.0 0.0.0.255\n30 permit any", lang: "text" },
        { p: "If lines 10 and 20 were swapped, 192.168.2.50 would be denied by the subnet line first, and the host line would never be reached. Put specific lines above general ones." },
      ],
    },
    {
      title: "Implicit deny",
      caption: "Every ACL ends with an invisible line that denies everything: the implicit deny. A packet that matches no line is dropped. An ACL containing only deny lines therefore blocks all traffic, which is why lists that deny something usually end with permit any.",
      show: ["guest", "r1", "internet"],
      highlight: ["r1"],
      facts: [{ label: "Rule", value: "implicit deny" }, { label: "Meaning", value: "no match, dropped" }],
      detail: [
        { p: "The implicit deny does not appear in the configuration or in show access-lists, so it is easy to forget. Some engineers add an explicit deny any at the end so its match counter shows what is being dropped." },
      ],
    },
    {
      title: "Wildcards",
      caption: "ACLs match addresses with a wildcard mask: a 0 bit means this bit must match, a 1 bit means ignore it. For a whole subnet it is the subnet mask turned inside out: /24 is 0.0.0.255. One address is host, wildcard 0.0.0.0, and every address is any, 255.255.255.255.",
      show: ["office", "server", "r1"],
      highlight: ["server"],
      facts: [{ label: "Rule", value: "wildcard mask" }, { label: "Meaning", value: "0 match, 1 ignore" }],
      detail: [
        { code: "192.168.1.10   0.0.0.0           host 192.168.1.10\n192.168.1.0    0.0.0.255         192.168.1.0/24\n192.168.1.0    0.0.0.15          192.168.1.0/28\n192.168.0.0    0.0.255.255       192.168.0.0/16\n0.0.0.0        255.255.255.255   any", lang: "text" },
        { p: "A quick method: subtract the subnet mask from 255.255.255.255. For /28, 255.255.255.255 minus 255.255.255.240 gives 0.0.0.15, as in the subnetting lessons 57 to 60." },
      ],
    },
    {
      title: "Types",
      caption: "A standard ACL matches only the source address. An extended ACL matches the source and destination addresses, the protocol, and the ports, so it can tell web traffic from Telnet. Either kind can be numbered or named.",
      show: ["office", "guest", "r1", "internet"],
      highlight: ["r1"],
      facts: [{ label: "Rule", value: "standard or extended" }, { label: "Meaning", value: "source only, or much more" }],
      detail: [
        { code: "standard   1 to 99, 1300 to 1999\nextended   100 to 199, 2000 to 2699", lang: "text" },
        { p: "Named ACLs, such as GUEST-IN, are easier to understand and can be edited line by line, as lesson 142 shows." },
      ],
    },
    {
      title: "Direction",
      caption: "An ACL is applied to an interface in one direction. Inbound, it checks packets as they arrive, before R1 routes them. Outbound, it checks packets as they leave, after routing. Each interface can have one ACL per direction for IPv4, and another for IPv6.",
      show: ["guest", "r1", "internet"],
      highlight: ["r1"],
      facts: [{ label: "Rule", value: "in or out" }, { label: "Meaning", value: "one per interface, direction" }],
      detail: [
        { p: "Applying a second IPv4 ACL in the same direction replaces the first. An outbound ACL does not filter packets that R1 itself creates, such as its own pings or routing updates." },
      ],
    },
    {
      title: "Placement",
      caption: "A standard ACL only knows the source, so place it close to the destination; near the source it would block that source from everywhere. An extended ACL can be exact, so place it close to the source and drop unwanted traffic before it crosses the network.",
      show: ["office", "server", "guest", "r1", "internet"],
      highlight: ["guest", "server"],
      facts: [{ label: "Rule", value: "placement" }, { label: "Meaning", value: "standard near destination" }],
      detail: [
        { p: "Lesson 142 places a standard ACL on R1's office interface, near the server it protects. Lesson 143 places an extended ACL on the guest interface, near the guests whose traffic it filters." },
        { warn: "For the exam: ACLs are read top-down and the first match wins; an implicit deny any ends every ACL. Wildcard masks use 0 for must match and 1 for ignore; host is 0.0.0.0, any is 255.255.255.255. Standard ACLs, 1 to 99 and 1300 to 1999, match the source only and go near the destination; extended ACLs, 100 to 199 and 2000 to 2699, match addresses, protocol and ports and go near the source. One ACL per interface, per direction, per protocol." },
      ],
    },
  ],
};
