export default {
  id: "29-email",
  number: 29,
  title: "Email: SMTP, IMAP and POP3",
  track: "Core protocols",
  summary: "Follow one email as it leaves through SMTP, finds the right mail server with DNS, hops from server to server, waits in a mailbox, and is read on a phone through IMAP or POP3.",
  kind: "walkthrough",
  learn: [
    "How an email address names a mailbox and a domain",
    "How SMTP sends mail and passes it between servers",
    "How a mail server finds the recipient's server with DNS",
    "The difference between IMAP and POP3",
    "Which ports each protocol uses, and how email is protected",
  ],
  intro: [
    { p: "Email works like the post. You drop a letter at your local post office. It travels between sorting offices until it reaches the recipient's post office, where it waits in their box until they collect it. Nobody needs to be at home when the letter arrives." },
    { p: "Three protocols share the work. SMTP sends and carries mail. IMAP and POP3 collect it. In this lesson, Sam at example.com writes to Lina at example.net." },
  ],
  diagram: {
    nodes: [
      { id: "laptop", label: "Sam's laptop", kind: "laptop", x: 0, y: 0 },
      { id: "mail1", label: "example.com mail", kind: "server", x: 320, y: 320 },
      { id: "dns", label: "DNS server", kind: "server", x: 640, y: 0 },
      { id: "mail2", label: "example.net mail", kind: "server", x: 960, y: 320 },
      { id: "phone", label: "Lina's phone", kind: "phone", x: 1280, y: 0 },
    ],
    links: [
      { from: "laptop", to: "mail1", medium: "copper" },
      { from: "mail1", to: "dns", medium: "fiber" },
      { from: "mail1", to: "mail2", medium: "fiber" },
      { from: "mail2", to: "phone", medium: "wireless" },
    ],
  },
  steps: [
    {
      title: "The address",
      caption: "Sam writes to lina@example.net. The part before the @ names Lina's mailbox. The part after it names the domain, the organisation whose mail servers keep that mailbox.",
      show: ["laptop", "mail1", "dns", "mail2", "phone"],
      highlight: ["laptop", "phone"],
      facts: [{ label: "Protocol", value: "email" }, { label: "Port", value: "several" }],
      detail: [
        { p: "Neither Sam's laptop nor Lina's phone sends mail straight to the other. Each person has a mail server at their provider, and the servers do the travelling. That way a message can arrive while Lina's phone is switched off." },
      ],
    },
    {
      title: "Submit",
      caption: "Sam presses Send. The mail app hands the message to Sam's own mail server using SMTP, the Simple Mail Transfer Protocol, usually on port 587, after signing in and switching on encryption.",
      show: ["laptop", "mail1"],
      highlight: ["mail1"],
      flow: { from: "laptop", to: "mail1", label: "SMTP, port 587", tone: "request" },
      facts: [{ label: "Protocol", value: "SMTP" }, { label: "Port", value: "587" }],
      detail: [
        { p: "Handing a new message to your own server is called submission. Port 587 starts in plain text and then upgrades to TLS with a command called STARTTLS; port 465 uses TLS from the first moment. Either way, the password and the message are encrypted on the way." },
      ],
    },
    {
      title: "Find it",
      caption: "Sam's server must find example.net's mail server. It asks DNS for the domain's MX record, which names the server that accepts mail for it: mail.example.net.",
      show: ["mail1", "dns"],
      highlight: ["dns"],
      flow: { from: "mail1", to: "dns", label: "MX for example.net?", tone: "request" },
      facts: [{ label: "Protocol", value: "DNS" }, { label: "Port", value: "53" }],
      detail: [
        { p: "MX stands for mail exchanger. A domain can list several, with priority numbers, so if the main one is down, mail goes to a backup. Lesson 32 covers MX and the other DNS record types." },
      ],
      http: {
        request: "DNS: example.net MX?",
        response: "DNS: example.net MX 10 [[mail.example.net]]\n     mail.example.net A 198.51.100.25",
        note: "DNS names the mail server and its address",
      },
    },
    {
      title: "Relay",
      caption: "Sam's server connects to mail.example.net on port 25 and passes the message on with SMTP. Server-to-server delivery like this is called relaying.",
      show: ["mail1", "mail2"],
      highlight: ["mail1", "mail2"],
      flow: { from: "mail1", to: "mail2", label: "SMTP, port 25", tone: "request" },
      facts: [{ label: "Protocol", value: "SMTP" }, { label: "Port", value: "25" }],
      detail: [
        { p: "SMTP is a short conversation in plain words: who is sending, who it is for, then the message itself. Each reply starts with a number, much like HTTP status codes, where 250 means OK. Servers usually switch on TLS for this step too, when both sides support it." },
        { p: "A message can pass through several servers on its way, for example a spam filter, each one relaying it with SMTP." },
      ],
      http: {
        request: "EHLO mail.example.com\nMAIL FROM:<sam@example.com>\nRCPT TO:<[[lina@example.net]]>\nDATA\nSubject: Lunch on Thursday?",
        response: "250 mail.example.net\n250 OK\n250 OK\n354 Go ahead\n[[250 OK, queued]]",
        note: "SMTP between servers: sender, recipient, then the message",
      },
    },
    {
      title: "Mailbox",
      caption: "mail.example.net checks the message, for example for spam and viruses, and stores it in Lina's mailbox. It waits there until Lina's phone asks for new mail.",
      show: ["mail1", "mail2", "phone"],
      highlight: ["mail2"],
      facts: [{ label: "Protocol", value: "storage" }, { label: "Port", value: "none" }],
      detail: [
        { p: "This store-and-forward design is why email survives phones being off, laptops being closed and networks being slow. If the recipient's server is unreachable, the sending server keeps the message and tries again for hours or days before giving up and telling the sender." },
      ],
    },
    {
      title: "IMAP",
      caption: "Lina's phone collects mail with IMAP, the Internet Message Access Protocol, on port 993 with TLS. The messages stay on the server, so her laptop and phone always show the same mailbox.",
      show: ["mail2", "phone"],
      highlight: ["phone"],
      flow: { from: "phone", to: "mail2", label: "IMAP, port 993", tone: "request" },
      facts: [{ label: "Protocol", value: "IMAP" }, { label: "Port", value: "993" }],
      detail: [
        { p: "With IMAP, reading, deleting or moving a message into a folder on one device changes it on the server, and every other device sees the change. Plain IMAP uses port 143, but today almost all mail apps use the encrypted port 993." },
      ],
    },
    {
      title: "POP3",
      caption: "The older way to collect mail is POP3, the Post Office Protocol, on port 995 with TLS. It downloads messages to one device and usually deletes them from the server.",
      show: ["mail2", "phone"],
      highlight: ["phone"],
      flow: { from: "mail2", to: "phone", label: "POP3, port 995", tone: "response" },
      facts: [{ label: "Protocol", value: "POP3" }, { label: "Port", value: "995" }],
      detail: [
        { p: "POP3 suited the days of one computer per person and small server disks. Read a message on one device with POP3 and it may never appear on another. Plain POP3 uses port 110. IMAP has largely replaced it." },
      ],
    },
    {
      title: "Webmail",
      caption: "When you read mail in a web browser, your browser talks HTTPS to the provider's website, not IMAP. Behind the scenes, the mail still travels between servers with SMTP.",
      show: ["laptop", "mail1", "dns", "mail2", "phone"],
      highlight: ["mail1", "mail2"],
      facts: [{ label: "Protocol", value: "HTTPS" }, { label: "Port", value: "443" }],
      detail: [
        { p: "Many phone mail apps from big providers also use their own methods over HTTPS instead of IMAP. Whatever the app does, mail between different organisations always crosses the internet with SMTP." },
      ],
    },
    {
      title: "Trust",
      caption: "SMTP was designed without proof of who the sender is, so anyone could claim to be sam@example.com. Today, receiving servers check DNS records called SPF, DKIM and DMARC to catch fakes.",
      show: ["mail1", "dns", "mail2"],
      highlight: ["mail2"],
      facts: [{ label: "Protocol", value: "SPF, DKIM, DMARC" }, { label: "Port", value: "via DNS" }],
      detail: [
        { p: "SPF lists which servers may send for a domain, DKIM adds a signature that proves a message was not changed, and DMARC tells receivers what to do when those checks fail. They make faked mail much harder to deliver, but phishing still gets through, so check links before clicking." },
        { warn: "TLS protects each hop between servers, but each server can still read the message. Unless the message itself is encrypted, your provider can see your email." },
      ],
    },
  ],
};
