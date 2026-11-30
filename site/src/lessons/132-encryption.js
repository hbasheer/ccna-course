export default {
  id: "132-encryption",
  number: 132,
  title: "Encryption basics: keys, hashes and certificates",
  track: "Network security",
  summary: "Understand the building blocks behind HTTPS, VPNs, SSH and WPA2 with a padlock-and-key story: symmetric keys that lock and unlock, key pairs where anyone can lock but only one person can open, hashes that fingerprint data, signatures that prove who sent it, and certificates that tie a key to a name.",
  kind: "walkthrough",
  learn: [
    "What symmetric encryption is and its key-sharing problem",
    "How asymmetric key pairs work",
    "How the two are combined in practice",
    "What hashes are and what they are used for",
    "How digital signatures and certificates prove identity",
  ],
  intro: [
    { p: "Earlier lessons kept mentioning encryption: TLS in lesson 26, IPsec in lesson 105, WPA2 in lesson 117. They all use the same few building blocks. You do not need the mathematics, only what each block does and why it is used." },
    { p: "Think of sending a valuable box across town. You need a lock nobody else can open, a way to get the key to the other person safely, a seal that shows if the box was tampered with, and proof that the box really came from you. Here Alice's laptop talks to a bank's website." },
  ],
  diagram: {
    nodes: [
      { id: "alice", label: "Alice's laptop", kind: "laptop", x: 0, y: 360 },
      { id: "internet", label: "Internet", kind: "cloud", x: 560, y: 360 },
      { id: "bank", label: "Bank website", kind: "server", x: 1120, y: 360 },
      { id: "ca", label: "Certificate authority", kind: "service", x: 560, y: 0 },
    ],
    links: [
      { from: "alice", to: "internet", medium: "wireless" },
      { from: "internet", to: "bank", medium: "fiber" },
      { from: "ca", to: "bank", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "Symmetric",
      caption: "Symmetric encryption uses one secret key for both locking and unlocking, like an ordinary padlock with a single key. It is very fast, so it protects almost all real data. AES is the standard symmetric cipher today.",
      show: ["alice", "internet", "bank"],
      highlight: ["alice", "bank"],
      facts: [{ label: "Tool", value: "symmetric key" }, { label: "Gives", value: "fast confidentiality" }],
      detail: [
        { p: "The weakness is the key itself: both sides need the same secret, and sending it across the internet in the open would let anyone copy it. Somehow the key must be shared without being exposed." },
      ],
    },
    {
      title: "Key pairs",
      caption: "Asymmetric encryption uses a pair of keys made together. The public key can be given to anyone and only locks; the private key is kept secret and is the only one that unlocks. Anyone can send the bank a locked box; only the bank can open it.",
      show: ["alice", "internet", "bank"],
      highlight: ["bank"],
      facts: [{ label: "Tool", value: "public and private keys" }, { label: "Gives", value: "no shared secret needed" }],
      detail: [
        { p: "Think of a padlock anyone can snap shut but only one key opens: the bank hands out open padlocks freely and keeps the key. RSA and elliptic curve cryptography are common asymmetric methods. They are much slower than symmetric ciphers." },
      ],
    },
    {
      title: "Together",
      caption: "Real protocols combine both. When Alice connects, her laptop and the bank use asymmetric methods, or a Diffie-Hellman exchange from lesson 105, to agree a fresh symmetric session key without ever sending it in the open. Then fast symmetric encryption protects the actual data.",
      show: ["alice", "internet", "bank"],
      highlight: ["alice", "bank"],
      flow: { from: "alice", to: "bank", label: "agree a session key, then AES", tone: "request" },
      facts: [{ label: "Tool", value: "hybrid" }, { label: "Gives", value: "safe key, fast data" }],
      detail: [
        { p: "TLS, SSH, IPsec and WPA3 all work this way: slow, clever methods to agree a key, fast ones to use it. Each session gets a new key, so breaking one session does not expose the others." },
      ],
    },
    {
      title: "Hashes",
      caption: "A hash function turns any data into a short fixed-length fingerprint. The same input always gives the same hash, the slightest change gives a completely different one, and the original cannot be worked out from the hash. SHA-256 is a common example.",
      show: ["alice", "bank"],
      highlight: ["alice"],
      facts: [{ label: "Tool", value: "hash" }, { label: "Gives", value: "integrity, fingerprints" }],
      detail: [
        { code: "SHA-256 of \"hello\"   2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824\nSHA-256 of \"Hello\"   185f8db32271fe25f561a6fc938b2e264306ec304eda518007d1764826381969", lang: "text" },
        { p: "One capital letter changes the whole fingerprint. Hashes check that files arrived intact, as with verify /md5 in lesson 102, which catches accidental damage, and store passwords safely, as lesson 134 shows. Older hashes such as MD5 are no longer trusted for security." },
      ],
    },
    {
      title: "Signatures",
      caption: "A digital signature proves who sent something and that it was not changed. The bank hashes a message and encrypts the hash with its private key. Alice decrypts it with the bank's public key and compares it with her own hash of the message: if they match, it is genuine.",
      show: ["alice", "internet", "bank"],
      highlight: ["bank"],
      flow: { from: "bank", to: "alice", label: "message plus signature", tone: "response" },
      facts: [{ label: "Tool", value: "digital signature" }, { label: "Gives", value: "authenticity, integrity" }],
      detail: [
        { p: "Only the holder of the private key could have made the signature, so it proves the sender's identity; any change to the message would change its hash, so it proves integrity. Software updates are signed the same way." },
      ],
    },
    {
      title: "Certificates",
      caption: "How does Alice know the public key really belongs to her bank? A certificate binds a public key to a name, such as the bank's domain, and is signed by a certificate authority, a CA, that Alice's browser already trusts. That is what the padlock in the address bar checks.",
      show: ["alice", "internet", "bank", "ca"],
      highlight: ["ca"],
      flow: { from: "ca", to: "bank", label: "signs the bank's certificate", tone: "response" },
      facts: [{ label: "Tool", value: "certificate" }, { label: "Gives", value: "key belongs to this name" }],
      detail: [
        { p: "Browsers and operating systems ship with a list of trusted CAs. A self-signed certificate, like the one on the controller in lesson 118, is not vouched for by any CA, which is why browsers warn about it." },
        { warn: "Key points: symmetric encryption uses one shared key and is fast, for example AES; asymmetric encryption uses a public and private key pair, for example RSA. Protocols use asymmetric methods or Diffie-Hellman to agree a symmetric key. Hashes give fixed-length fingerprints for integrity; signatures prove the sender; certificates, signed by a CA, bind a public key to a name." },
      ],
    },
  ],
};
