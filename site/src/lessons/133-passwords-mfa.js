export default {
  id: "133-passwords-mfa",
  number: 133,
  title: "Password policy, MFA, certificates and biometrics",
  track: "Network security",
  summary: "Find out why length beats complexity, why reused passwords are dangerous, and what a sensible password policy contains. Then go beyond passwords: multifactor authentication with something you know, have and are, certificates that prove identity with a private key, biometrics, and passkeys.",
  kind: "walkthrough",
  learn: [
    "Why passwords fail and what makes one strong",
    "What a good password policy includes",
    "The three authentication factors and how MFA combines them",
    "How certificates and passkeys replace passwords",
    "What biometrics offer and where they fall short",
  ],
  intro: [
    { p: "Most attacks on accounts do not break encryption; they get the password. It is guessed, reused from another site, phished as in lesson 130, or leaked in a breach. Password policy and the alternatives to passwords decide how much an attacker can do with one stolen secret." },
    { p: "Think of a front door. A longer key with more teeth is harder to copy; using the same key for your home, car and office is asking for trouble; and a door that also needs a fingerprint or a badge stays shut even if someone steals the key. Here an employee signs in to the company's systems." },
  ],
  diagram: {
    nodes: [
      { id: "user", label: "Employee", kind: "laptop", x: 0, y: 360 },
      { id: "phone", label: "Phone with authenticator app", kind: "phone", x: 0, y: 0 },
      { id: "login", label: "Company sign-in", kind: "server", x: 640, y: 360 },
      { id: "attacker", label: "Attacker with a stolen password", kind: "attacker", x: 1280, y: 360 },
    ],
    links: [
      { from: "user", to: "login", medium: "wireless" },
      { from: "phone", to: "user", medium: "wireless" },
      { from: "attacker", to: "login", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "Length",
      caption: "Each extra character multiplies the guesses an attacker needs, so length matters most. Four random words, such as river lamp orbit cactus, are longer and easier to remember than a short jumble like P@ss1!, and far harder to crack.",
      show: ["user", "login", "attacker"],
      highlight: ["user"],
      facts: [{ label: "Measure", value: "length" }, { label: "Protects", value: "against guessing" }],
      detail: [
        { p: "Attackers try millions of guesses per second against stolen password hashes, starting with common passwords and words with predictable substitutions, such as @ for a. Complexity rules often just push people towards those predictable patterns." },
      ],
    },
    {
      title: "Policy",
      caption: "A sensible password policy asks for a minimum length, often at least 12 to 15 characters, blocks passwords known from breaches, locks or slows accounts after repeated failures, and does not force changes every few weeks unless a password may be compromised.",
      show: ["user", "login"],
      highlight: ["login"],
      facts: [{ label: "Measure", value: "password policy" }, { label: "Protects", value: "length, lockout, no reuse" }],
      detail: [
        { p: "Forced frequent changes lead to Password1, Password2, Password3. Modern guidance, such as from NIST, favours long passwords changed only when there is reason to." },
      ],
    },
    {
      title: "Managers",
      caption: "Reusing one password everywhere means a breach at any website hands attackers the key to everything. A password manager generates a long random password for every site and remembers them all, so the user only remembers one strong master password.",
      show: ["user", "login", "attacker"],
      highlight: ["attacker"],
      facts: [{ label: "Measure", value: "password manager" }, { label: "Protects", value: "against reuse" }],
      detail: [
        { p: "Attackers take leaked email and password lists and try them on other sites automatically, called credential stuffing. Unique passwords make each leak useless elsewhere." },
      ],
    },
    {
      title: "Factors",
      caption: "There are three kinds of proof, called factors: something you know, such as a password or PIN; something you have, such as a phone, a security key or a smart card; and something you are, such as a fingerprint or face.",
      show: ["user", "phone", "login"],
      highlight: ["phone"],
      facts: [{ label: "Measure", value: "three factors" }, { label: "Protects", value: "know, have, are" }],
      detail: [
        { p: "Two passwords are still only one factor, because both are something you know. The factors only add strength when they are different kinds." },
      ],
    },
    {
      title: "MFA",
      caption: "Multifactor authentication, MFA, requires two or more different factors. After her password, the employee enters a code from an authenticator app on her phone. The attacker has the stolen password but not the phone, so his sign-in fails.",
      show: ["user", "phone", "login", "attacker"],
      highlight: ["attacker"],
      flow: { from: "attacker", to: "login", label: "password right, no second factor", tone: "request" },
      facts: [{ label: "Measure", value: "MFA" }, { label: "Protects", value: "stolen passwords" }],
      detail: [
        { p: "Codes by SMS are better than nothing but can be intercepted; app codes and hardware security keys are stronger. Attackers sometimes send repeated approval requests hoping the user taps yes to stop them, so users should only approve sign-ins they started." },
      ],
    },
    {
      title: "Certificates",
      caption: "A certificate, from lesson 132, can replace a password entirely. The device or smart card holds a private key that never leaves it, and proves its identity by signing a challenge. 802.1X with certificates, from lesson 117, works this way.",
      show: ["user", "login"],
      highlight: ["user"],
      facts: [{ label: "Measure", value: "certificates" }, { label: "Protects", value: "no password to steal" }],
      detail: [
        { p: "Passkeys, now supported by most websites and phones, use the same idea: a key pair per site, with the private key locked in the device and unlocked by a fingerprint, face or PIN. There is no password to phish or reuse." },
      ],
    },
    {
      title: "Biometrics",
      caption: "Biometrics use something you are: a fingerprint, face, iris or voice. They are convenient and hard to share, but a fingerprint cannot be changed if it is ever copied, and readers can make mistakes. They are best used to unlock a key stored on a device, as part of MFA.",
      show: ["user", "phone"],
      highlight: ["phone"],
      facts: [{ label: "Measure", value: "biometrics" }, { label: "Protects", value: "something you are" }],
      detail: [
        { p: "A phone's face unlock checks the face on the phone itself and then releases a key; the face is never sent to the website. That design avoids storing biometric data on servers, where a breach would be permanent." },
        { warn: "For the exam: password policy covers length, complexity, management, reuse and lockout. Alternatives to passwords include multifactor authentication, combining something you know, have and are; certificates; and biometrics. MFA means two or more different factors." },
      ],
    },
  ],
};
