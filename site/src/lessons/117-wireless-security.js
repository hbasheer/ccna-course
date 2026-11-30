export default {
  id: "117-wireless-security",
  number: 117,
  title: "Wireless security: WEP, WPA, WPA2, WPA3 and WPS",
  track: "Wireless",
  summary: "Walk through the history of Wi-Fi security: WEP, broken in minutes; WPA, a stopgap; WPA2 with AES, still everywhere; and WPA3, which fixes WPA2's weak spot. Compare Personal mode, one shared passphrase, with Enterprise mode, a login per user through 802.1X, and see why WPS should be switched off.",
  kind: "walkthrough",
  learn: [
    "What wireless security must provide",
    "Why WEP and WPA are no longer safe",
    "How WPA2 protects traffic, and its weakness in Personal mode",
    "What WPA3 adds",
    "The difference between Personal and Enterprise, and why WPS is risky",
  ],
  intro: [
    { p: "Radio crosses walls. Anyone outside the building with a laptop can receive every frame an access point sends. Wireless security is what stops them joining the network or reading the traffic, and its history is a lesson in how security fails and improves." },
    { p: "Think of the locks on an office door over the decades: a simple latch anyone can slip, a better lock with a flaw, a good lock with one shared key, and finally a lock where each person has their own key that can be cancelled. The office here has STAFF-WIFI for employees and GUEST-WIFI for visitors." },
  ],
  diagram: {
    nodes: [
      { id: "laptop", label: "Staff laptop", kind: "laptop", x: 0, y: 320 },
      { id: "ap1", label: "AP1", kind: "ap", x: 480, y: 320 },
      { id: "wlc", label: "WLC", kind: "wlc", x: 960, y: 320 },
      { id: "radius", label: "RADIUS server", kind: "server", x: 1440, y: 320 },
      { id: "attacker", label: "Laptop in the car park", kind: "attacker", x: 480, y: 800 },
    ],
    links: [
      { from: "laptop", to: "ap1", medium: "wireless" },
      { from: "ap1", to: "wlc", medium: "copper" },
      { from: "wlc", to: "radius", medium: "copper" },
      { from: "attacker", to: "ap1", medium: "wireless" },
    ],
  },
  steps: [
    {
      title: "Goals",
      caption: "Wireless security has three jobs. Authentication decides who may join. Encryption stops eavesdroppers reading the frames. Integrity checks detect frames that were changed or forged. An open network does none of these.",
      show: ["laptop", "ap1", "wlc", "radius", "attacker"],
      highlight: ["attacker"],
      facts: [{ label: "Protocol", value: "the goals" }, { label: "Encryption", value: "who, private, unchanged" }],
      detail: [
        { p: "The same three appear for VPNs in lesson 103 and for encryption in general in lesson 132. On Wi-Fi they matter more, because the attacker does not even need to plug in." },
      ],
    },
    {
      title: "WEP",
      caption: "WEP, Wired Equivalent Privacy, part of the first Wi-Fi standard in 1997, used the RC4 cipher with a short shared key and a tiny 24-bit counter that repeats quickly. Attackers can recover the key from captured traffic in minutes with free tools. WEP must never be used.",
      show: ["ap1", "attacker"],
      highlight: ["attacker"],
      flow: { from: "ap1", to: "attacker", label: "captured WEP frames", tone: "response" },
      facts: [{ label: "Protocol", value: "WEP" }, { label: "Encryption", value: "RC4, broken" }],
      detail: [
        { p: "WEP's key was the same for every user and rarely changed, so once cracked, everything was readable. Its built-in authentication was so weak that WPA2 keeps only the empty open system step from lesson 111 and does the real check afterwards; WPA3 Personal runs its SAE exchange inside those same frames." },
      ],
    },
    {
      title: "WPA",
      caption: "WPA, in 2003, was a quick fix that could run on WEP hardware. It kept RC4 but added TKIP, which changes the key for every frame, and a message integrity check. It is now also considered weak and deprecated.",
      show: ["laptop", "ap1"],
      highlight: ["ap1"],
      facts: [{ label: "Protocol", value: "WPA" }, { label: "Encryption", value: "TKIP, deprecated" }],
      detail: [
        { p: "Some access points still offer a mixed WPA and WPA2 mode for old devices. Using it lowers the whole network's protection and can slow it down, so it should be switched off." },
      ],
    },
    {
      title: "WPA2",
      caption: "WPA2, from 2004, uses AES encryption in a mode called CCMP, which is still strong. When a device joins, a four-way handshake creates fresh keys for that device and that session. WPA2 is the minimum acceptable today.",
      show: ["laptop", "ap1", "wlc"],
      highlight: ["laptop", "ap1"],
      flow: { from: "ap1", to: "laptop", label: "four-way handshake", tone: "response" },
      facts: [{ label: "Protocol", value: "WPA2" }, { label: "Encryption", value: "AES-CCMP" }],
      detail: [
        { p: "WPA2 Personal has one weakness: someone who records a device's four-way handshake can take it home and try millions of passphrases against it offline. A long, random passphrase makes that hopeless; a short or common word does not." },
      ],
    },
    {
      title: "WPA3",
      caption: "WPA3, from 2018, replaces the way Personal mode turns the passphrase into keys with SAE, Simultaneous Authentication of Equals; the four-way handshake still follows. A recorded handshake no longer allows offline guessing, and old captured traffic stays safe even if the passphrase leaks later. Protected management frames are mandatory.",
      show: ["laptop", "ap1", "attacker"],
      highlight: ["laptop", "ap1"],
      facts: [{ label: "Protocol", value: "WPA3" }, { label: "Encryption", value: "SAE, stronger" }],
      detail: [
        { p: "Protected management frames stop attackers forging the frames that disconnect devices. WPA3 Enterprise adds an optional 192-bit mode for sensitive networks, and a companion feature, Enhanced Open, encrypts even open guest networks without a password." },
      ],
    },
    {
      title: "Personal",
      caption: "Personal mode gives everyone the same passphrase; in WPA2 it is called PSK, pre-shared key. It suits homes and the guest network here, GUEST-WIFI. But when someone leaves, the only way to lock them out is to change the passphrase on every device.",
      show: ["laptop", "ap1", "wlc"],
      highlight: ["ap1"],
      facts: [{ label: "Protocol", value: "Personal, PSK" }, { label: "Encryption", value: "one shared passphrase" }],
      detail: [
        { p: "Lesson 118 creates GUEST-WIFI on the controller with WPA2 Personal. The passphrase can be changed regularly and given to visitors on the day." },
      ],
    },
    {
      title: "Enterprise",
      caption: "Enterprise mode gives each user their own login, using 802.1X. The laptop is the supplicant, the access point or controller is the authenticator, and a RADIUS server checks the username and password or certificate. STAFF-WIFI uses Enterprise.",
      show: ["laptop", "ap1", "wlc", "radius"],
      highlight: ["radius"],
      flow: { from: "wlc", to: "radius", label: "is this user allowed?", tone: "request" },
      facts: [{ label: "Protocol", value: "Enterprise, 802.1X" }, { label: "Encryption", value: "a login per user" }],
      detail: [
        { p: "When an employee leaves, only their account is disabled. The messages between laptop and RADIUS server use EAP, the Extensible Authentication Protocol. Lesson 137 explains RADIUS; Cisco's RADIUS product is called ISE." },
      ],
    },
    {
      title: "WPS",
      caption: "WPS, Wi-Fi Protected Setup, lets people join by pressing a button or typing an eight-digit PIN instead of the passphrase. The PIN is checked in two halves, so an attacker needs only about eleven thousand guesses. WPS should be switched off.",
      show: ["ap1", "attacker"],
      highlight: ["attacker"],
      facts: [{ label: "Protocol", value: "WPS" }, { label: "Encryption", value: "PIN easily guessed" }],
      detail: [
        { p: "Once the PIN is found, the access point hands over the real passphrase, however long it is. Many home routers ship with WPS on; business access points usually do not offer it." },
        { warn: "For the exam: WEP uses RC4 and is broken; WPA added TKIP and is deprecated; WPA2 uses AES-CCMP; WPA3 adds SAE, which resists offline password guessing, and requires protected management frames. Personal mode uses a pre-shared key; Enterprise uses 802.1X with a RADIUS server. WPS is insecure and should be disabled." },
      ],
    },
  ],
};
