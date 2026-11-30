export default {
  id: "176-observability",
  number: 176,
  title: "Observability: knowing the network is healthy",
  track: "Observability",
  summary: "Find out what is happening inside a network before users complain. Learn the three main kinds of data, metrics that count and measure, logs that record events, and flows that show who talked to whom, how they are collected by polling or by streaming telemetry, and how baselines and alerts turn data into action.",
  kind: "walkthrough",
  learn: [
    "What observability means for a network",
    "What metrics, logs and flows each show",
    "How polling and streaming telemetry differ",
    "Why a baseline matters",
    "How alerts and dashboards turn data into action",
  ],
  intro: [
    { p: "Troubleshooting, in lessons 148 to 157, starts when something is already broken. Observability is about seeing the network's health all the time, so problems are spotted early or even predicted, as lesson 174 described. The rest of this track shows the tools that collect and display the data." },
    { p: "Think of a car's dashboard: gauges for speed and fuel, warning lights for events, and a trip log of journeys. Together they tell the driver how the car is doing without opening the bonnet. Here a monitoring server watches R1, the switches and the links of the office network." },
  ],
  diagram: {
    nodes: [
      { id: "r1", label: "R1", kind: "router", x: 0, y: 0 },
      { id: "sw1", label: "SW1", kind: "switch", x: 0, y: 720 },
      { id: "mon", label: "Monitoring server 192.168.1.80", kind: "server", x: 640, y: 360 },
      { id: "engineer", label: "Engineer and dashboard", kind: "laptop", x: 1280, y: 360 },
    ],
    links: [
      { from: "r1", to: "mon", medium: "copper" },
      { from: "sw1", to: "mon", medium: "copper" },
      { from: "mon", to: "engineer", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "Observe",
      caption: "Observability means being able to tell what is happening inside the network from the data it produces: is it working, how well, and if not, why? Monitoring checks known things, such as is the link up; observability also helps answer questions nobody planned for.",
      show: ["r1", "sw1", "mon", "engineer"],
      highlight: ["mon"],
      facts: [{ label: "Data", value: "observability" }, { label: "Shows", value: "health from the outside" }],
      detail: [
        { p: "The data comes from the devices themselves. The more complete and well organised it is, the faster an engineer can go from something is wrong to here is why." },
      ],
    },
    {
      title: "Metrics",
      caption: "Metrics are numbers measured over time: interface traffic in bits per second, errors, CPU and memory use, temperature, round-trip times. Plotted on a graph, they show trends, peaks and sudden changes at a glance. SNMP, in lesson 177, is the classic way to collect them.",
      show: ["r1", "sw1", "mon"],
      highlight: ["r1", "sw1"],
      flow: { from: "sw1", to: "mon", label: "counters every minute", tone: "response" },
      facts: [{ label: "Data", value: "metrics" }, { label: "Shows", value: "numbers over time" }],
      detail: [
        { p: "Interface counters from lesson 155 are metrics, but a single show command gives one moment. Collected every minute for months, the same counters reveal the busy hour, slow growth and the exact minute errors began." },
      ],
    },
    {
      title: "Logs",
      caption: "Logs record events: a link went down, a user logged in, a configuration changed, a port security violation. Each has a timestamp and a severity. Collected centrally with syslog, in lesson 178, they show what happened, in what order.",
      show: ["r1", "sw1", "mon"],
      highlight: ["r1"],
      facts: [{ label: "Data", value: "logs" }, { label: "Shows", value: "events with timestamps" }],
      detail: [
        { p: "Lesson 155 read logs on one router. Collected from every device in one place, logs from different devices can be lined up, which is why NTP from lesson 100 matters so much." },
      ],
    },
    {
      title: "Flows",
      caption: "Flows summarise conversations: this PC talked to that server, on this port, for this many bytes. They answer who is using the link, without capturing every packet as Wireshark did in lesson 121. NetFlow, in lesson 179, collects them.",
      show: ["r1", "mon"],
      highlight: ["r1"],
      facts: [{ label: "Data", value: "flows" }, { label: "Shows", value: "who talked to whom" }],
      detail: [
        { p: "Metrics say the internet link is full; flows say it is full because one PC is uploading backups to a cloud service. Together, metrics, logs and flows give most of the picture." },
      ],
    },
    {
      title: "Collect",
      caption: "Data is collected in two ways. Polling: the monitoring server asks each device for its values every minute or five, as SNMP does. Streaming telemetry: devices push data continuously, every few seconds, in a structured format based on the YANG models from lesson 169.",
      show: ["r1", "sw1", "mon"],
      highlight: ["mon"],
      flow: { from: "r1", to: "mon", label: "telemetry pushed every 10 s", tone: "response" },
      facts: [{ label: "Data", value: "polling or streaming" }, { label: "Shows", value: "pull or push" }],
      detail: [
        { p: "Streaming catches short spikes that five-minute polling averages away, and it is lighter on the device than answering many polls. Modern platforms such as IOS XE support both." },
      ],
    },
    {
      title: "Baseline",
      caption: "Data only means something compared with normal. A baseline records what is normal for each link and time: 300 Mbps at 10:00 on a weekday may be fine, at 03:00 on Sunday it is suspicious. Alerts fire when a value crosses a threshold or strays from the baseline.",
      show: ["mon", "engineer"],
      highlight: ["engineer"],
      facts: [{ label: "Data", value: "baseline and alerts" }, { label: "Shows", value: "normal versus now" }],
      detail: [
        { p: "Too many alerts and people ignore them; too few and problems are missed. Good alerts are few, clear and say what to check. Dashboards in lesson 181 show the data and alerts together." },
        { warn: "Key points: observability uses data from the network to understand its health. Metrics are numbers over time, logs record events and flows summarise conversations. Data is polled, as with SNMP, or streamed as telemetry. Baselines define normal, and alerts and dashboards turn the data into action." },
      ],
    },
  ],
};
