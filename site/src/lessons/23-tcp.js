export default {
  id: "23-tcp",
  number: 23,
  title: "TCP: reliable delivery and the three-way handshake",
  track: "Core protocols",
  summary: "Watch a laptop and a web server shake hands with SYN, SYN-ACK and ACK, swap numbered segments, recover a lost one, and say a polite goodbye with FIN.",
  kind: "walkthrough",
  learn: [
    "What it means for TCP to be connection-oriented and reliable",
    "How the three-way handshake opens a connection",
    "How sequence numbers and acknowledgements keep data complete and in order",
    "How TCP notices a lost segment and sends it again",
    "How windowing controls the pace, and how a connection closes",
  ],
  intro: [
    { p: "Imagine posting a long document one page at a time, and asking the receiver to confirm every page that arrives. If page 7 never gets confirmed, you send it again. Pages can arrive out of order and still be put back in place, because each one is numbered. That is TCP, the Transmission Control Protocol." },
    { p: "TCP works at the transport layer, layer 4, from lessons 21 and 22. Websites, email, file transfers and remote logins all use it, because for them every byte must arrive exactly right." },
  ],
  diagram: {
    nodes: [
      { id: "laptop", label: "Laptop", kind: "laptop", x: 0, y: 0 },
      { id: "internet", label: "Internet", kind: "cloud", x: 640, y: 320 },
      { id: "server", label: "Web server", kind: "server", x: 1280, y: 0 },
    ],
    links: [
      { from: "laptop", to: "internet", medium: "copper" },
      { from: "internet", to: "server", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "Connect first",
      caption: "Before sending any data, TCP sets up a connection: both sides agree to talk and get ready to track every piece. This is why TCP is called connection-oriented.",
      show: ["laptop", "internet", "server"],
      highlight: ["laptop", "server"],
      facts: [{ label: "Flags", value: "none yet" }, { label: "Numbers", value: "none yet" }],
      detail: [
        { p: "Every TCP segment carries small on-off markers called flags in its header. The three that matter most are SYN, short for synchronise, to start; ACK, short for acknowledge, to confirm; and FIN, short for finish, to end." },
        { p: "Each side also keeps a sequence number: a running count of the bytes it has sent. Real sequence numbers start at a random large value; this lesson uses small, round ones so they are easy to follow." },
      ],
    },
    {
      title: "SYN",
      caption: "The laptop sends a segment with the SYN flag to port 443 on the server: I would like to talk, and my bytes will be counted from 1000.",
      show: ["laptop", "internet", "server"],
      highlight: ["laptop"],
      flow: { from: "laptop", to: "server", label: "SYN", tone: "request" },
      facts: [{ label: "Flags", value: "SYN" }, { label: "Numbers", value: "seq 1000" }],
      detail: [
        { p: "The starting sequence number is chosen at random each time, so an old, delayed segment from an earlier connection cannot be mistaken for part of this one, and so outsiders cannot easily guess it." },
      ],
      http: {
        request: "TCP 52144 > 443\n  flags: [[SYN]]\n  seq:   1000",
        note: "Step 1 of the handshake",
      },
    },
    {
      title: "SYN-ACK",
      caption: "The server replies with both flags: ACK, I got your SYN and expect your byte 1001 next; and SYN, my own bytes will be counted from 5000.",
      show: ["laptop", "internet", "server"],
      highlight: ["server"],
      flow: { from: "server", to: "laptop", label: "SYN-ACK", tone: "response" },
      facts: [{ label: "Flags", value: "SYN, ACK" }, { label: "Numbers", value: "seq 5000, ack 1001" }],
      detail: [
        { p: "An acknowledgement number always names the next byte the sender expects to receive, not the last one it got. The SYN counts as one byte, so after seq 1000 the server expects 1001." },
        { p: "If nothing is listening on the port, the server answers with a segment flagged RST, for reset, instead: no conversation here." },
      ],
      http: {
        response: "TCP 443 > 52144\n  flags: [[SYN, ACK]]\n  seq:   5000\n  ack:   [[1001]]",
        note: "Step 2 of the handshake",
      },
    },
    {
      title: "ACK",
      caption: "The laptop confirms: ACK, I got your SYN and expect your byte 5001 next. The connection is now open. These three segments are the three-way handshake.",
      show: ["laptop", "internet", "server"],
      highlight: ["laptop", "server"],
      flow: { from: "laptop", to: "server", label: "ACK", tone: "request" },
      facts: [{ label: "Flags", value: "ACK" }, { label: "Numbers", value: "seq 1001, ack 5001" }],
      detail: [
        { p: "Each side has now told the other its starting number and heard it confirmed. The handshake costs one round trip before any data moves, which is one reason the latency from lesson 7 matters so much to how fast pages load." },
      ],
      http: {
        request: "TCP 52144 > 443\n  flags: [[ACK]]\n  seq:   1001\n  ack:   [[5001]]",
        note: "Step 3: connection established",
      },
    },
    {
      title: "Data",
      caption: "Now the data flows. The server sends the page in segments of up to about 1,460 bytes. Each segment's sequence number says where its bytes belong, and the laptop acknowledges what has arrived.",
      show: ["laptop", "internet", "server"],
      highlight: ["server"],
      flow: { from: "server", to: "laptop", label: "seq 5001, 6461, 7921", tone: "response" },
      facts: [{ label: "Flags", value: "ACK" }, { label: "Numbers", value: "seq 5001 to 9380" }],
      detail: [
        { p: "If segments arrive out of order, because they took different paths, the laptop uses the sequence numbers to put them back in the right order before handing the data to the browser." },
        { p: "The receiver does not have to acknowledge every single segment. One ACK can confirm everything up to a byte number, for example ack 9381 confirms all three segments here." },
      ],
    },
    {
      title: "Lost one",
      caption: "One segment is lost on the way. The laptop keeps acknowledging only up to the gap. The server notices the missing confirmation and sends that segment again. The browser never sees the gap.",
      show: ["laptop", "internet", "server"],
      highlight: ["server"],
      flow: { from: "server", to: "laptop", label: "seq 6461 again", tone: "response" },
      facts: [{ label: "Flags", value: "ACK" }, { label: "Numbers", value: "ack 6461 repeated" }],
      detail: [
        { p: "The server resends when a timer runs out without an acknowledgement, or sooner, when the laptop repeats the same ack number several times, which means one piece in the middle is missing. Resending lost data is what makes TCP reliable." },
        { p: "Each segment also has a checksum. A segment damaged on the way fails the check and is thrown away, so it is resent just like a lost one." },
      ],
    },
    {
      title: "Window",
      caption: "Each acknowledgement also carries a window size: how many bytes the receiver can take before the sender must wait for the next confirmation. A busy receiver shrinks it, and the sender slows down.",
      show: ["laptop", "internet", "server"],
      highlight: ["laptop"],
      flow: { from: "laptop", to: "server", label: "window 64240", tone: "request" },
      facts: [{ label: "Flags", value: "ACK" }, { label: "Numbers", value: "window 64240" }],
      detail: [
        { p: "Controlling the pace this way is called flow control, or windowing. TCP also slows itself down when segments start getting lost, because loss usually means a link on the way is full. That second idea is called congestion control." },
      ],
    },
    {
      title: "Goodbye",
      caption: "When finished, each side sends FIN and the other acknowledges it: four segments in all. Each direction closes on its own, so a side can finish sending while still receiving.",
      show: ["laptop", "internet", "server"],
      highlight: ["laptop", "server"],
      flow: { from: "laptop", to: "server", label: "FIN", tone: "request" },
      facts: [{ label: "Flags", value: "FIN, ACK" }, { label: "Numbers", value: "four segments" }],
      detail: [
        { p: "A connection can also be cut off at once with RST, for example when a program crashes or a firewall rejects a connection. Browsers often keep connections open for a while after a page loads, so the next request skips the handshake." },
      ],
    },
    {
      title: "Exam traps",
      caption: "What the CCNA exam asks about TCP.",
      show: ["laptop", "internet", "server"],
      highlight: ["laptop", "server"],
      facts: [{ label: "Flags", value: "SYN, ACK, FIN" }, { label: "Numbers", value: "exam facts" }],
      detail: [
        { warn: "TCP is connection-oriented and reliable: it uses a three-way handshake (SYN, SYN-ACK, ACK), sequence numbers, acknowledgements, retransmission of lost data, and flow control with windowing." },
        { warn: "TCP costs more than UDP: a 20-byte header or more, a handshake before any data, and waiting for acknowledgements. Lesson 24 compares the two side by side." },
        { warn: "Applications that use TCP include HTTP and HTTPS (80, 443), SSH (22), Telnet (23), FTP (20, 21) and SMTP (25)." },
      ],
    },
  ],
};
