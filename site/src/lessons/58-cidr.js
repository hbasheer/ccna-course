export default {
  id: "58-cidr",
  number: 58,
  title: "CIDR and slash notation",
  track: "Subnetting",
  summary: "Write masks the short way, as /24 or /26, convert between slash notation and dotted masks, and line up /24 to /32 side by side with their block sizes and host counts, including the special /30, /31 and /32.",
  kind: "exercise",
  learn: [
    "What CIDR is and why it replaced address classes",
    "How to convert a prefix length like /26 to a dotted mask and back",
    "How many addresses and usable hosts each prefix length gives",
    "Why links use /30 or /31 and single hosts use /32",
    "How to choose the smallest prefix that fits a number of hosts",
  ],
  intro: [
    { p: "Writing 255.255.255.192 every time is slow and easy to get wrong. Since the mask is always a run of 1s followed by 0s, as lesson 57 showed, it is enough to say how many 1s there are. 192.168.1.0 with 255.255.255.0 becomes simply 192.168.1.0/24." },
    { p: "This short form came with CIDR, Classless Inter-Domain Routing, introduced in 1993 to replace the fixed classes from lesson 47. With CIDR, a network can be any size, and the number after the slash says exactly how big." },
  ],
  diagram: {
    nodes: [
      { id: "lan", label: "Office LAN /24", kind: "switch", x: 0, y: 320 },
      { id: "r1", label: "R1", kind: "router", x: 400, y: 320 },
      { id: "r2", label: "R2", kind: "router", x: 800, y: 320 },
      { id: "loop", label: "R1 loopback /32", kind: "service", x: 400, y: 0 },
      { id: "small", label: "Small LAN /28", kind: "switch", x: 1200, y: 320 },
    ],
    links: [
      { from: "lan", to: "r1", medium: "copper" },
      { from: "r1", to: "r2", medium: "fiber" },
      { from: "r2", to: "small", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "The slash",
      caption: "The number after the slash, called the prefix length, is the number of 1s in the mask. /24 means twenty-four 1s: 255.255.255.0. The rest of the 32 bits, here 8, are host bits.",
      show: ["lan", "r1"],
      highlight: ["lan"],
      facts: [{ label: "Prefix", value: "/24" }, { label: "Mask", value: "255.255.255.0" }],
      detail: [
        { p: "Host bits are always 32 minus the prefix length. You have already seen this form in Linux and macOS output, in routing tables, and in the private ranges of lesson 48, such as 10.0.0.0/8." },
      ],
    },
    {
      title: "Convert",
      caption: "To turn /26 into a mask, write 26 ones from the left: three full octets of 255 make 24, and 2 more ones in the fourth octet make 11000000, which is 192. So /26 is 255.255.255.192.",
      show: ["lan", "r1"],
      highlight: ["lan"],
      facts: [{ label: "Prefix", value: "/26" }, { label: "Mask", value: "255.255.255.192" }],
      detail: [
        { p: "To go the other way, add up the 1s: each 255 is 8, and the interesting octet uses the nine values from lesson 57: 128 is 1 one, 192 is 2, 224 is 3, 240 is 4, 248 is 5, 252 is 6, 254 is 7. So 255.255.240.0 is 8 + 8 + 4 = /20." },
      ],
    },
    {
      title: "The table",
      caption: "Here are /24 to /32 side by side. Each step adds one network bit, which halves the size of the network. The block size is how many addresses each network holds.",
      show: ["lan", "r1", "r2", "loop", "small"],
      highlight: [],
      facts: [{ label: "Prefix", value: "/24 to /32" }, { label: "Mask", value: "255.255.255.x" }],
      detail: [
        { code: "prefix  mask              block  usable hosts\n/24     255.255.255.0     256    254\n/25     255.255.255.128   128    126\n/26     255.255.255.192    64     62\n/27     255.255.255.224    32     30\n/28     255.255.255.240    16     14\n/29     255.255.255.248     8      6\n/30     255.255.255.252     4      2\n/31     255.255.255.254     2      2\n/32     255.255.255.255     1      1", lang: "text" },
        { p: "Block size is 2 to the power of the host bits; usable hosts are that minus 2. Lesson 60 turns this table into a fast exam method, so it is worth learning by heart." },
      ],
    },
    {
      title: "/30 links",
      caption: "A link between two routers needs just two addresses. A /30 has four: the network, two usable, and the broadcast. That is why lesson 51 used 198.51.100.0/30 for the link to the provider.",
      show: ["r1", "r2"],
      highlight: ["r1", "r2"],
      facts: [{ label: "Prefix", value: "/30" }, { label: "Mask", value: "255.255.255.252" }],
      detail: [
        { p: "198.51.100.0/30 holds .0 as the network, .1 and .2 for the two routers, and .3 as the broadcast. The next link would use 198.51.100.4/30, then .8/30, and so on, in steps of four." },
      ],
    },
    {
      title: "/31",
      caption: "On a link with exactly two ends, a network address and a broadcast are pointless. A /31 drops them, so both of its two addresses are usable. Modern routers support it, and it saves addresses on large networks.",
      show: ["r1", "r2"],
      highlight: ["r1", "r2"],
      facts: [{ label: "Prefix", value: "/31" }, { label: "Mask", value: "255.255.255.254" }],
      detail: [
        { p: "The /31 is a special case allowed only for point-to-point links. Everywhere else, apart from the single-address /32, the minus 2 rule applies. Many exam questions still expect /30 for router links, so read the question carefully." },
      ],
    },
    {
      title: "/32",
      caption: "A /32 has no host bits: it is exactly one address. It is used for a single device, such as a router's loopback interface, and in the routing table for a router's own addresses, the L routes from lesson 51.",
      show: ["r1", "loop"],
      highlight: ["loop"],
      facts: [{ label: "Prefix", value: "/32" }, { label: "Mask", value: "255.255.255.255" }],
      detail: [
        { p: "A route to a /32 is called a host route, because it leads to one host. Lesson 68 uses host routes as one kind of static route." },
      ],
    },
    {
      title: "Bigger",
      caption: "Prefixes shorter than /24 make bigger networks. /23 joins two /24 blocks into 512 addresses, /22 four into 1,024, /16 makes 65,536 and /8 makes 16.7 million. Their masks have fewer 255s: /23 is 255.255.254.0, /16 is 255.255.0.0 and /8 is 255.0.0.0.",
      show: ["lan", "r1", "r2", "small"],
      highlight: ["lan"],
      facts: [{ label: "Prefix", value: "/22, /16, /8" }, { label: "Mask", value: "255.255.252.0 and up" }],
      detail: [
        { p: "/22 is 255.255.252.0: the third octet has 6 ones, 252, and the fourth is 0. Remember 172.16.0.0/12 from lesson 48: 12 ones means 255.240.0.0, covering 172.16 to 172.31." },
        { code: "/23   255.255.254.0     512\n/22   255.255.252.0    1024\n/20   255.255.240.0    4096\n/16   255.255.0.0     65536\n/12   255.240.0.0     1048576\n/8    255.0.0.0       16777216", lang: "text" },
      ],
    },
    {
      title: "Fit it",
      caption: "To size a network, find the smallest block whose usable hosts cover what you need. 50 devices need more than 30, so a /27 is too small; a /26 gives 62. Always leave a little room to grow.",
      show: ["r2", "small"],
      highlight: ["small"],
      facts: [{ label: "Prefix", value: "/26 for 50 hosts" }, { label: "Mask", value: "255.255.255.192" }],
      detail: [
        { p: "Count every device that needs an address, including printers, access points and the router itself. Lesson 61 uses this to give each part of an office a right-sized network." },
      ],
    },
    {
      title: "Your turn",
      caption: "Answer on paper, then check below: the mask and usable hosts for /27; the prefix for 255.255.255.248; the number of addresses in a /22; and the smallest prefix for a network of 100 hosts.",
      show: ["lan", "r1", "r2", "loop", "small"],
      highlight: [],
      facts: [{ label: "Prefix", value: "four questions" }, { label: "Mask", value: "pen and paper" }],
      detail: [
        { p: "Cover the answers while you work:" },
        { code: "1  /27 = 255.255.255.224, 30 usable hosts\n2  255.255.255.248 = /29\n3  /22 = 2^10 = 1024 addresses\n4  100 hosts: /25 (126 usable)", lang: "text" },
        { warn: "For the exam: host bits are 32 minus the prefix length; addresses are 2 to the power of host bits; usable hosts subtract 2, except /31 on point-to-point links and /32 for a single host. /30 gives 2 usable hosts, the classic router-to-router link." },
      ],
    },
  ],
  checklist: [
    { id: "meaning", text: "Explain what the number after the slash counts." },
    { id: "convert", text: "Convert /27 to a mask and 255.255.255.248 to a prefix length." },
    { id: "table", text: "Write the table from /24 to /30 with block sizes and usable hosts from memory." },
    { id: "special", text: "Say what /30, /31 and /32 are each used for." },
    { id: "fit", text: "Choose the smallest prefix for 100 hosts and for 10 hosts." },
  ],
};
