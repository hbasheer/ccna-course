export default {
  id: "114-roaming",
  number: 114,
  title: "Roaming and band steering",
  track: "Wireless",
  summary: "Follow a phone on a call as its owner walks down a corridor: the signal from AP1 fades, the phone decides to move, reassociates with AP2 and keeps its address, ideally without a gap. Learn what makes roaming fast, why some devices cling to a distant access point, and how band steering nudges devices onto 5 GHz.",
  kind: "walkthrough",
  learn: [
    "Who decides when a device roams, and why",
    "What happens when a device reassociates with a new access point",
    "How 802.11k, r and v make roaming faster and smarter",
    "What sticky clients are and how designs avoid them",
    "What band steering does",
  ],
  intro: [
    { p: "Lesson 113 placed access points with a little overlap between them. That overlap exists so devices can move from one access point's cell to the next without dropping off, which is called roaming. For a phone on a voice call, a gap of even half a second is noticeable." },
    { p: "Think of driving across a country while on the phone: the call passes from one mobile mast to the next without you noticing. Wi-Fi does the same between access points, but the phone does more of the work. Here AP1, AP2 and AP3 line a corridor, all offering STAFF-WIFI and managed by one controller." },
  ],
  diagram: {
    nodes: [
      { id: "wlc", label: "Controller", kind: "wlc", x: 720, y: 0 },
      { id: "ap1", label: "AP1", kind: "ap", x: 0, y: 320 },
      { id: "ap2", label: "AP2", kind: "ap", x: 720, y: 320 },
      { id: "ap3", label: "AP3", kind: "ap", x: 1440, y: 320 },
      { id: "p1", label: "Phone, start", kind: "phone", x: 0, y: 720 },
      { id: "p2", label: "Phone, halfway", kind: "phone", x: 400, y: 720 },
      { id: "p3", label: "Phone, near AP2", kind: "phone", x: 720, y: 720 },
    ],
    links: [
      { from: "wlc", to: "ap1", medium: "copper" },
      { from: "wlc", to: "ap2", medium: "copper" },
      { from: "wlc", to: "ap3", medium: "copper" },
      { from: "ap1", to: "p1", medium: "wireless" },
      { from: "ap1", to: "p2", medium: "wireless" },
      { from: "ap2", to: "p3", medium: "wireless" },
    ],
  },
  steps: [
    {
      title: "On a call",
      caption: "The phone starts next to AP1, on a voice call over STAFF-WIFI, with a strong signal of about -50 dBm. As its owner walks down the corridor towards AP2, the signal from AP1 gradually weakens.",
      show: ["wlc", "ap1", "ap2", "ap3", "p1"],
      highlight: ["p1"],
      flow: { from: "ap1", to: "p1", label: "-50 dBm", tone: "response" },
      facts: [{ label: "Stage", value: "connected to AP1" }, { label: "Signal", value: "-50 dBm" }],
      detail: [
        { p: "All three access points offer the same SSID, so together they are one ESS, as lesson 111 described. Each has its own BSSID, which is how the phone tells them apart." },
      ],
    },
    {
      title: "Client decides",
      caption: "Halfway down, AP1's signal has dropped to about -72 dBm. In Wi-Fi it is the client, not the access point, that decides when to roam. Once the signal falls below the phone's own threshold, it starts looking for a better access point on the same SSID.",
      show: ["wlc", "ap1", "ap2", "ap3", "p2"],
      highlight: ["p2"],
      flow: { from: "ap1", to: "p2", label: "-72 dBm, time to move", tone: "response" },
      facts: [{ label: "Stage", value: "deciding" }, { label: "Signal", value: "-72 dBm" }],
      detail: [
        { p: "Every phone and laptop maker sets its own threshold and its own rules, which is why two devices in the same spot can behave differently." },
      ],
    },
    {
      title: "Reassociate",
      caption: "The phone finds AP2 at about -55 dBm and sends it a reassociation request, naming AP1 as its previous access point. AP2 accepts. Because both access points tunnel the phone's traffic to the same controller, which places STAFF-WIFI in VLAN 20, the phone keeps its IP address and the call continues.",
      show: ["wlc", "ap1", "ap2", "ap3", "p3"],
      highlight: ["ap2", "p3"],
      flow: { from: "p3", to: "ap2", label: "reassociation request", tone: "request" },
      facts: [{ label: "Stage", value: "roamed to AP2" }, { label: "Signal", value: "-55 dBm" }],
      detail: [
        { p: "The controller moves the phone's record from AP1 to AP2 and updates where to send its traffic. If the phone moved to an access point on a different controller whose WLAN is in another subnet, the controllers would tunnel its traffic back to the first one so it keeps its address, called layer 3 roaming." },
      ],
    },
    {
      title: "Fast roam",
      caption: "On a WPA2 or WPA3 Enterprise network, a full security check at every new access point could take too long for a call. 802.11r, fast transition, lets the phone reuse keys prepared in advance, so the move takes a few milliseconds.",
      show: ["wlc", "ap1", "ap2", "p3"],
      highlight: ["wlc"],
      facts: [{ label: "Stage", value: "fast roaming" }, { label: "Signal", value: "802.11r" }],
      detail: [
        { p: "802.11k lets an access point tell the phone which neighbours are nearby, so it scans fewer channels. 802.11v lets the network suggest to a device that it move. Together, k, r and v make roaming quick and well-informed." },
      ],
    },
    {
      title: "Sticky",
      caption: "Some devices cling to their first access point long after a better one is close, sending at low speed from far away and slowing everyone on that access point. These are called sticky clients.",
      show: ["wlc", "ap1", "ap2", "ap3", "p3"],
      highlight: ["ap1"],
      facts: [{ label: "Stage", value: "sticky client" }, { label: "Signal", value: "clinging to AP1" }],
      detail: [
        { p: "Designs reduce this by keeping access point power moderate, disabling the slowest data rates so distant devices cannot hang on, and using 802.11v to suggest a move. Too much overlap between access points also encourages stickiness." },
      ],
    },
    {
      title: "Band steering",
      caption: "Most devices can use both 2.4 and 5 GHz, but often choose 2.4 GHz because its signal looks stronger. Band steering nudges dual-band devices onto 5 GHz, which has more channels and less interference, by answering their 2.4 GHz probes a little later.",
      show: ["wlc", "ap1", "ap2", "ap3", "p1"],
      highlight: ["ap1", "p1"],
      facts: [{ label: "Stage", value: "band steering" }, { label: "Signal", value: "prefer 5 GHz" }],
      detail: [
        { p: "The device hears AP1's 5 GHz answer first and connects there. Older devices that only support 2.4 GHz still connect normally. Devices that support 6 GHz can be encouraged onto it too, by other methods." },
        { warn: "Key points: the client decides when to roam, usually when the signal drops below its threshold, and reassociates with a new access point on the same SSID. With a controller, the device keeps its IP address. 802.11r speeds up the security part, 802.11k and v help choose the next access point. Sticky clients cling to distant access points; band steering encourages dual-band devices onto 5 GHz." },
      ],
    },
  ],
};
