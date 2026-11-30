export default {
  id: "113-ap-placement",
  number: 113,
  title: "AP placement, coverage and site surveys",
  track: "Wireless",
  summary: "Read a heat map of an office floor with three badly placed access points, find the dead zone, and move them. Learn the difference between coverage and capacity, where access points should and should not go, and how predictive, walk-through and validation surveys turn guesswork into measurement.",
  kind: "walkthrough",
  learn: [
    "What a heat map shows",
    "The difference between designing for coverage and for capacity",
    "Good and bad places to mount an access point",
    "What predictive, walk-through and validation surveys are",
    "How moving access points fixes a dead zone",
  ],
  intro: [
    { p: "Lessons 109 and 112 explained how radio weakens and how channels are shared. Putting that into practice means choosing where access points go. Putting them where it is easy, near a cupboard full of cables, is the most common reason office Wi-Fi is poor." },
    { p: "Think of lighting an office. A few very bright lamps in the corners leave the middle dim and the corners glaring; many gentler lamps spread evenly light every desk well. Here three access points light an office floor with a meeting room in the middle." },
  ],
  diagram: {
    nodes: [
      { id: "ap1", label: "AP1", kind: "ap", x: 0, y: 0 },
      { id: "ap2", label: "AP2", kind: "ap", x: 0, y: 240 },
      { id: "ap3", label: "AP3", kind: "ap", x: 0, y: 480 },
      { id: "ap1n", label: "AP1, moved", kind: "ap", x: 280, y: 0 },
      { id: "ap2n", label: "AP2, moved", kind: "ap", x: 760, y: 0 },
      { id: "ap3n", label: "AP3, moved", kind: "ap", x: 1240, y: 0 },
      { id: "west", label: "Desks, west side", kind: "pc", x: 280, y: 720 },
      { id: "meet", label: "Meeting room", kind: "laptop", x: 760, y: 720 },
      { id: "desks", label: "Desks, east side", kind: "pc", x: 1440, y: 720 },
    ],
    links: [
      { from: "ap1", to: "meet", medium: "wireless" },
      { from: "ap3", to: "desks", medium: "wireless" },
      { from: "ap1n", to: "west", medium: "wireless" },
      { from: "ap2n", to: "meet", medium: "wireless" },
      { from: "ap3n", to: "desks", medium: "wireless" },
    ],
  },
  steps: [
    {
      title: "Heat map",
      caption: "A heat map colours a floor plan by the signal strength a device would receive at each point: green for strong, through yellow, to red or grey for weak. This one shows all three access points crowded at the west wall, beside the comms cupboard.",
      show: ["ap1", "ap2", "ap3", "west", "meet", "desks"],
      highlight: ["ap1", "ap2", "ap3"],
      facts: [{ label: "Topic", value: "heat map" }, { label: "Detail", value: "signal by colour" }],
      detail: [
        { p: "Heat maps can also show SNR, the channel of the strongest access point, or how many access points a device can hear. Each answers a different question about the same floor." },
      ],
    },
    {
      title: "Dead zone",
      caption: "Near the west wall the signal is excellent, even too strong. The meeting room behind its glass walls receives about -75 dBm, and the desks on the east side about -85 dBm, a dead zone. Video calls fail exactly where people hold meetings.",
      show: ["ap1", "ap2", "ap3", "west", "meet", "desks"],
      highlight: ["meet", "desks"],
      flow: { from: "ap3", to: "desks", label: "-85 dBm, too weak", tone: "response" },
      facts: [{ label: "Topic", value: "the problem" }, { label: "Detail", value: "dead zone, east side" }],
      detail: [
        { p: "Turning the power up would not fix it: devices also have to reach the access point, and a phone's small transmitter cannot shout as loudly as an access point. Coverage has to come from placement." },
      ],
    },
    {
      title: "Capacity",
      caption: "Coverage means a usable signal everywhere, usually -67 dBm or better for voice. Capacity means enough access points for the number of people and devices: each access point shares its airtime among everyone connected to it. A conference hall needs many access points at low power, not one loud one.",
      show: ["ap1", "ap2", "ap3", "west", "meet", "desks"],
      highlight: ["meet"],
      facts: [{ label: "Topic", value: "coverage and capacity" }, { label: "Detail", value: "-67 dBm and enough APs" }],
      detail: [
        { p: "A rough planning figure is a few dozen active devices per access point radio, fewer for video-heavy users. Designs for capacity use smaller cells, so more access points fit without sharing a channel." },
      ],
    },
    {
      title: "Where",
      caption: "Access points work best on or near the ceiling, in the open, close to where people actually sit, and in the middle of the area they serve. Avoid cupboards, the tops of metal cabinets, behind lift shafts or inside ceilings with metal tiles.",
      show: ["ap1", "ap2", "ap3", "west", "meet", "desks"],
      highlight: ["ap2"],
      facts: [{ label: "Topic", value: "placement" }, { label: "Detail", value: "ceiling, central, open" }],
      detail: [
        { p: "Neighbouring access points' coverage should overlap a little, often around 15 to 20 percent at -67 dBm, so devices can move between them without dropping, as lesson 114 shows. Power over Ethernet from lesson 89 means each access point needs only one cable." },
      ],
    },
    {
      title: "Predictive",
      caption: "A predictive survey happens before anything is installed. Planning software takes the floor plan, the wall materials and the access point model, and predicts the heat map. The engineer moves virtual access points until the prediction meets the coverage and capacity goals.",
      show: ["ap1n", "ap2n", "ap3n", "west", "meet", "desks"],
      highlight: ["ap1n", "ap2n", "ap3n"],
      facts: [{ label: "Topic", value: "predictive survey" }, { label: "Detail", value: "software, before install" }],
      detail: [
        { p: "Predictions are only as good as the information given: a wall entered as plasterboard that is really concrete makes the plan optimistic. That is why surveys continue on site." },
      ],
    },
    {
      title: "Walk-through",
      caption: "A walk-through survey measures the real building. An engineer carries a laptop or tablet with survey software around every area, recording signal, noise and channel at each point. An access point can be temporarily mounted at a planned spot first, called AP-on-a-stick.",
      show: ["ap1n", "ap2n", "ap3n", "west", "meet", "desks"],
      highlight: ["ap2n"],
      facts: [{ label: "Topic", value: "walk-through survey" }, { label: "Detail", value: "measure on site" }],
      detail: [
        { p: "A passive survey just listens to access points; an active survey connects and tests real throughput. After installation, a validation survey walks the floor again to prove the design works as promised." },
      ],
    },
    {
      title: "After",
      caption: "AP1 moves to the ceiling above the west desks, AP2 to the centre near the meeting room, and AP3 to the east side, on channels 1, 6 and 11. The new heat map shows -67 dBm or better everywhere, with modest overlap between neighbours.",
      show: ["ap1n", "ap2n", "ap3n", "west", "meet", "desks"],
      highlight: ["ap1n", "ap2n", "ap3n"],
      facts: [{ label: "Topic", value: "the fix" }, { label: "Detail", value: "-67 dBm everywhere" }],
      detail: [
        { p: "Running two extra cables cost far less than months of complaints. Re-survey after big changes such as new walls, new furniture or many more users." },
        { warn: "Key points: design for both coverage, usually -67 dBm or better for voice, and capacity, enough access points for the users. Mount access points high, central and in the open, away from metal. Predictive surveys plan with software, walk-through surveys measure on site, and validation surveys confirm the result." },
      ],
    },
  ],
};
