export default {
  id: "73-ospf-neighbors",
  number: 73,
  title: "OSPF neighbours: hellos, states and the router ID",
  track: "Routing",
  summary: "Follow R1 and R2 from strangers to full OSPF neighbours: hello packets and what must match in them, the states Down, Init, 2-Way, ExStart, Exchange, Loading and Full, and how each router picks its router ID.",
  kind: "walkthrough",
  learn: [
    "What OSPF hello packets do and which settings in them must match",
    "The neighbour states from Down to Full, and what happens in each",
    "What adjacency means",
    "How the router ID is chosen, in order",
    "How to read show ip ospf neighbor",
  ],
  intro: [
    { p: "Before OSPF routers can share their maps, as lesson 72 described, they must find each other and agree to talk. They do it step by step, and each step has a name. When a neighbour gets stuck, the name of the step it stopped at points straight at the problem." },
    { p: "Think of two new colleagues: they say hello, check they work in the same department, swap a summary of what each knows, ask for the details they are missing, and finally have the same information. OSPF neighbours go through the same stages." },
  ],
  diagram: {
    nodes: [
      { id: "r1", label: "R1, 1.1.1.1", kind: "router", x: 0, y: 320 },
      { id: "r2", label: "R2, 2.2.2.2", kind: "router", x: 800, y: 320 },
      { id: "r3", label: "R3, 3.3.3.3", kind: "router", x: 400, y: 800 },
    ],
    links: [
      { from: "r1", to: "r2", medium: "fiber" },
      { from: "r1", to: "r3", medium: "fiber" },
      { from: "r2", to: "r3", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "Hello",
      caption: "Every OSPF interface sends a hello packet every 10 seconds to 224.0.0.5, all OSPF routers on the link. If a neighbour's hellos stop for 40 seconds, the dead interval, it is declared down.",
      show: ["r1", "r2"],
      highlight: ["r1", "r2"],
      flow: { from: "r2", to: "r1", label: "hello from 2.2.2.2", tone: "response" },
      facts: [{ label: "State", value: "Down" }, { label: "Meaning", value: "nothing heard yet" }],
      detail: [
        { p: "Hellos have two jobs: discovering neighbours, and checking they are still alive. Ten and forty seconds are the defaults on Ethernet links." },
      ],
    },
    {
      title: "Must match",
      caption: "Two routers only become neighbours if certain settings in their hellos agree: the area, the hello and dead intervals, the subnet and mask of the link, and the authentication, if any. Each router's ID must also be different.",
      show: ["r1", "r2"],
      highlight: ["r1", "r2"],
      facts: [{ label: "State", value: "checking" }, { label: "Meaning", value: "settings must agree" }],
      detail: [
        { p: "A hello that fails these checks is rejected, so the neighbour never appears in the list; at most a log message hints at why. The MTU, the largest packet size on the link, is checked a little later and causes a different symptom. Lesson 77 works through every mismatch with the output that reveals it." },
      ],
    },
    {
      title: "Init",
      caption: "R1 receives a hello from R2. Its state for R2 moves to Init: R1 has heard R2, but R2's hello does not yet list R1, so R1 cannot be sure R2 hears it.",
      show: ["r1", "r2"],
      highlight: ["r1"],
      facts: [{ label: "State", value: "Init" }, { label: "Meaning", value: "heard one way" }],
      detail: [
        { p: "Each hello contains a list of the router IDs the sender has heard on that link. That list is how OSPF checks that communication works in both directions." },
      ],
    },
    {
      title: "2-Way",
      caption: "R2's next hello lists 1.1.1.1. Now R1 knows R2 hears it too, and the state moves to 2-Way: both routers see each other. On shared segments, the designated router election happens at this point.",
      show: ["r1", "r2"],
      highlight: ["r1", "r2"],
      flow: { from: "r2", to: "r1", label: "I see 1.1.1.1", tone: "response" },
      facts: [{ label: "State", value: "2-Way" }, { label: "Meaning", value: "heard both ways" }],
      detail: [
        { p: "On a segment with many routers, not every pair goes further. Routers that are neither the designated router nor the backup stay at 2-Way with each other, and that is normal, as lesson 75 explains." },
      ],
    },
    {
      title: "ExStart",
      caption: "To exchange databases, the two routers first agree who leads the exchange. The router with the higher router ID becomes the master, here R2. This is the ExStart state.",
      show: ["r1", "r2"],
      highlight: ["r2"],
      facts: [{ label: "State", value: "ExStart" }, { label: "Meaning", value: "agree who leads" }],
      detail: [
        { p: "The master decides the sequence numbers used in the exchange so that nothing is lost or duplicated. A neighbour stuck in ExStart or Exchange usually points to an MTU mismatch." },
      ],
    },
    {
      title: "Exchange",
      caption: "In Exchange, the routers send each other a summary of their databases, a list of the LSAs each has, in database description packets. Each compares the list with its own to see what it is missing.",
      show: ["r1", "r2"],
      highlight: ["r1", "r2"],
      flow: { from: "r1", to: "r2", label: "my LSA list", tone: "request" },
      facts: [{ label: "State", value: "Exchange" }, { label: "Meaning", value: "swap summaries" }],
      detail: [
        { p: "A database description, DBD, lists each LSA's header, enough to identify it and tell how new it is, not its full contents." },
      ],
    },
    {
      title: "Loading",
      caption: "In Loading, each router asks for the LSAs it lacks or has older copies of, with link-state requests, and receives them in link-state updates.",
      show: ["r1", "r2"],
      highlight: ["r1"],
      flow: { from: "r2", to: "r1", label: "the LSAs you asked for", tone: "response" },
      facts: [{ label: "State", value: "Loading" }, { label: "Meaning", value: "fetch what is missing" }],
      detail: [
        { p: "Every update received is acknowledged, so OSPF knows nothing has been lost, even though it runs directly over IP without TCP." },
      ],
    },
    {
      title: "Full",
      caption: "When both databases match, the state is Full and the routers are fully adjacent. They now run SPF on the shared map and install routes. R1 reaches Full with R2 and with R3.",
      show: ["r1", "r2", "r3"],
      highlight: ["r1", "r2", "r3"],
      facts: [{ label: "State", value: "Full" }, { label: "Meaning", value: "same database" }],
      detail: [
        { code: "show ip ospf neighbor", lang: "ios", where: "device:R1" },
        { p: "Neighbor ID is the router ID, not an interface address; Pri is the neighbour's priority, Address its IP on the link, and Interface R1's own port towards it. FULL/DR means full adjacency with a neighbour that is the designated router on that link; R2 and R3 are each DR on a different link, which lesson 75 explains. Dead Time counts down from 40 and resets with every hello." },
      ],
      result: {
        view: "terminal",
        title: "R1",
        where: "device:R1",
        prompt: "R1#",
        lines: [
          "R1# show ip ospf neighbor",
          "",
          "Neighbor ID     Pri   State           Dead Time   Address         Interface",
          "[[2.2.2.2           1   FULL/DR]]         00:00:35    10.0.12.2       GigabitEthernet0/0/1",
          "[[3.3.3.3           1   FULL/DR]]         00:00:33    10.0.13.2       GigabitEthernet0/0/2",
        ],
      },
    },
    {
      title: "Router ID",
      caption: "Each router picks its router ID when OSPF starts, in this order: the router-id command if configured; otherwise the highest IP address on a loopback interface; otherwise the highest IP address on an active physical interface.",
      show: ["r1", "r2", "r3"],
      highlight: ["r1"],
      facts: [{ label: "State", value: "router ID" }, { label: "Meaning", value: "command, loopback, interface" }],
      detail: [
        { code: "router ospf 1\nrouter-id 1.1.1.1", lang: "ios", where: "device:R1" },
        { p: "Setting it by hand makes IDs predictable and easy to read. The ID only changes when the OSPF process restarts, so after changing it, the engineer runs clear ip ospf process, which briefly drops all neighbours. Two routers with the same ID cause strange, intermittent faults." },
        { warn: "For the exam: neighbour states run Down, Init, 2-Way, ExStart, Exchange, Loading, Full. Hellos must agree on area, timers, subnet and authentication, and router IDs must be unique. The router ID comes from router-id, then the highest loopback address, then the highest active interface address." },
      ],
    },
  ],
};
