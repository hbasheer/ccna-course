export default {
  id: "169-yang-netconf-restconf",
  number: 169,
  title: "YANG, NETCONF and RESTCONF",
  track: "Automation",
  summary: "See how programs read and change a router's configuration without screen-scraping the CLI. A YANG data model describes exactly what the configuration contains; NETCONF reads and changes it over SSH in XML, with all-or-nothing changes; RESTCONF does the same with REST verbs over HTTPS, usually in JSON. Then switch both on for R1.",
  kind: "walkthrough",
  learn: [
    "What a YANG data model describes",
    "The difference between standard and vendor models",
    "How NETCONF works: SSH, XML, operations and datastores",
    "How RESTCONF works: HTTPS, REST verbs and JSON",
    "How to enable NETCONF and RESTCONF on an IOS XE router",
  ],
  intro: [
    { p: "Scripts can log in with SSH and type CLI commands, as lesson 171 shows, but the output is text written for people: if a new software version moves a column, the script breaks. Lessons 167 and 168 showed structured data and REST APIs. YANG, NETCONF and RESTCONF bring the same structure to the devices themselves." },
    { p: "Think of a printed form with fixed, labelled boxes, compared with a handwritten letter. A clerk, or a program, can process the form instantly and reject it if a box is filled wrongly; a letter must be read and interpreted. Here a script reads and changes the description of R1's office interface." },
  ],
  diagram: {
    nodes: [
      { id: "script", label: "Script", kind: "laptop", x: 0, y: 360 },
      { id: "model", label: "YANG model", kind: "service", x: 640, y: 0 },
      { id: "r1", label: "R1 192.168.1.1", kind: "router", x: 1280, y: 360 },
    ],
    links: [
      { from: "script", to: "r1", medium: "copper" },
      { from: "model", to: "r1", medium: "copper" },
      { from: "model", to: "script", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "YANG",
      caption: "YANG is a language for data models. A model describes what a configuration contains: an interfaces container holds a list of interfaces, each identified by its name, with a description that is text and enabled that is true or false. Devices and programs both follow the model, so they agree on the structure.",
      show: ["model", "r1", "script"],
      highlight: ["model"],
      facts: [{ label: "Piece", value: "YANG model" }, { label: "Role", value: "describes the data" }],
      detail: [
        { code: "container interfaces {\n  list interface {\n    key \"name\";\n    leaf name { type string; }\n    leaf description { type string; }\n    leaf enabled { type boolean; }\n  }\n}", lang: "text" },
        { p: "A leaf holds one value, a list holds many entries identified by a key, and a container groups things together. This is a simplified version of the standard ietf-interfaces model. The model itself holds no data; it is the blank form." },
      ],
    },
    {
      title: "Models",
      caption: "Standard models, from the IETF and the OpenConfig group, describe common things such as interfaces and routing the same way for every vendor. Native models, written by each vendor, cover every feature of its own devices. Cisco IOS XE supports both.",
      show: ["model", "r1"],
      highlight: ["model"],
      facts: [{ label: "Piece", value: "standard and native" }, { label: "Role", value: "vendor-neutral or complete" }],
      detail: [
        { p: "A script written against a standard model can manage several vendors' routers without changes; native models are needed for features the standards do not cover yet." },
      ],
    },
    {
      title: "NETCONF",
      caption: "NETCONF reads and changes data defined by YANG. It runs over SSH on TCP port 830 and encodes everything in XML. Operations include get-config to read configuration and edit-config to change it. Changes can be made to a candidate copy and committed all at once, or not at all.",
      show: ["script", "r1"],
      highlight: ["r1"],
      flow: { from: "script", to: "r1", label: "NETCONF over SSH, TCP 830", tone: "request" },
      facts: [{ label: "Piece", value: "NETCONF" }, { label: "Role", value: "SSH, XML, transactions" }],
      detail: [
        { code: "<interfaces xmlns=\"urn:ietf:params:xml:ns:yang:ietf-interfaces\">\n  <interface>\n    <name>GigabitEthernet0/0/0</name>\n    <description>Office LAN</description>\n    <enabled>true</enabled>\n  </interface>\n</interfaces>", lang: "text" },
        { p: "The reply follows the model exactly: interfaces, then interface, then name, description and enabled. Configuration lives in datastores: running, startup and, on devices that support it, candidate. All-or-nothing commits mean a change to many settings never stops halfway." },
      ],
    },
    {
      title: "RESTCONF",
      caption: "RESTCONF gives access to the same YANG data with a REST API over HTTPS, using the verbs from lesson 168: GET to read, PUT and PATCH to change, POST to create, DELETE to remove. The URL follows the model's path, and the data is usually JSON, or XML.",
      show: ["script", "r1"],
      highlight: ["script"],
      flow: { from: "r1", to: "script", label: "RESTCONF reply, JSON", tone: "response" },
      facts: [{ label: "Piece", value: "RESTCONF" }, { label: "Role", value: "HTTPS, REST verbs, JSON" }],
      detail: [
        { code: "GET /restconf/data/ietf-interfaces:interfaces/interface=GigabitEthernet0%2F0%2F0 HTTP/1.1\nHost: 192.168.1.1\nAuthorization: Basic YWRtaW46QWRtaW4tTG9uZy1QaHJhc2UtMjAyNg==\nAccept: application/yang-data+json\n\nHTTP/1.1 200 OK\nContent-Type: application/yang-data+json\n\n{\"ietf-interfaces:interface\": [{\"name\": \"GigabitEthernet0/0/0\", \"description\": \"Office LAN\", \"type\": \"iana-if-type:ethernetCsmacd\", \"enabled\": true}]}", lang: "http" },
        { p: "%2F is how a slash is written inside a URL, so GigabitEthernet0/0/0 does not break the path. RESTCONF is simpler to start with; NETCONF offers transactions and more control. Both are southbound interfaces in the sense of lesson 165." },
      ],
    },
    {
      title: "Enable",
      caption: "On R1, netconf-yang starts NETCONF and restconf starts RESTCONF, which needs the HTTPS server. Both log in with a local or AAA user with privilege 15, such as admin from lesson 134, and need aaa new-model and aaa authorization exec from lesson 137.",
      show: ["script", "r1"],
      highlight: ["r1"],
      facts: [{ label: "Piece", value: "enable on IOS XE" }, { label: "Role", value: "netconf-yang, restconf" }],
      detail: [
        { code: "configure terminal\nnetconf-yang\nrestconf\nip http secure-server\nip http authentication local\nend", lang: "ios", where: "device:R1" },
        { p: "Lesson 135 left only HTTPS on, which is what RESTCONF needs. Access to ports 830 and 443 can be limited to management stations with an ACL, as in lesson 142." },
      ],
    },
    {
      title: "Compare",
      caption: "The CLI is made for people; NETCONF and RESTCONF are made for programs. With a model, a program knows exactly where each value is, the device rejects invalid data before applying it, and NETCONF can apply many changes as one transaction.",
      show: ["script", "model", "r1"],
      highlight: ["script"],
      facts: [{ label: "Piece", value: "CLI, NETCONF, RESTCONF" }, { label: "Role", value: "people or programs" }],
      detail: [
        { code: "         transport    encoding     style\nCLI      SSH          text         commands\nNETCONF  SSH, 830     XML          RPC operations\nRESTCONF HTTPS, 443   JSON, XML    REST verbs", lang: "text" },
        { warn: "Key points: YANG data models describe the structure of configuration and state; standard models are vendor-neutral, native models cover one vendor. NETCONF uses SSH on TCP 830 and XML, with operations such as get-config and edit-config and all-or-nothing commits. RESTCONF uses HTTPS, REST verbs and JSON or XML on the same YANG data." },
      ],
    },
  ],
};
