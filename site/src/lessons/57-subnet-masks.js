export default {
  id: "57-subnet-masks",
  number: 57,
  title: "Subnet masks: which part is the network",
  track: "Subnetting",
  summary: "Use the subnet mask as a stencil over an address to find its network, then work out the network address, the broadcast address, the usable range and the number of hosts, first with a familiar mask and then with one that splits an octet. Finish with three to do on paper.",
  kind: "exercise",
  learn: [
    "What a subnet mask is and why its 1s always come first",
    "Which values a mask octet can have",
    "How to find the network address by laying the mask over the address",
    "How to find the broadcast address and the usable host range",
    "How to count the hosts a network can hold",
  ],
  intro: [
    { p: "Lesson 47 said that every IPv4 address has a network part and a host part, and that the subnet mask decides where the split falls. Lesson 50 showed the mask 255.255.255.0 on your own computer. This lesson shows how the mask actually does its job." },
    { p: "Picture a stencil laid over a page of text: the cut-out holes let some letters through and block the rest. The mask is a stencil laid over the 32 bits of an address. Where it has 1s, the address shows through as the network; where it has 0s, the bits belong to the host." },
  ],
  diagram: {
    nodes: [
      { id: "pc", label: "PC 10.1.1.70", kind: "pc", x: 0, y: 320 },
      { id: "pc2", label: "PC 10.1.1.100", kind: "pc", x: 0, y: 0 },
      { id: "switch", label: "Switch", kind: "switch", x: 400, y: 160 },
      { id: "router", label: "Router 10.1.1.65", kind: "router", x: 800, y: 160 },
    ],
    links: [
      { from: "pc", to: "switch", medium: "copper" },
      { from: "pc2", to: "switch", medium: "copper" },
      { from: "switch", to: "router", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "The mask",
      caption: "A subnet mask is 32 bits, like an address. Its 1s mark the network part and its 0s the host part. The 1s always come first, all together, then the 0s. 255.255.255.0 is twenty-four 1s followed by eight 0s.",
      show: ["pc", "switch", "router"],
      highlight: ["pc"],
      facts: [{ label: "Mask", value: "255.255.255.0" }, { label: "Result", value: "24 network bits" }],
      detail: [
        { p: "Because the 1s are always together, a mask can be described by counting them: 255.255.255.0 has 24, so it is also written /24. Lesson 58 is about that short form." },
        { code: "255.255.255.0 = 11111111.11111111.11111111.00000000\n                 network                    host", lang: "text" },
      ],
    },
    {
      title: "Octet values",
      caption: "Since 1s fill from the left, a mask octet can only take nine values: 0, 128, 192, 224, 240, 248, 252, 254 and 255. Any other number, such as 255.255.255.100, is not a valid mask.",
      show: ["pc", "switch", "router"],
      highlight: ["pc"],
      facts: [{ label: "Mask", value: "nine possible octets" }, { label: "Result", value: "1s from the left" }],
      detail: [
        { p: "Learn these nine by heart; every subnetting question uses them. Each one adds the next place value from lesson 1 to the one before: 128, then 128 + 64 = 192, then 192 + 32 = 224, and so on." },
        { code: "00000000 =   0      11111000 = 248\n10000000 = 128      11111100 = 252\n11000000 = 192      11111110 = 254\n11100000 = 224      11111111 = 255\n11110000 = 240", lang: "text" },
      ],
    },
    {
      title: "Stencil",
      caption: "To find the network an address belongs to, lay the mask over it bit by bit: where the mask has 1, copy the address bit; where it has 0, write 0. This is called ANDing. 192.168.1.23 with 255.255.255.0 gives 192.168.1.0.",
      show: ["pc", "switch"],
      highlight: ["pc"],
      facts: [{ label: "Mask", value: "255.255.255.0" }, { label: "Result", value: "network 192.168.1.0" }],
      detail: [
        { p: "AND is a simple rule: 1 and 1 give 1; anything with a 0 gives 0. In practice, octets where the mask is 255 are copied unchanged, octets where it is 0 become 0, and only an octet with another value needs real work." },
      ],
    },
    {
      title: "Network",
      caption: "The result, with every host bit set to 0, is the network address. It names the whole network, like a street name, and is never given to a device. Here it is 192.168.1.0.",
      show: ["pc", "switch", "router"],
      highlight: ["switch"],
      facts: [{ label: "Mask", value: "255.255.255.0" }, { label: "Result", value: "network 192.168.1.0" }],
      detail: [
        { p: "Routing tables list networks by their network address and mask, like the 192.168.1.0/24 lines in lesson 17. Two devices are on the same network when the stencil gives the same network address for both." },
      ],
    },
    {
      title: "Broadcast",
      caption: "Set every host bit to 1 instead and you get the broadcast address: 192.168.1.255. The usable addresses for devices are everything in between, 192.168.1.1 to 192.168.1.254.",
      show: ["pc", "switch", "router"],
      highlight: ["switch"],
      facts: [{ label: "Mask", value: "255.255.255.0" }, { label: "Result", value: "broadcast 192.168.1.255" }],
      detail: [
        { p: "The number of usable hosts is 2 to the power of the number of host bits, minus 2 for the network and broadcast addresses. With 8 host bits: 2 to the power 8 is 256, minus 2 is 254." },
        { code: "hosts = 2^h - 2\nh = 8   256 - 2 = 254", lang: "text" },
      ],
    },
    {
      title: "Split octet",
      caption: "Now a mask that splits an octet: 10.1.1.70 with 255.255.255.192. The first three octets are copied. In the last, 70 AND 192 gives 64. So the network is 10.1.1.64, with 6 host bits.",
      show: ["pc", "pc2", "switch", "router"],
      highlight: ["pc"],
      facts: [{ label: "Mask", value: "255.255.255.192" }, { label: "Result", value: "network 10.1.1.64" }],
      detail: [
        { p: "Work in binary for the one interesting octet: 70 is 01000110, 192 is 11000000. Copy where the mask has 1 and zero the rest: 01000000, which is 64. Setting the six host bits to 1 instead gives 01111111, which is 127." },
        { code: "address  70   01000110\nmask    192   11000000\nnetwork       01000000  = 64\nbroadcast     01111111  = 127\n\nnetwork    10.1.1.64\nbroadcast  10.1.1.127\nhosts      10.1.1.65 - 10.1.1.126\ncount      2^6 - 2 = 62", lang: "text" },
      ],
    },
    {
      title: "Same net?",
      caption: "The PC at 10.1.1.100 with the same mask is on the same network: 100 AND 192 is also 64. The router at 10.1.1.65 is the first usable address, a common choice for the default gateway.",
      show: ["pc", "pc2", "switch", "router"],
      highlight: ["pc2", "router"],
      facts: [{ label: "Mask", value: "255.255.255.192" }, { label: "Result", value: "same network" }],
      detail: [
        { p: "A device at 10.1.1.130 would be on a different network, 10.1.1.128, even though the first three octets match, because 130 AND 192 is 128. This is exactly the check every device makes before sending, as lesson 49 showed." },
      ],
    },
    {
      title: "Your turn",
      caption: "For each address and mask, find the network address, the broadcast address, the usable range and the number of hosts. Work on paper, then check in the box below.",
      show: ["pc", "pc2", "switch", "router"],
      highlight: ["pc"],
      facts: [{ label: "Mask", value: "three to do" }, { label: "Result", value: "pen and paper" }],
      detail: [
        { code: "1  192.168.10.130   255.255.255.128\n2  172.16.5.77      255.255.255.240\n3  10.20.30.40      255.255.0.0", lang: "text" },
        { p: "Cover the answers while you work:" },
        { code: "1  network 192.168.10.128   broadcast 192.168.10.255\n   hosts .129 - .254          126\n2  network 172.16.5.64      broadcast 172.16.5.79\n   hosts .65 - .78            14\n3  network 10.20.0.0        broadcast 10.20.255.255\n   hosts 10.20.0.1 - 10.20.255.254   65,534", lang: "text" },
        { warn: "For the exam: the network address has all host bits 0, the broadcast has all host bits 1, and usable hosts are 2 to the power of the host bits, minus 2. Mask octets can only be 0, 128, 192, 224, 240, 248, 252, 254 or 255." },
      ],
    },
  ],
  checklist: [
    { id: "values", text: "Write the nine possible mask octet values from memory." },
    { id: "and", text: "Explain how laying the mask over an address finds the network." },
    { id: "one", text: "Work out network, broadcast, range and host count for 192.168.10.130 255.255.255.128." },
    { id: "two", text: "Do the same for 172.16.5.77 255.255.255.240." },
    { id: "three", text: "Do the same for 10.20.30.40 255.255.0.0." },
  ],
};
