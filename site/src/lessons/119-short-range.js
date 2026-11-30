export default {
  id: "119-short-range",
  number: 119,
  title: "Short-range radios: Bluetooth, NFC, Zigbee and Z-Wave",
  track: "Wireless",
  summary: "Meet the radios that cover a few centimetres to a few tens of metres: Bluetooth in earbuds, Bluetooth Low Energy in fitness bands, NFC in tap-to-pay cards, and Zigbee and Z-Wave meshing smart-home sensors together. Compare them on range, power, speed and what they are used for.",
  kind: "walkthrough",
  learn: [
    "Why there are so many short-range radio technologies",
    "How Bluetooth Classic and Bluetooth Low Energy differ",
    "How NFC works at a few centimetres, sometimes without a battery",
    "How Zigbee and Z-Wave build mesh networks for smart homes",
    "How the technologies compare, and what Thread and Matter add",
  ],
  intro: [
    { p: "Wi-Fi is built to carry lots of data across a building. Many devices need something else: a headset that lasts all day, a door sensor whose battery lasts years, a card that pays when you tap it. Each need led to a different radio, and network engineers increasingly meet them all." },
    { p: "Think of ways to talk to people: shouting across a hall, chatting at a table, whispering in someone's ear, or passing notes along a row. Each suits a different distance and effort. Here a phone, earbuds, a payment terminal and a smart-home hub show the four technologies at work." },
  ],
  diagram: {
    nodes: [
      { id: "phone", label: "Phone", kind: "phone", x: 640, y: 320 },
      { id: "buds", label: "Earbuds", kind: "service", x: 0, y: 0 },
      { id: "band", label: "Fitness band", kind: "service", x: 0, y: 640 },
      { id: "pay", label: "Payment terminal", kind: "service", x: 1280, y: 0 },
      { id: "hub", label: "Smart-home hub", kind: "router", x: 1280, y: 640 },
      { id: "sensor", label: "Door sensor", kind: "service", x: 960, y: 960 },
    ],
    links: [
      { from: "phone", to: "buds", medium: "wireless" },
      { from: "phone", to: "band", medium: "wireless" },
      { from: "phone", to: "pay", medium: "wireless" },
      { from: "hub", to: "sensor", medium: "wireless" },
    ],
  },
  steps: [
    {
      title: "Trade-offs",
      caption: "Every radio trades range, speed and battery life against each other. Sending further or faster needs more power. Short-range technologies give up range, and often speed, to run for months or years on a small battery, or even with no battery at all.",
      show: ["phone", "buds", "band", "pay", "hub", "sensor"],
      highlight: ["phone"],
      facts: [{ label: "Technology", value: "the trade-off" }, { label: "Range", value: "range, speed, power" }],
      detail: [
        { p: "Networks of devices around one person, such as a phone and its accessories, are called personal area networks, PANs. Many of these radios share the crowded 2.4 GHz band with Wi-Fi from lesson 112." },
      ],
    },
    {
      title: "Bluetooth",
      caption: "Bluetooth Classic connects a phone to earbuds, speakers and car systems, usually up to about 10 metres, at a few megabits per second, enough for audio. It hops between channels in the 2.4 GHz band many times a second, which helps it avoid interference.",
      show: ["phone", "buds"],
      highlight: ["buds"],
      flow: { from: "phone", to: "buds", label: "Bluetooth audio", tone: "response" },
      facts: [{ label: "Technology", value: "Bluetooth Classic" }, { label: "Range", value: "about 10 m" }],
      detail: [
        { p: "Devices are paired once, exchanging keys so later connections are encrypted and automatic. Bluetooth devices have had security flaws, so updates and turning Bluetooth off when unused both help." },
      ],
    },
    {
      title: "BLE",
      caption: "Bluetooth Low Energy, BLE, sends tiny bursts of data and sleeps the rest of the time. A fitness band reports heart rate to the phone and runs for days or weeks; a small sensor can last a year on a coin-sized battery.",
      show: ["phone", "band"],
      highlight: ["band"],
      flow: { from: "band", to: "phone", label: "heart rate, every second", tone: "request" },
      facts: [{ label: "Technology", value: "Bluetooth Low Energy" }, { label: "Range", value: "tens of metres" }],
      detail: [
        { p: "BLE is also used by beacons in shops and airports, which tell nearby phones where they are, and by many smart locks and medical devices. Most phones support both Classic and Low Energy." },
      ],
    },
    {
      title: "NFC",
      caption: "NFC, near field communication, works at about 4 centimetres or less, on 13.56 MHz. Tapping a phone or card on a payment terminal completes a payment in a fraction of a second. The tiny range makes casual eavesdropping hard, although it is not a complete guarantee.",
      show: ["phone", "pay"],
      highlight: ["pay"],
      flow: { from: "phone", to: "pay", label: "tap to pay", tone: "request" },
      facts: [{ label: "Technology", value: "NFC" }, { label: "Range", value: "about 4 cm" }],
      detail: [
        { p: "Bank cards, transit cards and door badges contain passive NFC chips with no battery: the reader's field powers them for the moment they are tapped. Phones also use NFC to pair Bluetooth devices with one tap." },
      ],
    },
    {
      title: "Zigbee",
      caption: "Zigbee connects smart-home and building devices: lights, plugs, sensors. It uses very little power and forms a mesh, where mains-powered devices pass messages on for others, so the network reaches further than any single radio. A hub joins it to the home network.",
      show: ["hub", "sensor"],
      highlight: ["hub", "sensor"],
      flow: { from: "sensor", to: "hub", label: "door opened", tone: "request" },
      facts: [{ label: "Technology", value: "Zigbee" }, { label: "Range", value: "mesh, room to room" }],
      detail: [
        { p: "Zigbee is built on the IEEE 802.15.4 standard and mostly uses 2.4 GHz, so it can suffer from busy Wi-Fi channels. Battery devices such as door sensors usually just send to their nearest neighbour and go back to sleep." },
      ],
    },
    {
      title: "Z-Wave",
      caption: "Z-Wave does a similar job for home automation, also as a low-power mesh, but uses frequencies below 1 GHz, around 868 MHz in Europe and 908 MHz in North America. Those pass walls better and avoid the crowded 2.4 GHz band entirely.",
      show: ["hub", "sensor"],
      highlight: ["hub"],
      facts: [{ label: "Technology", value: "Z-Wave" }, { label: "Range", value: "mesh, below 1 GHz" }],
      detail: [
        { p: "Because Z-Wave's frequency differs by region, a device bought in one country may not work in another. Zigbee and Z-Wave devices cannot talk to each other directly; a hub that supports both can connect them." },
      ],
    },
    {
      title: "Compare",
      caption: "NFC: centimetres, tiny data, often no battery. Bluetooth Classic: metres, audio-rate data. BLE: metres to tens of metres, small data, very long battery life. Zigbee and Z-Wave: low data, low power, mesh across a building. Wi-Fi remains the choice for high data rates.",
      show: ["phone", "buds", "band", "pay", "hub", "sensor"],
      highlight: ["phone", "hub"],
      facts: [{ label: "Technology", value: "comparison" }, { label: "Range", value: "cm to building" }],
      detail: [
        { code: "NFC              13.56 MHz           about 4 cm\nBluetooth        2.4 GHz             about 10 m\nBLE              2.4 GHz             10 to 50 m\nZigbee           2.4 GHz             mesh\nZ-Wave           868 or 908 MHz      mesh", lang: "text" },
        { p: "Newer smart-home devices increasingly use Thread, an IP-based mesh on the same 802.15.4 radio as Zigbee, together with Matter, a standard that lets devices from different makers work together. IoT devices of every kind belong in their own VLAN, as lesson 89 advised." },
        { warn: "Key points: Bluetooth Classic carries audio over about 10 m in 2.4 GHz; Bluetooth Low Energy sends small data with very low power; NFC works at a few centimetres on 13.56 MHz, as in tap-to-pay; Zigbee and Z-Wave build low-power mesh networks for smart homes, Zigbee mostly at 2.4 GHz and Z-Wave below 1 GHz." },
      ],
    },
  ],
};
