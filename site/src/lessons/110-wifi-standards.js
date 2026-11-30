export default {
  id: "110-wifi-standards",
  number: 110,
  title: "Wi-Fi standards: 802.11a to Wi-Fi 7",
  track: "Wireless",
  summary: "Walk through each generation of Wi-Fi on a timeline, from the first 2 Mbps standard to Wi-Fi 7: which bands each uses, the headline speed, the speed people really get, and the one big idea each generation added, from wider channels and multiple antennas to sharing the air efficiently in crowded rooms.",
  kind: "walkthrough",
  learn: [
    "Who defines Wi-Fi standards and how their names work",
    "The early standards: 802.11b, a and g",
    "What Wi-Fi 4 and Wi-Fi 5 added",
    "Why Wi-Fi 6, 6E and 7 focus on crowded places",
    "Why real speeds are far below the headline numbers",
  ],
  intro: [
    { p: "Wi-Fi has been rebuilt every few years since 1997, each generation faster and better at sharing the air. Engineers still meet every generation in the field, because old devices keep working for years. This lesson puts them in order." },
    { p: "Think of road building over decades: first a dirt track, then a paved road, then more lanes, then smarter traffic lights so more cars move at once. Each Wi-Fi generation added one of those improvements." },
  ],
  diagram: {
    nodes: [
      { id: "old", label: "Laptop from 2005", kind: "laptop", x: 0, y: 0 },
      { id: "ap1", label: "AP1", kind: "ap", x: 560, y: 320 },
      { id: "new", label: "Laptop from 2025", kind: "laptop", x: 1120, y: 0 },
      { id: "phone", label: "Phone", kind: "phone", x: 1120, y: 640 },
    ],
    links: [
      { from: "old", to: "ap1", medium: "wireless" },
      { from: "new", to: "ap1", medium: "wireless" },
      { from: "phone", to: "ap1", medium: "wireless" },
    ],
  },
  steps: [
    {
      title: "Names",
      caption: "The IEEE writes the standards, all numbered 802.11 followed by letters. The Wi-Fi Alliance tests devices and, since 2018, gives the main generations simple names: 802.11n is Wi-Fi 4, 802.11ac is Wi-Fi 5, 802.11ax is Wi-Fi 6, and 802.11be is Wi-Fi 7.",
      show: ["old", "ap1", "new", "phone"],
      highlight: ["ap1"],
      facts: [{ label: "Generation", value: "naming" }, { label: "Speed", value: "names only" }],
      detail: [
        { p: "The Wi-Fi logo on a box means the Alliance has tested the device to work with others. The letters after 802.11 are in the order the work started, not in order of speed." },
      ],
    },
    {
      title: "First ones",
      caption: "The original 802.11, in 1997, managed 2 Mbps. In 1999, 802.11b reached 11 Mbps on 2.4 GHz, and 802.11a reached 54 Mbps on 5 GHz. In 2003, 802.11g brought 54 Mbps to 2.4 GHz, and became the common Wi-Fi of laptops and early smartphones.",
      show: ["old", "ap1"],
      highlight: ["old"],
      facts: [{ label: "Generation", value: "802.11b, a, g" }, { label: "Speed", value: "11 to 54 Mbps" }],
      detail: [
        { code: "802.11     1997   2.4 GHz       2 Mbps\n802.11b    1999   2.4 GHz       11 Mbps\n802.11a    1999   5 GHz         54 Mbps\n802.11g    2003   2.4 GHz       54 Mbps", lang: "text" },
        { p: "Devices this old are rare now, but the 2.4 GHz band used by 802.11b and g is still crowded, as lesson 112 explains." },
      ],
    },
    {
      title: "Wi-Fi 4",
      caption: "802.11n, Wi-Fi 4, in 2009, works on both 2.4 and 5 GHz. It added MIMO, several antennas sending separate streams at once, and channel bonding, joining two 20 MHz channels into one 40 MHz channel. Headline speed: 600 Mbps.",
      show: ["old", "ap1", "new"],
      highlight: ["ap1"],
      facts: [{ label: "Generation", value: "Wi-Fi 4, 802.11n" }, { label: "Speed", value: "up to 600 Mbps" }],
      detail: [
        { p: "MIMO stands for multiple input, multiple output. Each extra antenna pair adds a spatial stream, roughly another lane of data, as long as the room has enough reflections to keep the streams apart." },
      ],
    },
    {
      title: "Wi-Fi 5",
      caption: "802.11ac, Wi-Fi 5, from 2013, works only on 5 GHz. It widened channels to 80 and 160 MHz and added MU-MIMO, which lets the access point send to several devices at the same moment. Headline speeds reached several gigabits per second.",
      show: ["ap1", "new", "phone"],
      highlight: ["new", "phone"],
      facts: [{ label: "Generation", value: "Wi-Fi 5, 802.11ac" }, { label: "Speed", value: "several Gbps" }],
      detail: [
        { p: "MU-MIMO is multi-user MIMO. In Wi-Fi 5 it only worked from the access point to devices, not the other way. Dual-band access points carried Wi-Fi 4 on 2.4 GHz alongside Wi-Fi 5 on 5 GHz." },
      ],
    },
    {
      title: "Wi-Fi 6",
      caption: "802.11ax, Wi-Fi 6, from 2019, aims at efficiency rather than raw speed. OFDMA splits a channel into small slices so the access point can serve many devices in one transmission, which matters in offices, stadiums and homes full of gadgets. Wi-Fi 6E adds the 6 GHz band.",
      show: ["old", "ap1", "new", "phone"],
      highlight: ["ap1"],
      facts: [{ label: "Generation", value: "Wi-Fi 6 and 6E" }, { label: "Speed", value: "up to 9.6 Gbps" }],
      detail: [
        { p: "Think of a delivery van that drops parcels to several houses on one trip instead of making one trip per house. Wi-Fi 6 also helps battery life with target wake time, which lets devices sleep until their scheduled turn. 6E's extra band gives Wi-Fi brand-new frequencies, free of older Wi-Fi devices." },
      ],
    },
    {
      title: "Wi-Fi 7",
      caption: "802.11be, Wi-Fi 7, from 2024, uses 2.4, 5 and 6 GHz, allows 320 MHz channels in 6 GHz, and adds multi-link operation: one device can use two bands at once, for speed or as an instant backup. Headline speed: over 40 Gbps.",
      show: ["ap1", "new"],
      highlight: ["new"],
      facts: [{ label: "Generation", value: "Wi-Fi 7, 802.11be" }, { label: "Speed", value: "over 40 Gbps" }],
      detail: [
        { code: "802.11n    Wi-Fi 4    2009   2.4 and 5 GHz        600 Mbps\n802.11ac   Wi-Fi 5    2013   5 GHz                6.9 Gbps\n802.11ax   Wi-Fi 6    2019   2.4 and 5 GHz        9.6 Gbps\n802.11ax   Wi-Fi 6E   2021   2.4, 5 and 6 GHz     9.6 Gbps\n802.11be   Wi-Fi 7    2024   2.4, 5 and 6 GHz     46 Gbps", lang: "text" },
        { p: "Multi-link operation is the biggest change for users: a laptop can keep a call going on 5 GHz while also using 6 GHz, and carry on if one band suffers interference." },
      ],
    },
    {
      title: "Real speed",
      caption: "Headline speeds assume the widest channels, the most antennas and a perfect signal, all at once. A real laptop with two antennas, a few metres from a Wi-Fi 6 access point, typically gets a few hundred megabits per second, and the air is shared with everyone nearby.",
      show: ["old", "ap1", "new", "phone"],
      highlight: ["old", "new"],
      facts: [{ label: "Generation", value: "real world" }, { label: "Speed", value: "far below headline" }],
      detail: [
        { p: "On any one channel, devices take turns to send, so the air is shared, and some airtime is used by control messages. New access points still talk to old devices, but a slow old device uses a lot of airtime, which slows everyone else." },
        { warn: "Key points: 802.11b and g use 2.4 GHz, 802.11a uses 5 GHz. Wi-Fi 4, 802.11n, uses both and added MIMO; Wi-Fi 5, 802.11ac, is 5 GHz only and added MU-MIMO; Wi-Fi 6, 802.11ax, added OFDMA for efficiency, and 6E added 6 GHz; Wi-Fi 7, 802.11be, added 320 MHz channels and multi-link operation. Real speeds are far below the headline." },
      ],
    },
  ],
};
