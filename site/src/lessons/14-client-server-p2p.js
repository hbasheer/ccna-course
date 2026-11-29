export default {
  id: "14-client-server-p2p",
  number: 14,
  title: "Client-server and peer-to-peer networks",
  track: "What are networks",
  summary: "Compare a network built around a central server with one where every computer shares directly with the others, and see the strengths and weak spots of each.",
  kind: "walkthrough",
  learn: [
    "How a client-server network is organised",
    "How a peer-to-peer network is organised",
    "The strengths and weak spots of each",
    "Where you meet each one in everyday life",
  ],
  intro: [
    { p: "Lesson 5 showed that client and server are roles in a conversation. A whole network can be organised around those roles in two different ways." },
    { p: "Picture a shop with a till, where everyone goes to one counter, and a group of friends handing things directly to each other. Those are the two styles this lesson compares." },
  ],
  diagram: {
    nodes: [
      { id: "c1", label: "Laptop", kind: "laptop", x: 0, y: 0 },
      { id: "c2", label: "Desk computer", kind: "pc", x: 0, y: 320 },
      { id: "server", label: "Server", kind: "server", x: 360, y: 160 },
      { id: "p1", label: "Friend A", kind: "laptop", x: 760, y: 0 },
      { id: "p2", label: "Friend B", kind: "laptop", x: 1120, y: 0 },
      { id: "p3", label: "Friend C", kind: "pc", x: 940, y: 320 },
    ],
    links: [
      { from: "c1", to: "server", medium: "copper" },
      { from: "c2", to: "server", medium: "copper" },
      { from: "p1", to: "p2", medium: "wireless" },
      { from: "p2", to: "p3", medium: "wireless" },
      { from: "p1", to: "p3", medium: "wireless" },
    ],
  },
  steps: [
    {
      title: "Two styles",
      caption: "On the left, two computers rely on one server. On the right, three friends' computers share directly with each other, with nobody in charge. The lines show who talks to whom, not the exact cables.",
      show: ["c1", "c2", "server", "p1", "p2", "p3"],
      highlight: [],
      facts: [{ label: "Style", value: "two styles" }, { label: "Point", value: "who serves whom" }],
      detail: [
        { p: "A diagram that shows who talks to whom, rather than every cable and switch, is called a logical diagram. Both groups here would still use switches or Wi-Fi underneath; that part is left out so the idea is clear." },
      ],
    },
    {
      title: "Client-server",
      caption: "In a client-server network, the important files and services live on a central server. Every other computer is a client that asks the server for what it needs.",
      show: ["c1", "c2", "server"],
      highlight: ["server"],
      flow: { from: "c1", to: "server", label: "open the shared report", tone: "request" },
      facts: [{ label: "Style", value: "client-server" }, { label: "Point", value: "one central server" }],
      detail: [
        { p: "Most businesses work this way. Staff save files to a file server, read email from an email server and sign in through a server that checks their password. Websites work this way too, with your browser as one of millions of clients." },
      ],
    },
    {
      title: "Server pluses",
      caption: "Everything important is in one place, so it is easy to manage. One server to back up, one place to set who may open which file, and one list of user names and passwords.",
      show: ["c1", "c2", "server"],
      highlight: ["server"],
      flow: { from: "server", to: "c2", label: "the report", tone: "response" },
      facts: [{ label: "Style", value: "client-server" }, { label: "Point", value: "easy to manage" }],
      detail: [
        { p: "When someone leaves the company, an administrator removes one account on the server and that person loses access everywhere at once. When a laptop is lost, the files are still safe on the server." },
        { p: "Servers can also be made very powerful and reliable, with spare power supplies and disks, because only a few of them are needed." },
      ],
    },
    {
      title: "Server minuses",
      caption: "Everything depends on the server. If it fails, nobody can work. If too many clients ask at once, it slows down for everyone. And it costs money to buy, run and look after.",
      show: ["c1", "c2", "server"],
      highlight: ["server"],
      facts: [{ label: "Style", value: "client-server" }, { label: "Point", value: "one point of failure" }],
      detail: [
        { p: "A part whose failure stops everything is called a single point of failure. Businesses reduce the risk with a second server ready to take over, which costs more again. Lesson 123 covers designing out single points of failure." },
      ],
    },
    {
      title: "Peer-to-peer",
      caption: "In a peer-to-peer network, every computer is equal. Each one can share its own files and use the others' files, acting as client and server at the same time. Peer means an equal.",
      show: ["p1", "p2", "p3"],
      highlight: ["p1", "p2", "p3"],
      flow: { from: "p1", to: "p2", label: "here are my photos", tone: "request" },
      facts: [{ label: "Style", value: "peer-to-peer" }, { label: "Point", value: "everyone serves" }],
      detail: [
        { p: "Peer-to-peer is often shortened to P2P. Sharing a folder between two home computers, sending a file to a nearby phone, and some file-sharing apps all work this way." },
      ],
    },
    {
      title: "Peer pluses",
      caption: "No separate server to buy or look after, and nothing central to fail: if Friend B switches off, A and C can still share with each other. It is quick to set up for a few computers.",
      show: ["p1", "p2", "p3"],
      highlight: ["p1", "p3"],
      flow: { from: "p3", to: "p1", label: "still sharing", tone: "response" },
      facts: [{ label: "Style", value: "peer-to-peer" }, { label: "Point", value: "nothing central" }],
      detail: [
        { p: "Some large P2P systems get faster as more people join, because every new peer also shares what it has. A popular download can come in pieces from hundreds of peers at once instead of from one busy server." },
      ],
    },
    {
      title: "Peer minuses",
      caption: "Each computer manages its own sharing, users and passwords, so a P2P network gets messy and hard to secure as it grows. Files are scattered, and when a peer is switched off, its files are gone.",
      show: ["p1", "p2", "p3"],
      highlight: ["p2"],
      facts: [{ label: "Style", value: "peer-to-peer" }, { label: "Point", value: "hard to manage" }],
      detail: [
        { p: "With ten computers, giving a new person access means changing settings on ten computers. Backups have to happen on each one. Nobody has a full picture of who can open what, which is a security risk." },
      ],
    },
    {
      title: "Real life",
      caption: "Most networks mix the two. Peer-to-peer suits a handful of devices and direct sharing. Client-server suits most larger networks, and anything that needs central control, backups and security.",
      show: ["c1", "c2", "server", "p1", "p2", "p3"],
      highlight: ["server", "p1"],
      facts: [{ label: "Style", value: "both" }, { label: "Point", value: "pick by size" }],
      detail: [
        { p: "A video call often uses both: a server introduces the two callers, then the call itself may flow directly between them to cut delay. Online games and messaging apps make similar choices." },
        { try: "Think of how you share photos with friends. Sending them through a messaging app uses that app's servers. Sending them straight to a nearby phone uses a direct, peer-to-peer link." },
      ],
    },
  ],
};
