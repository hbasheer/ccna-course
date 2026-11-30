export default {
  id: "112-channels",
  number: 112,
  title: "Bands, channels and interference",
  track: "Wireless",
  summary: "See how each Wi-Fi band is divided into channels, why only channels 1, 6 and 11 do not overlap in 2.4 GHz, what 5 and 6 GHz add, how wider channels trade capacity for speed, and how neighbours, microwaves and access points on the same channel interfere with each other.",
  kind: "walkthrough",
  learn: [
    "How the 2.4, 5 and 6 GHz bands are divided into channels",
    "Why channels 1, 6 and 11 are the only non-overlapping ones in 2.4 GHz",
    "What co-channel and adjacent-channel interference are",
    "How channel width affects speed and the number of channels",
    "Which devices besides Wi-Fi cause interference",
  ],
  intro: [
    { p: "Lesson 109 showed that Wi-Fi is radio on 2.4, 5 and 6 GHz. Each band is cut into channels, much as the FM dial is cut into stations. Choosing channels well is the difference between a network that copes with a crowded office and one that grinds to a halt." },
    { p: "Think of a motorway with lanes. Cars in the same lane must take turns, and lanes painted too close together make cars swerve into each other. Here three access points, AP1, AP2 and AP3, cover one office floor." },
  ],
  diagram: {
    nodes: [
      { id: "ap1", label: "AP1, channel 1", kind: "ap", x: 0, y: 320 },
      { id: "ap2", label: "AP2, channel 6", kind: "ap", x: 560, y: 0 },
      { id: "ap3", label: "AP3, channel 11", kind: "ap", x: 1120, y: 320 },
      { id: "laptop", label: "Laptop", kind: "laptop", x: 560, y: 640 },
      { id: "oven", label: "Microwave oven", kind: "service", x: 1440, y: 0 },
    ],
    links: [
      { from: "ap1", to: "laptop", medium: "wireless" },
      { from: "ap2", to: "laptop", medium: "wireless" },
      { from: "ap3", to: "laptop", medium: "wireless" },
    ],
  },
  steps: [
    {
      title: "Bands",
      caption: "The 2.4 GHz band is narrow, about 83 MHz wide, but reaches further and passes walls better. The 5 GHz band is several times wider with many more channels. The 6 GHz band, opened for Wi-Fi 6E and 7, is wider still, about 1200 MHz in many countries, and empty of old devices.",
      show: ["ap1", "ap2", "ap3", "laptop"],
      highlight: ["ap1", "ap2", "ap3"],
      facts: [{ label: "Band", value: "three bands" }, { label: "Channels", value: "few, many, more" }],
      detail: [
        { p: "Which channels and powers are allowed differs by country, set by each country's radio regulator. Access points are told their country so they obey the local rules." },
      ],
    },
    {
      title: "Overlap",
      caption: "In 2.4 GHz, channels are numbered 1 to 13, but their centres are only 5 MHz apart while each signal is about 22 MHz wide. So neighbouring channels overlap heavily. Only channels 1, 6 and 11 are far enough apart not to overlap at all.",
      show: ["ap1", "ap2", "ap3"],
      highlight: ["ap1", "ap2", "ap3"],
      facts: [{ label: "Band", value: "2.4 GHz" }, { label: "Channels", value: "1, 6 and 11" }],
      detail: [
        { code: "channel   1    2    3    4    5    6    7    8    9    10   11\ncentre    2412 2417 2422 2427 2432 2437 2442 2447 2452 2457 2462 MHz\n          ^                        ^                        ^", lang: "text" },
        { p: "The marks show the three channels in use. Channel 1's signal spreads from about 2401 to 2423 MHz, and channel 6's from about 2426 to 2448: just clear of each other. Some countries also allow 12 and 13, but 1, 6 and 11 remain the standard plan." },
      ],
    },
    {
      title: "Adjacent",
      caption: "If AP1 used channel 1 and AP2 channel 3, their signals would overlap without being on the same channel. Each would hear the other as garbled noise, not as Wi-Fi it can take turns with. This adjacent-channel interference is worse than sharing one channel.",
      show: ["ap1", "ap2", "laptop"],
      highlight: ["ap1", "ap2"],
      facts: [{ label: "Band", value: "2.4 GHz" }, { label: "Channels", value: "adjacent-channel interference" }],
      detail: [
        { p: "Garbled signals lower the signal-to-noise ratio from lesson 109, so devices fall back to slower speeds and resend more frames. Never use channels between 1, 6 and 11." },
      ],
    },
    {
      title: "Co-channel",
      caption: "Access points on the same channel within hearing of each other must share the air: only one device on that channel can transmit at a time. This co-channel interference does not garble frames, but it divides the airtime, so everyone gets less.",
      show: ["ap1", "ap3", "laptop"],
      highlight: ["ap1", "ap3"],
      facts: [{ label: "Band", value: "any band" }, { label: "Channels", value: "co-channel interference" }],
      detail: [
        { p: "Wi-Fi takes turns using CSMA/CA: a device listens before sending and waits if the channel is busy. That works, but every device on the channel, from every nearby access point, joins the same queue." },
      ],
    },
    {
      title: "5 and 6 GHz",
      caption: "In 5 GHz, standard 20 MHz channels such as 36, 40, 44 and 48 do not overlap, and there are around twenty-five of them in many countries. 6 GHz has dozens more. With so many clean channels, nearby access points rarely need to share.",
      show: ["ap1", "ap2", "ap3", "laptop"],
      highlight: ["laptop"],
      facts: [{ label: "Band", value: "5 and 6 GHz" }, { label: "Channels", value: "many, non-overlapping" }],
      detail: [
        { p: "Some 5 GHz channels are shared with weather and military radar. Access points on those DFS channels, dynamic frequency selection, must listen for radar and move away if they hear it, which briefly disconnects clients." },
      ],
    },
    {
      title: "Width",
      caption: "Channels can be bonded: two 20 MHz channels into one 40, four into 80, and so on. Wider channels carry more data, but there are fewer of them, so more access points end up sharing. Offices with many access points usually keep 5 GHz at 20 or 40 MHz.",
      show: ["ap1", "ap2", "ap3"],
      highlight: ["ap2"],
      facts: [{ label: "Band", value: "5 and 6 GHz" }, { label: "Channels", value: "20, 40, 80, 160 MHz" }],
      detail: [
        { p: "In 2.4 GHz, a 40 MHz channel would swallow most of the band, so 2.4 GHz should always use 20 MHz. The 6 GHz band has room for 160 and even 320 MHz channels." },
      ],
    },
    {
      title: "Other noise",
      caption: "Not all interference is Wi-Fi. A microwave oven leaks energy around 2.45 GHz while it runs, and Bluetooth, baby monitors, wireless cameras and some cordless phones also use 2.4 GHz. Neighbouring offices' networks add their own traffic.",
      show: ["ap3", "laptop", "oven"],
      highlight: ["oven"],
      facts: [{ label: "Band", value: "mostly 2.4 GHz" }, { label: "Channels", value: "non-Wi-Fi sources" }],
      detail: [
        { p: "Non-Wi-Fi interference raises the noise floor, so SNR drops. Tools called spectrum analysers show it, and Cisco access points can detect common interferers automatically." },
      ],
    },
    {
      title: "Plan",
      caption: "A good plan gives neighbouring access points different channels in a repeating pattern, 1, 6, 11 in 2.4 GHz, and spreads 5 and 6 GHz across many channels. Controllers can do this automatically, adjusting channels and power as conditions change.",
      show: ["ap1", "ap2", "ap3", "laptop"],
      highlight: ["ap1", "ap2", "ap3"],
      facts: [{ label: "Band", value: "plan" }, { label: "Channels", value: "neighbours differ" }],
      detail: [
        { p: "Cisco's automatic channel and power assignment is called RRM, radio resource management. Lesson 113 adds the other half of the plan: where to put the access points in the first place." },
        { warn: "For the exam: in 2.4 GHz only channels 1, 6 and 11 do not overlap. 5 GHz and 6 GHz offer many non-overlapping channels. Neighbouring access points should use different, non-overlapping channels to avoid co-channel interference, and overlapping channels cause adjacent-channel interference. Microwaves, Bluetooth and other devices interfere in 2.4 GHz." },
      ],
    },
  ],
};
