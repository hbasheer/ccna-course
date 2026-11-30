export default {
  id: "164-management-approaches",
  number: 164,
  title: "Five ways to manage a network",
  track: "Automation",
  summary: "Compare the five ways a network can be run: device by device at the command line, from a vendor's cloud dashboard, through an on-premises controller, with automation tools and scripts, and as infrastructure as code kept in version control. See what each is good at, what it costs, and why real networks mix them.",
  kind: "walkthrough",
  learn: [
    "What device-by-device management looks like and where it still fits",
    "How cloud dashboards and on-premises controllers centralise management",
    "How automation tools change many devices at once",
    "What infrastructure as code adds: files, version control and review",
    "How to choose, and why most networks use several approaches",
  ],
  intro: [
    { p: "Lesson 163 showed why automation matters. But automation is only one of several ways to run a network, and lesson 135 already met some of the others: the console, SSH and cloud dashboards. Here are all five side by side, from the most manual to the most automated." },
    { p: "Think of ways to run a chain of shops: the owner visits each shop and changes the prices by hand, a head office sends instructions to every shop manager, or a central system updates every till automatically. Each works at a different size. Here the company's network has grown to several sites with switches, routers and access points." },
  ],
  diagram: {
    nodes: [
      { id: "engineer", label: "Engineer", kind: "laptop", x: 0, y: 360 },
      { id: "dash", label: "Cloud dashboard", kind: "cloud", x: 480, y: 0 },
      { id: "ctrl", label: "Controller 192.168.99.30", kind: "service", x: 480, y: 360 },
      { id: "repo", label: "Code in version control", kind: "service", x: 480, y: 720 },
      { id: "sw1", label: "SW1", kind: "switch", x: 1000, y: 180 },
      { id: "r1", label: "R1", kind: "router", x: 1000, y: 540 },
    ],
    links: [
      { from: "engineer", to: "dash", medium: "wireless" },
      { from: "engineer", to: "ctrl", medium: "copper" },
      { from: "engineer", to: "repo", medium: "copper" },
      { from: "dash", to: "sw1", medium: "fiber" },
      { from: "ctrl", to: "sw1", medium: "copper" },
      { from: "ctrl", to: "r1", medium: "copper" },
      { from: "repo", to: "r1", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "Device",
      caption: "Device by device: the engineer connects to each router or switch with the console or SSH and types commands, as in most of this course. It needs nothing extra and gives full control, but it is slow, does not scale and depends on each person typing correctly.",
      show: ["engineer", "sw1", "r1"],
      highlight: ["engineer"],
      flow: { from: "engineer", to: "r1", label: "SSH, one at a time", tone: "request" },
      facts: [{ label: "Approach", value: "device by device" }, { label: "Best for", value: "small networks, fixing" }],
      detail: [
        { p: "Even in heavily automated networks, engineers still use the command line to troubleshoot, which is why the CCNA teaches it thoroughly. It remains the tool of last resort when everything else is down." },
      ],
    },
    {
      title: "Dashboard",
      caption: "Cloud dashboard: devices connect out to the vendor's cloud and are configured in a web page, like the Meraki dashboard in lessons 115 and 135. One screen manages every site, new devices configure themselves when plugged in, and there is nothing to host.",
      show: ["engineer", "dash", "sw1"],
      highlight: ["dash"],
      facts: [{ label: "Approach", value: "cloud dashboard" }, { label: "Best for", value: "many small sites" }],
      detail: [
        { p: "The trade-off is dependence on the vendor and a subscription: the devices usually only work with that vendor's cloud, and fine-grained features may be missing from the web page." },
      ],
    },
    {
      title: "Controller",
      caption: "Controller-based: a controller in the company's own data centre manages the devices centrally, like the wireless controller in lesson 115 or Cisco Catalyst Center for the whole campus. Engineers state what they want once; the controller configures the devices and watches their health.",
      show: ["engineer", "ctrl", "sw1", "r1"],
      highlight: ["ctrl"],
      flow: { from: "ctrl", to: "sw1", label: "controller pushes config", tone: "request" },
      facts: [{ label: "Approach", value: "controller-based" }, { label: "Best for", value: "large campuses" }],
      detail: [
        { p: "Controllers also offer APIs, so other tools can talk to them. Lesson 165 explains the controller model, with its planes and northbound and southbound APIs." },
      ],
    },
    {
      title: "Tools",
      caption: "Automation tools: scripts in Python, or tools such as Ansible, connect to many devices and make the same change or collect the same data, as lesson 163 described. They work with existing devices from many vendors, but someone has to write and maintain them.",
      show: ["engineer", "sw1", "r1"],
      highlight: ["sw1", "r1"],
      facts: [{ label: "Approach", value: "automation tools" }, { label: "Best for", value: "repeated changes, many vendors" }],
      detail: [
        { p: "Lessons 170 to 172 build these: a Python script, Netmiko and NAPALM, and Ansible playbooks." },
      ],
    },
    {
      title: "Code",
      caption: "Infrastructure as code: the desired network is written in files kept in version control. A change is a proposed edit to those files, reviewed by a colleague, tested automatically, then applied by a tool. The files are meant to be the true description of the network, and tools check that the network still matches them.",
      show: ["engineer", "repo", "r1"],
      highlight: ["repo"],
      flow: { from: "repo", to: "r1", label: "approved change applied", tone: "request" },
      facts: [{ label: "Approach", value: "infrastructure as code" }, { label: "Best for", value: "cloud, mature teams" }],
      detail: [
        { p: "Every change has an author, a reason and a review, and undoing a change means applying the previous version of the files. Lesson 173 shows Terraform doing this. It takes the most discipline and skill to set up." },
      ],
    },
    {
      title: "Choose",
      caption: "No single approach fits everything. A typical company runs its branch offices from a cloud dashboard, its main campus through a controller, its cloud networks as code, and still opens an SSH session to troubleshoot. The skill is knowing which fits each job.",
      show: ["engineer", "dash", "ctrl", "repo", "sw1", "r1"],
      highlight: ["engineer"],
      facts: [{ label: "Approach", value: "mix of approaches" }, { label: "Best for", value: "real networks" }],
      detail: [
        { code: "approach                 scale     skill     control\ndevice by device         small     low       full\ncloud dashboard          large     low       limited\ncontroller               large     medium    high\nautomation tools         large     medium    high\ninfrastructure as code   large     high      full", lang: "text" },
        { warn: "For the exam: networks can be managed device by device with the CLI, from a cloud dashboard, through a controller, with automation tools such as Python and Ansible, or as infrastructure as code with version control. Compare them by scale, consistency, skills needed and control; real networks often combine them." },
      ],
    },
  ],
};
