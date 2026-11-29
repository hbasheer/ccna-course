export default {
  id: "60-subnetting-fast",
  number: 60,
  title: "Subnetting fast: exam methods and drills",
  track: "Subnetting",
  summary: "Learn the magic number method that finds any network and broadcast address in seconds, memorise the one table it needs, apply it in the fourth and third octets, then time yourself on a drill of ten exam-style questions.",
  kind: "exercise",
  learn: [
    "The one table worth memorising for subnetting",
    "The magic number method for network and broadcast addresses",
    "How to use it when the interesting octet is the third, not the fourth",
    "How to answer host-count and valid-host questions quickly",
    "How to practise against the clock",
  ],
  intro: [
    { p: "Lesson 59 did subnetting slowly, with binary, so every step made sense. In the exam there is no time for that: a subnetting question should take under a minute. The fast method below gives the same answers, using one small table and simple counting." },
    { p: "Think of times tables at school. Once 7 times 8 is known by heart, nobody adds seven eights. Subnetting has a similar small table; once it is memorised, most questions become a single subtraction and a bit of counting." },
  ],
  diagram: {
    nodes: [
      { id: "you", label: "You", kind: "laptop", x: 0, y: 160 },
      { id: "router", label: "Exam question", kind: "service", x: 480, y: 160 },
      { id: "net", label: "Network and broadcast", kind: "service", x: 960, y: 160 },
    ],
    links: [],
  },
  steps: [
    {
      title: "The table",
      caption: "Memorise this: for each number of 1s in the interesting octet, the mask value and the magic number. The magic number is the block size from lesson 59, 256 minus the mask value.",
      show: ["you", "router", "net"],
      highlight: ["you"],
      facts: [{ label: "Method", value: "memorise one table" }, { label: "Example", value: "192 means 64" }],
      detail: [
        { code: "ones in octet   1    2    3    4    5    6    7    8\nmask value    128  192  224  240  248  252  254  255\nmagic number  128   64   32   16    8    4    2    1\n\nfourth octet  /25  /26  /27  /28  /29  /30  /31  /32\nthird octet   /17  /18  /19  /20  /21  /22  /23  /24", lang: "text" },
        { p: "The same eight values repeat in every octet. A /20 and a /28 both have 4 ones in their interesting octet, so both use 240 and the magic number 16; only the octet differs, third for /20 and fourth for /28." },
      ],
    },
    {
      title: "The method",
      caption: "To find the network: take the interesting octet of the address and round it down to a multiple of the magic number. To find the broadcast: the next multiple, minus 1. Octets before it are copied; octets after it are 0 for the network and 255 for the broadcast.",
      show: ["you", "router", "net"],
      highlight: ["router"],
      facts: [{ label: "Method", value: "round down to a multiple" }, { label: "Example", value: "next multiple minus 1" }],
      detail: [
        { p: "That is the whole method. Usable hosts are the network plus 1 up to the broadcast minus 1. With practice, the multiples of 4, 8, 16, 32, 64 and 128 come instantly." },
      ],
    },
    {
      title: "Example 1",
      caption: "172.16.45.200/27. /27 is in the fourth octet with 3 ones, so the magic number is 32. Multiples of 32: 160, 192, 224. 200 rounds down to 192. Network 172.16.45.192, broadcast 172.16.45.223.",
      show: ["you", "router", "net"],
      highlight: ["net"],
      facts: [{ label: "Method", value: "fourth octet, magic 32" }, { label: "Example", value: "172.16.45.192/27" }],
      detail: [
        { code: "172.16.45.200/27   magic 32\n200 -> 192 (multiple of 32)\nnetwork    172.16.45.192\nbroadcast  172.16.45.223   (224 - 1)\nhosts      172.16.45.193 - 172.16.45.222", lang: "text" },
      ],
    },
    {
      title: "Example 2",
      caption: "10.1.77.9/20. /20 is in the third octet with 4 ones, so the magic number is 16. 77 rounds down to 64. Network 10.1.64.0, broadcast 10.1.79.255: the fourth octet is 0 for the network and 255 for the broadcast.",
      show: ["you", "router", "net"],
      highlight: ["net"],
      facts: [{ label: "Method", value: "third octet, magic 16" }, { label: "Example", value: "10.1.64.0/20" }],
      detail: [
        { code: "10.1.77.9/20   mask 255.255.240.0   magic 16\n77 -> 64 (multiple of 16)\nnetwork    10.1.64.0\nbroadcast  10.1.79.255    (80 - 1, then 255)\nhosts      10.1.64.1 - 10.1.79.254", lang: "text" },
        { p: "This is the most common trap: with a prefix between /17 and /23, the fourth octet does not matter for finding the subnet. Ignore the 9 in 10.1.77.9 completely." },
      ],
    },
    {
      title: "Host counts",
      caption: "Host count questions need only the powers of 2. Host bits are 32 minus the prefix; usable hosts are 2 to that power minus 2, for any prefix up to /30. Knowing 2, 4, 8, 16 up to 4,096 by heart answers them at once.",
      show: ["you", "router", "net"],
      highlight: ["you"],
      facts: [{ label: "Method", value: "powers of 2" }, { label: "Example", value: "/23 = 510 hosts" }],
      detail: [
        { code: "2^1 2    2^5 32    2^9 512\n2^2 4    2^6 64    2^10 1024\n2^3 8    2^7 128   2^11 2048\n2^4 16   2^8 256   2^12 4096", lang: "text" },
        { p: "To find the smallest prefix for a number of hosts, find the first power of 2 that, minus 2, is big enough: 500 hosts needs 2^9 = 512, so 9 host bits, which is /23." },
      ],
    },
    {
      title: "Valid host?",
      caption: "Some questions ask whether an address can be given to a device. Find its network and broadcast; if the address is either one, it is not a valid host address. 192.168.10.63/26 is the broadcast of 192.168.10.0/26.",
      show: ["you", "router", "net"],
      highlight: ["net"],
      facts: [{ label: "Method", value: "check the ends" }, { label: "Example", value: "192.168.10.63/26: no" }],
      detail: [
        { p: "Addresses that end in an odd-looking number such as .63, .127 or .191 are often broadcasts; ones that end in .64, .128 or .192 are often networks. Always check with the method rather than guessing." },
      ],
    },
    {
      title: "The drill",
      caption: "Now practise against the clock. Set a timer for ten minutes, cover the answers, and work through the ten questions in the box. Aim for under a minute each. Repeat the drill on other days until it feels easy.",
      show: ["you", "router", "net"],
      highlight: ["you"],
      facts: [{ label: "Method", value: "ten questions" }, { label: "Example", value: "under a minute each" }],
      detail: [
        { code: "1   192.168.5.130/26     network and broadcast?\n2   10.10.10.10/28       network and broadcast?\n3   172.16.200.75/29     network and broadcast?\n4   192.168.1.100/30     usable hosts?\n5   10.0.37.5/22         network and broadcast?\n6   how many hosts in a /27?\n7   smallest prefix for 500 hosts?\n8   is 192.168.10.63/26 a valid host?\n9   172.20.130.1/17      network and broadcast?\n10  203.0.113.200/25     network and broadcast?", lang: "text" },
        { tip: "Write the table from step 1 on your paper before starting, exactly as you would on the whiteboard in the exam room." },
      ],
    },
    {
      title: "Answers",
      caption: "Check your answers. For any you got wrong, redo them with the method and, if needed, in binary as in lesson 59, until you can see where the mistake was.",
      show: ["you", "router", "net"],
      highlight: ["net"],
      facts: [{ label: "Method", value: "check and redo" }, { label: "Example", value: "find the slip" }],
      detail: [
        { code: "1   192.168.5.128    192.168.5.191\n2   10.10.10.0       10.10.10.15\n3   172.16.200.72    172.16.200.79\n4   192.168.1.101 and .102\n5   10.0.36.0        10.0.39.255\n6   30\n7   /23 (510 hosts)\n8   no, it is the broadcast of 192.168.10.0/26\n9   172.20.128.0     172.20.255.255\n10  203.0.113.128    203.0.113.255", lang: "text" },
        { warn: "For the exam: identify the interesting octet first; magic number is 256 minus its mask value; round the address down to a multiple for the network; next multiple minus 1 for the broadcast. With /17 to /23, work in the third octet." },
      ],
    },
  ],
  checklist: [
    { id: "table", text: "Write the table of mask values and magic numbers from memory." },
    { id: "method", text: "Explain the magic number method in two sentences." },
    { id: "third", text: "Find the network and broadcast of 10.1.77.9/20." },
    { id: "drill", text: "Complete the ten-question drill in under ten minutes." },
    { id: "again", text: "Repeat the drill on another day and beat your time." },
  ],
};
