export default {
  id: "182-certifications",
  number: 182,
  title: "Certifications: CCNA, CCNP, Network+, Security+ and cloud",
  track: "Where next",
  summary: "See where this course can take you. Compare Cisco's CCNA, CCNP and CCIE, the vendor-neutral CompTIA Network+ and Security+, and the networking certifications of the big cloud providers, and map each track of this course to the certifications it prepares you for.",
  kind: "walkthrough",
  learn: [
    "What certifications prove and why employers ask for them",
    "Where CCNA sits among Cisco's certifications",
    "What CompTIA Network+ and Security+ cover",
    "Which cloud networking certifications exist",
    "Which tracks of this course lead to which certification",
  ],
  intro: [
    { p: "You have now worked through the whole of networking, from binary in lesson 1 to monitoring platforms in lesson 181. A certification turns that knowledge into something an employer can check quickly. This lesson maps the main options; lesson 183 focuses on sitting the CCNA itself." },
    { p: "Think of a driving licence. Knowing how to drive matters most, but the licence is what lets others trust that you can, and there are further licences for lorries and buses. Here the course's tracks are laid alongside the certifications they lead to." },
  ],
  diagram: {
    nodes: [
      { id: "course", label: "This course", kind: "laptop", x: 0, y: 360 },
      { id: "comptia", label: "Network+ and Security+", kind: "service", x: 480, y: 0 },
      { id: "ccna", label: "CCNA", kind: "router", x: 480, y: 360 },
      { id: "cloud", label: "Cloud networking", kind: "cloud", x: 480, y: 720 },
      { id: "ccnp", label: "CCNP, then CCIE", kind: "l3switch", x: 960, y: 360 },
    ],
    links: [
      { from: "course", to: "comptia", medium: "copper" },
      { from: "course", to: "ccna", medium: "copper" },
      { from: "course", to: "cloud", medium: "copper" },
      { from: "ccna", to: "ccnp", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "Why",
      caption: "A certification is an exam set by a vendor or an independent body that proves a known level of knowledge. Employers use them to filter applications and to show customers their staff are qualified. They do not replace experience, but they open doors to the first job.",
      show: ["course", "comptia", "ccna", "cloud"],
      highlight: ["course"],
      facts: [{ label: "Certification", value: "why certify" }, { label: "Covers", value: "proof of knowledge" }],
      detail: [
        { p: "Most certifications expire after about three years, renewed by passing a newer exam or earning continuing education credits, so they also show that knowledge is current." },
      ],
    },
    {
      title: "CCNA",
      caption: "CCNA, Cisco Certified Network Associate, is the most widely recognised entry-level networking certification. One exam, 200-301, covers fundamentals, access, IP connectivity, IP services, security and automation: almost every track of this course.",
      show: ["course", "ccna"],
      highlight: ["ccna"],
      flow: { from: "course", to: "ccna", label: "most tracks map here", tone: "request" },
      facts: [{ label: "Certification", value: "CCNA" }, { label: "Covers", value: "the whole of this course" }],
      detail: [
        { p: "This course was planned against the CCNA exam topics, both the current version and the next one; the For the exam notes at the end of lessons mark what the exam expects. Lesson 183 explains the exam in detail." },
      ],
    },
    {
      title: "CCNP",
      caption: "Above CCNA come CCNP, the professional level, and CCIE, the expert level. CCNP Enterprise needs a core exam on campus networks, routing, wireless, security and automation, plus one specialist exam of your choice. CCIE adds a day-long practical lab exam.",
      show: ["ccna", "ccnp"],
      highlight: ["ccnp"],
      facts: [{ label: "Certification", value: "CCNP and CCIE" }, { label: "Covers", value: "deeper and wider" }],
      detail: [
        { p: "CCNP goes much deeper into OSPF, BGP, SD-Access and SD-WAN from lessons 72 to 82 and 165 to 166. Cisco also has professional tracks for security, data centres, service providers and automation." },
      ],
    },
    {
      title: "CompTIA",
      caption: "CompTIA Network+ is a vendor-neutral networking certification: the same fundamentals as CCNA, without Cisco commands. Security+ covers security more broadly than CCNA does: threats, cryptography, identity, risk and incident response, building on lessons 129 to 147.",
      show: ["course", "comptia"],
      highlight: ["comptia"],
      facts: [{ label: "Certification", value: "Network+, Security+" }, { label: "Covers", value: "vendor-neutral" }],
      detail: [
        { p: "Security+ is often required for security and government jobs. Many people take Network+ or CCNA first, then Security+, because security assumes networking knowledge." },
      ],
    },
    {
      title: "Cloud",
      caption: "Each big cloud provider from lesson 162 has its own networking certification: AWS Certified Advanced Networking, Microsoft's Azure Network Engineer Associate and Google's Professional Cloud Network Engineer. They build on lessons 158 to 162 and assume a provider's general foundation certification or experience.",
      show: ["course", "cloud"],
      highlight: ["cloud"],
      facts: [{ label: "Certification", value: "cloud networking" }, { label: "Covers", value: "AWS, Azure, Google Cloud" }],
      detail: [
        { p: "Cloud certifications are worth more when combined with CCNA-level knowledge: VPNs, BGP, subnetting and DNS work the same way in the cloud, as this course showed." },
      ],
    },
    {
      title: "Map",
      caption: "Choose by the job you want. For network engineering, CCNA then CCNP. For a vendor-neutral start or help desk work, Network+. For security, add Security+. For cloud roles, add a provider's networking certification. The table maps this course's tracks to each.",
      show: ["course", "comptia", "ccna", "cloud", "ccnp"],
      highlight: ["course"],
      facts: [{ label: "Certification", value: "your path" }, { label: "Covers", value: "tracks to exams" }],
      detail: [
        { code: "tracks                         certification\nlessons 1 to 128               CCNA, Network+\nlessons 129 to 147             CCNA, Security+\nlessons 148 to 157             CCNA, Network+\nlessons 158 to 162             cloud networking\nlessons 163 to 175             CCNA, automation tracks\nlessons 176 to 181             CCNA, Network+", lang: "text" },
        { warn: "Key points: CCNA is the main entry-level networking certification, followed by CCNP and CCIE. CompTIA Network+ is vendor-neutral networking and Security+ broader security. AWS, Azure and Google Cloud each offer networking certifications. Pick the certification that matches the job you want, and keep it current." },
      ],
    },
  ],
};
