export default {
  id: "21-osi-upper",
  number: 21,
  title: "The OSI model, part 2: layers 4 to 7",
  track: "Network models",
  summary: "Climb the top four floors of the OSI building: transport with its ports and reliability, sessions, formats and encryption, and the application protocols programs speak. Then see all seven layers in one web request.",
  kind: "walkthrough",
  learn: [
    "What the transport, session, presentation and application layers do",
    "Why the top layers matter mostly to the devices at each end",
    "Why a web browser is not itself a layer 7 thing, but HTTP is",
    "How all seven layers work together in one web request",
    "The unit at every layer, from bits to data",
  ],
  intro: [
    { p: "Lesson 20 covered the ground floors of the building, which move data across the network. The top four floors are where the letter is written, sealed and addressed to the right person inside the destination building." },
    { p: "These layers live mostly on the devices at each end, such as your laptop and the web server. The switches and routers in between usually never look at them." },
  ],
  diagram: {
    nodes: [
      { id: "laptop", label: "Laptop", kind: "laptop", x: 0, y: 0 },
      { id: "switch", label: "Switch", kind: "switch", x: 320, y: 320 },
      { id: "router", label: "Router", kind: "router", x: 640, y: 0 },
      { id: "internet", label: "Internet", kind: "cloud", x: 960, y: 320 },
      { id: "server", label: "Web server", kind: "server", x: 1280, y: 0 },
    ],
    links: [
      { from: "laptop", to: "switch", medium: "copper" },
      { from: "switch", to: "router", medium: "copper" },
      { from: "router", to: "internet", medium: "fiber" },
      { from: "internet", to: "server", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "Top floors",
      caption: "Layers 4 to 7 run on the laptop and the web server. The switch and router in between carry the data without reading these layers. They only matter where the data starts and ends.",
      show: ["laptop", "switch", "router", "internet", "server"],
      highlight: ["laptop", "server"],
      facts: [{ label: "Layer", value: "4 to 7" }, { label: "Unit", value: "segments and data" }],
      detail: [
        { p: "Some devices in the middle do look higher up on purpose. A firewall reads port numbers at layer 4, and a next-generation firewall reads all the way to layer 7 to recognise apps, as lesson 18 described." },
      ],
    },
    {
      title: "Layer 4",
      caption: "Layer 4, the transport layer, delivers data to the right program using port numbers. It cuts data into numbered pieces called segments, and can resend lost pieces so nothing goes missing.",
      show: ["laptop", "server"],
      highlight: ["laptop", "server"],
      flow: { from: "laptop", to: "server", label: "to port 443", tone: "request" },
      facts: [{ label: "Layer", value: "4 transport" }, { label: "Unit", value: "segment" }],
      detail: [
        { p: "Ports and sockets came in lesson 10. The two main transport protocols are TCP, which is careful and resends what is lost, and UDP, which is quick and does not check. Lessons 23 and 24 cover each one. A UDP piece is usually called a datagram rather than a segment." },
        { p: "Layer 3 gets data to the right computer; layer 4 gets it to the right program on that computer." },
      ],
    },
    {
      title: "Layer 5",
      caption: "Layer 5, the session layer, opens, keeps and closes a conversation between two programs. Think of a phone call: dialling, staying connected while you talk, and hanging up.",
      show: ["laptop", "server"],
      highlight: ["laptop", "server"],
      facts: [{ label: "Layer", value: "5 session" }, { label: "Unit", value: "data" }],
      detail: [
        { p: "A session can also set checkpoints, so a long download that is cut off can carry on from the last checkpoint instead of starting again. In today's internet, few protocols live purely at layer 5; programs and protocols such as TLS handle sessions themselves." },
      ],
    },
    {
      title: "Layer 6",
      caption: "Layer 6, the presentation layer, makes sure both ends understand the data the same way. It covers how text and pictures are written as bits, compression, and encryption.",
      show: ["laptop", "server"],
      highlight: ["laptop", "server"],
      facts: [{ label: "Layer", value: "6 presentation" }, { label: "Unit", value: "data" }],
      detail: [
        { p: "Text is stored as numbers, using an agreed table called a character encoding. Today that is usually UTF-8, which has numbers for Arabic, English and almost every other script, so a page written in one country displays correctly in another. Picture formats such as JPEG and PNG are layer 6 ideas too." },
        { p: "Encryption, scrambling data so only the other end can read it, is often placed at layer 6. Lesson 26 shows the encryption behind the padlock in your browser." },
      ],
    },
    {
      title: "Layer 7",
      caption: "Layer 7, the application layer, holds the protocols programs use to talk over the network, such as HTTP for the web, DNS for names, and SMTP for email. It is the top floor, closest to you.",
      show: ["laptop", "server"],
      highlight: ["laptop", "server"],
      flow: { from: "laptop", to: "server", label: "HTTP request", tone: "request" },
      facts: [{ label: "Layer", value: "7 application" }, { label: "Unit", value: "data" }],
      detail: [
        { p: "Layer 7 is not the program itself. Your browser is a program; HTTP, the language it uses with web servers, is the layer 7 protocol. The rest of this track covers the most important layer 7 protocols one by one, starting with HTTP in lesson 25." },
      ],
    },
    {
      title: "All seven",
      caption: "Opening a secure web page uses every layer. HTTP asks for the page, TLS encrypts it, TCP sends it to port 443, IP addresses it to the server, Ethernet carries it to the router, and signals cross the cable.",
      show: ["laptop", "switch"],
      highlight: ["laptop"],
      flow: { from: "laptop", to: "switch", label: "all seven layers", tone: "request" },
      facts: [{ label: "Layer", value: "1 to 7" }, { label: "Unit", value: "all of them" }],
      detail: [
        { p: "Each line below is one layer, from the top. The laptop builds them in this order, top to bottom, and the bottom layer sends the result onto the cable. TLS is shown at layers 5 and 6 because it sets up the secure session and encrypts the data." },
      ],
      http: {
        request: "7  HTTP      GET / HTTP/1.1\n6  TLS       0x8f3a...e21c\n5  TLS       session 7b2d\n4  TCP       52144 > [[443]]\n3  IP        192.168.1.23 > [[203.0.113.10]]\n2  Ethernet  02:00:5e:10:00:0a > 02:00:5e:10:00:01\n1  0110100101001110...",
        note: "One request, seven layers, built top to bottom",
      },
    },
    {
      title: "Peers",
      caption: "At the web server, the layers work upwards. From layer 3 up, each layer reads what its partner layer on the laptop added, removes it, and passes the rest up. Layer 4 sees port 443 and hands the data to the web server program.",
      show: ["laptop", "switch", "router", "internet", "server"],
      highlight: ["server"],
      flow: { from: "internet", to: "server", label: "up the layers", tone: "request" },
      facts: [{ label: "Layer", value: "1 to 7" }, { label: "Unit", value: "all of them" }],
      detail: [
        { p: "It is as if each floor in one building writes a note only for the same floor in the other building. Layer 4 on the laptop talks to layer 4 on the server, layer 7 to layer 7, and neither cares how the floors below delivered the note. Layer 2 is the exception: the frame was rebuilt at every router on the way, so the server reads the one its own router wrote." },
      ],
    },
    {
      title: "In practice",
      caption: "Real programs rarely keep layers 5, 6 and 7 apart. A browser and TLS handle sessions, formats, encryption and HTTP together. That is why the model the internet actually uses merges them into one layer.",
      show: ["laptop", "server"],
      highlight: ["laptop", "server"],
      facts: [{ label: "Layer", value: "5 to 7" }, { label: "Unit", value: "data" }],
      detail: [
        { p: "OSI is a teaching and talking model; it describes what has to happen, not how every protocol is built. The TCP/IP model in lesson 22 is the one the internet runs on, and it has one application layer where OSI has three." },
      ],
    },
    {
      title: "Recap",
      caption: "Layer 4 delivers to the right program with ports, layer 5 manages the conversation, layer 6 handles formats and encryption, layer 7 holds the protocols programs use. Below them are layers 1 to 3 from lesson 20.",
      show: ["laptop", "switch", "router", "internet", "server"],
      highlight: ["laptop", "server"],
      facts: [{ label: "Layer", value: "1 to 7" }, { label: "Unit", value: "all of them" }],
      detail: [
        { warn: "Units by layer, for the exam: data at layers 5 to 7, segments at layer 4 (datagrams for UDP), packets at layer 3, frames at layer 2, bits at layer 1." },
        { warn: "Port numbers belong to layer 4, IP addresses to layer 3, and MAC addresses to layer 2. Questions often hide the layer by naming only the address." },
      ],
    },
  ],
};
