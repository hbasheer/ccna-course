export default {
  id: "26-tls",
  number: 26,
  title: "SSL and TLS: what the padlock means",
  track: "Core protocols",
  summary: "Follow the TLS handshake between a browser and a web server, see how a certificate and a chain of trust prove who the server is, then click the padlock on a real site and read its certificate.",
  kind: "exercise",
  learn: [
    "The two promises behind the padlock, and the one it does not make",
    "How SSL and TLS are related, and which versions are used today",
    "The main steps of the TLS handshake",
    "What a certificate contains and how the chain of trust works",
    "What certificate warnings mean and when to stop",
    "How to read a website's certificate in your browser",
  ],
  intro: [
    { p: "Lesson 25 said HTTPS is HTTP inside an encrypted TLS connection. TLS, short for Transport Layer Security, is what puts the padlock, or a similar icon, next to the web address." },
    { p: "Think of a sealed envelope handed over by a courier who shows an ID card issued by a government office you trust. The seal keeps the letter private; the ID card proves who sent it. TLS gives you both." },
  ],
  diagram: {
    nodes: [
      { id: "browser", label: "Your browser", kind: "browser", x: 0, y: 0 },
      { id: "internet", label: "Internet", kind: "cloud", x: 640, y: 320 },
      { id: "server", label: "www.example.com", kind: "server", x: 1280, y: 0 },
      { id: "ca", label: "Certificate authority", kind: "server", x: 1280, y: 640 },
    ],
    links: [
      { from: "browser", to: "internet", medium: "wireless" },
      { from: "internet", to: "server", medium: "fiber" },
      { from: "internet", to: "ca", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "The padlock",
      caption: "The padlock makes two promises: nobody in between can read or change what you send and receive, and the server really is www.example.com. It does not promise that the site is honest.",
      show: ["browser", "internet", "server"],
      highlight: ["browser", "server"],
      facts: [{ label: "Part", value: "padlock" }, { label: "Meaning", value: "private and proven" }],
      detail: [
        { p: "A fake shopping site can have a perfect padlock for its own fake name. The padlock proves you are talking to the name in the address bar, so always check that the name is the one you meant." },
        { p: "Some browsers now show a neutral settings icon instead of a padlock, because a secure connection is the normal case. Clicking it opens the same details." },
      ],
    },
    {
      title: "SSL and TLS",
      caption: "SSL was the first version, from the 1990s. It was improved and renamed TLS. Every SSL version and the early TLS versions are now broken and switched off. Today's sites use TLS 1.2 and TLS 1.3.",
      show: ["browser", "server"],
      highlight: ["browser", "server"],
      facts: [{ label: "Part", value: "TLS 1.2, 1.3" }, { label: "Meaning", value: "SSL is retired" }],
      detail: [
        { p: "People still say SSL certificate or SSL connection out of habit; they almost always mean TLS. TLS sits between TCP and HTTP, so it is often placed at layers 5 and 6, as lesson 21 showed." },
      ],
    },
    {
      title: "Hello",
      caption: "After the TCP handshake from lesson 23, the browser sends a ClientHello: the TLS versions and encryption methods it supports, a random number, and the name of the site it wants.",
      show: ["browser", "internet", "server"],
      highlight: ["browser"],
      flow: { from: "browser", to: "server", label: "ClientHello", tone: "request" },
      facts: [{ label: "Part", value: "ClientHello" }, { label: "Meaning", value: "here is what I support" }],
      detail: [
        { p: "A set of encryption methods is called a cipher suite. Sending the site's name, called SNI, lets one server with one IP address host many HTTPS sites and pick the right certificate." },
      ],
      http: {
        request: "TLS ClientHello\n  versions: [[1.3, 1.2]]\n  cipher suites: TLS_AES_128_GCM_SHA256, ...\n  server name: [[www.example.com]]\n  key share: 0x9d41...",
        note: "The browser opens the handshake",
      },
    },
    {
      title: "Certificate",
      caption: "The server answers with a ServerHello, choosing one version and one cipher suite, and sends its certificate: a signed document saying this key belongs to www.example.com.",
      show: ["browser", "internet", "server"],
      highlight: ["server"],
      flow: { from: "server", to: "browser", label: "certificate", tone: "response" },
      facts: [{ label: "Part", value: "certificate" }, { label: "Meaning", value: "proof of name" }],
      detail: [
        { p: "A certificate holds the site's name, or several names, the dates it is valid, the server's public key, and the signature of the organisation that issued it. With TLS 1.3 the whole handshake takes one round trip." },
      ],
      http: {
        response: "TLS ServerHello\n  version: [[1.3]]\n  cipher suite: TLS_AES_128_GCM_SHA256\nCertificate\n  subject: [[www.example.com]]\n  issuer:  Example Intermediate CA\n  valid:   2026-09-01 to 2027-03-20",
        note: "The server picks the settings and shows its ID",
      },
    },
    {
      title: "Trust chain",
      caption: "Certificates are issued by certificate authorities, or CAs. Your device ships with a list of trusted root CAs. A root CA signs an intermediate CA, and the intermediate signs the site's certificate.",
      show: ["browser", "internet", "server", "ca"],
      highlight: ["ca"],
      facts: [{ label: "Part", value: "chain of trust" }, { label: "Meaning", value: "root, intermediate, site" }],
      detail: [
        { p: "The browser checks each signature in the chain until it reaches a root it already trusts. If the chain is complete, the name matches the address bar and the dates are valid, the certificate is accepted. This list of roots is called the trust store, and your operating system or browser keeps it up to date." },
        { p: "Before issuing a certificate, the CA checks that the requester really controls the site name, for example by asking them to place a file on it. Some CAs, such as Let's Encrypt, issue certificates free and automatically." },
      ],
    },
    {
      title: "Shared key",
      caption: "Each side put a special number, called a key share, in its hello. From these, the browser and server each work out the same secret key, without ever sending it. From now on, all HTTP is encrypted with that key.",
      show: ["browser", "internet", "server"],
      highlight: ["browser", "server"],
      flow: { from: "browser", to: "server", label: "encrypted HTTP", tone: "request" },
      facts: [{ label: "Part", value: "session key" }, { label: "Meaning", value: "fast encryption" }],
      detail: [
        { p: "This trick is called a key exchange. An eavesdropper who sees both key shares still cannot work out the secret. The shared key is then used for symmetric encryption, where the same key locks and unlocks, which is very fast. Lesson 132 explains keys, hashes and certificates in more depth." },
        { p: "Each connection gets a fresh key, so even if a server's long-term key were stolen later, recorded old conversations stay locked." },
      ],
    },
    {
      title: "Warnings",
      caption: "If a check fails, the browser shows a full-page warning instead of the site: the certificate has expired, it is for a different name, or it was not issued by a trusted CA.",
      show: ["browser", "internet", "server"],
      highlight: ["browser"],
      facts: [{ label: "Part", value: "warning" }, { label: "Meaning", value: "a check failed" }],
      detail: [
        { p: "On a real website, such as your bank or email, stop and do not continue: someone may be pretending to be that site. The common exception is a device on your own network, such as your home router from lesson 19, which signs its own certificate. That is called self-signed, and the browser cannot check it." },
        { warn: "Never type a password or card number on a page where you clicked past a certificate warning." },
      ],
    },
    {
      title: "Your turn",
      caption: "Open https://www.example.com or any site you use, and click the padlock or the settings icon to the left of the address. Then open the certificate details.",
      show: ["browser", "server"],
      highlight: ["browser"],
      facts: [{ label: "Part", value: "your browser" }, { label: "Meaning", value: "read the certificate" }],
      detail: [
        { p: "Chrome and Edge: click the icon, choose Connection is secure, then Certificate is valid. Firefox: click the padlock, choose Connection secure, then More information, then View Certificate. Safari: click the padlock, then Show Certificate." },
        { p: "Nothing here changes any setting; you are only reading the certificate." },
      ],
    },
    {
      title: "Read it",
      caption: "Find three things: who the certificate was issued to, who issued it, and the dates it is valid. Then look for the chain, usually two or three certificates from the site up to a root.",
      show: ["browser", "server", "ca"],
      highlight: ["server", "ca"],
      facts: [{ label: "Part", value: "your browser" }, { label: "Meaning", value: "read the certificate" }],
      detail: [
        { p: "Issued to, also called the subject or common name, should match the site. Larger sites list many names under Subject Alternative Names. Issued by names the intermediate CA. The validity is usually a few months; the longest allowed today is about 200 days, and it is getting shorter, which is why certificates are renewed automatically." },
      ],
    },
  ],
  checklist: [
    { id: "promises", text: "Say the two things the padlock promises, and the one thing it does not." },
    { id: "versions", text: "Explain the relationship between SSL and TLS, and name the TLS versions used today." },
    { id: "cert", text: "Open a website's certificate in your browser and find who it was issued to, who issued it and its valid dates." },
    { id: "chain", text: "Find the certificate chain and say which certificate is the root." },
    { id: "warning", text: "Say what you should do if your bank's website shows a certificate warning, and why." },
  ],
};
