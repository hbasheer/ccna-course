export default {
  id: "120-long-range",
  number: 120,
  title: "Mobile networks, hotspots, LoRaWAN and satellite",
  track: "Wireless",
  summary: "Leave the building: see how 4G and 5G mobile networks cover a country in cells, how a phone shares its connection as a hotspot, how LoRaWAN carries tiny readings from sensors kilometres away for years on one battery, and how satellites, high and far or low and fast, reach places nothing else can.",
  kind: "walkthrough",
  learn: [
    "How mobile networks use cells and hand calls between them",
    "What 4G and 5G offer, and how businesses use them",
    "What a hotspot and tethering are",
    "What LoRaWAN is for and why it lasts so long",
    "How geostationary and low Earth orbit satellite internet differ",
  ],
  intro: [
    { p: "Lessons 109 to 119 stayed within a building. Many connections start far beyond it: a phone on the street, a sensor in a field, a ship at sea. These long-range wireless technologies are run by mobile operators and satellite companies, and they increasingly connect company networks too." },
    { p: "Think of how messages travel: by phone mast across town, by a friend's phone held up for you to use, by a slow but tireless runner across the countryside, or by a relay far overhead. Here a phone, a branch office, a farm sensor and a remote site each use one of them." },
  ],
  diagram: {
    nodes: [
      { id: "tower", label: "Mobile mast", kind: "ap", x: 400, y: 0 },
      { id: "phone", label: "Phone, hotspot", kind: "phone", x: 0, y: 400 },
      { id: "laptop", label: "Laptop", kind: "laptop", x: 0, y: 800 },
      { id: "branch", label: "Branch router, 5G backup", kind: "router", x: 800, y: 400 },
      { id: "sensor", label: "Water meter, LoRaWAN", kind: "service", x: 1200, y: 800 },
      { id: "gw", label: "LoRaWAN gateway", kind: "ap", x: 1200, y: 400 },
      { id: "sat", label: "Satellite", kind: "cloud", x: 1440, y: 0 },
    ],
    links: [
      { from: "tower", to: "phone", medium: "wireless" },
      { from: "phone", to: "laptop", medium: "wireless" },
      { from: "tower", to: "branch", medium: "wireless" },
      { from: "sensor", to: "gw", medium: "wireless" },
      { from: "sat", to: "gw", medium: "wireless" },
    ],
  },
  steps: [
    {
      title: "Cells",
      caption: "A mobile network covers an area with many cells, each served by an antenna on a mast or rooftop. As a phone moves, the network hands it from one cell to the next, much like Wi-Fi roaming in lesson 114, but here the network, not the phone, makes the final decision.",
      show: ["tower", "phone"],
      highlight: ["tower"],
      facts: [{ label: "Technology", value: "cellular" }, { label: "Range", value: "cells of hundreds of metres to km" }],
      detail: [
        { p: "Mobile operators pay for licensed spectrum that only they may use, which is why mobile coverage is managed so tightly. The SIM card, or an eSIM built into the device, identifies the subscriber to the network." },
      ],
    },
    {
      title: "4G and 5G",
      caption: "4G, or LTE, carries everything as IP and typically gives tens to a few hundred megabits per second. 5G adds more speed, lower delay and room for many more devices per cell. Some 5G uses very high frequencies with huge capacity but very short range.",
      show: ["tower", "phone", "branch"],
      highlight: ["tower"],
      facts: [{ label: "Technology", value: "4G and 5G" }, { label: "Range", value: "operator coverage" }],
      detail: [
        { p: "Operators also sell 5G as home and office broadband, called fixed wireless access, and some companies build private 5G networks for factories and ports." },
      ],
    },
    {
      title: "Backup",
      caption: "The branch router has a 5G modem as well as its fixed line. If the fibre is cut, traffic switches to 5G within seconds. In SD-WAN from lesson 82, LTE and 5G links carry traffic all the time alongside the others.",
      show: ["tower", "branch"],
      highlight: ["branch"],
      flow: { from: "branch", to: "tower", label: "5G when the fibre fails", tone: "request" },
      facts: [{ label: "Technology", value: "business backup" }, { label: "Range", value: "anywhere with signal" }],
      detail: [
        { p: "A floating static route from lesson 68, or SD-WAN policy, decides when the backup is used. Mobile data plans often limit or charge for volume, so backup links are watched carefully." },
      ],
    },
    {
      title: "Hotspot",
      caption: "A phone can share its mobile connection: it creates a small Wi-Fi network, a hotspot, and the laptop joins it. Sharing over a USB cable or Bluetooth is called tethering. The phone acts as a tiny router with NAT, as in lesson 55.",
      show: ["tower", "phone", "laptop"],
      highlight: ["phone"],
      flow: { from: "laptop", to: "phone", label: "laptop uses the phone's 5G", tone: "request" },
      facts: [{ label: "Technology", value: "hotspot and tethering" }, { label: "Range", value: "a few metres" }],
      detail: [
        { p: "Hotspots are handy for travelling staff, but give the laptop all of the phone's limits: data caps, speed and battery. Always protect a hotspot with WPA2 or WPA3 and a strong passphrase, as lesson 117 explained." },
      ],
    },
    {
      title: "LoRaWAN",
      caption: "LoRaWAN, long range wide area network, carries tiny amounts of data over several kilometres with very little power. A water meter sends one short reading a few times a day and lasts years on its battery. Gateways receive the readings and pass them over the internet to a network server.",
      show: ["sensor", "gw", "sat"],
      highlight: ["sensor", "gw"],
      flow: { from: "sensor", to: "gw", label: "one reading, a few bytes", tone: "request" },
      facts: [{ label: "Technology", value: "LoRaWAN" }, { label: "Range", value: "several km" }],
      detail: [
        { p: "LoRaWAN uses unlicensed frequencies below 1 GHz, so anyone can set up a gateway. Its data rate is tiny, from a few hundred bits to a few kilobits per second: enough for meters, farm sensors and parking spaces, useless for video." },
      ],
    },
    {
      title: "Satellite",
      caption: "Satellites reach remote sites, ships and aircraft. Traditional geostationary satellites orbit about 36,000 km up, so a round trip takes around 600 milliseconds. Low Earth orbit constellations, at around 550 km, bring delay down to tens of milliseconds.",
      show: ["gw", "sat"],
      highlight: ["sat"],
      flow: { from: "sat", to: "gw", label: "internet from orbit", tone: "response" },
      facts: [{ label: "Technology", value: "satellite" }, { label: "Range", value: "almost anywhere" }],
      detail: [
        { p: "A geostationary satellite stays above one spot, so one dish pointing at it is enough, but the delay makes calls and games awkward. Low Earth orbit satellites move fast, so thousands are needed and the dish tracks them automatically." },
      ],
    },
    {
      title: "Compare",
      caption: "Mobile 4G and 5G: high speed wherever operators cover. Hotspots: a phone's connection shared over a few metres. LoRaWAN: kilometres, tiny data, years of battery. Satellite: almost anywhere, with delay depending on the orbit. Each fills a gap the others leave.",
      show: ["tower", "phone", "laptop", "branch", "sensor", "gw", "sat"],
      highlight: ["tower", "gw", "sat"],
      facts: [{ label: "Technology", value: "comparison" }, { label: "Range", value: "metres to the globe" }],
      detail: [
        { p: "When choosing, ask how much data, how often, how far, on what power, and how much delay the application can tolerate." },
        { warn: "Key points: mobile networks cover areas with cells and hand devices between them; 5G improves speed, delay and device density over 4G. A hotspot shares a phone's connection over Wi-Fi; tethering does it over USB or Bluetooth. LoRaWAN carries small data kilometres with very low power. Geostationary satellites have high delay; low Earth orbit satellites have much less." },
      ],
    },
  ],
};
