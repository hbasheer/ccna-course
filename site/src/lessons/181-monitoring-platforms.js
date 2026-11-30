export default {
  id: "181-monitoring-platforms",
  number: 181,
  title: "Monitoring platforms: Prometheus, Grafana, Datadog and Dynatrace",
  track: "Observability",
  summary: "See how the data from SNMP, syslog, NetFlow and telemetry becomes graphs and alerts. Follow the four jobs of any monitoring platform, collect, store, graph and alert, and see which tool does which part: Prometheus collects and stores, Grafana draws dashboards, and commercial platforms such as Datadog and Dynatrace do it all as a cloud service.",
  kind: "walkthrough",
  learn: [
    "The four jobs every monitoring platform performs",
    "How Prometheus collects and stores metrics",
    "What Grafana dashboards are for",
    "How alerts reach the right people",
    "How commercial platforms such as Datadog and Dynatrace compare",
  ],
  intro: [
    { p: "Lessons 176 to 180 covered the data: metrics, logs, flows and scans. On their own they are numbers and lines of text in different places. A monitoring platform brings them together, keeps their history, draws them and warns people when something is wrong." },
    { p: "Think of a hospital ward. Sensors measure each patient, a system records the readings, screens at the nurses' station show them, and an alarm sounds when a reading goes outside safe limits. Here the monitoring server at 192.168.1.80 watches R1's link to the provider." },
  ],
  diagram: {
    nodes: [
      { id: "devices", label: "R1 and switches", kind: "router", x: 0, y: 360 },
      { id: "prom", label: "Prometheus, collect and store", kind: "db", x: 480, y: 360 },
      { id: "grafana", label: "Grafana, dashboards", kind: "service", x: 960, y: 0 },
      { id: "alerts", label: "Alerts to the team", kind: "bot", x: 960, y: 720 },
      { id: "saas", label: "Datadog or Dynatrace", kind: "cloud", x: 1440, y: 360 },
    ],
    links: [
      { from: "devices", to: "prom", medium: "copper" },
      { from: "prom", to: "grafana", medium: "copper" },
      { from: "prom", to: "alerts", medium: "copper" },
      { from: "devices", to: "saas", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "Four jobs",
      caption: "Every monitoring platform does four jobs: collect data from devices, store it with its time, show it in graphs and dashboards, and alert people when something crosses a limit. Some products do all four; others do one part well and are combined.",
      show: ["devices", "prom", "grafana", "alerts"],
      highlight: ["prom"],
      facts: [{ label: "Tool", value: "the pipeline" }, { label: "Job", value: "collect, store, graph, alert" }],
      detail: [
        { p: "Data that measures values over time is called time series data, and it is stored in a time series database, built to handle millions of readings and answer questions such as the average over the last hour quickly." },
      ],
    },
    {
      title: "Prometheus",
      caption: "Prometheus is a free, open source tool that collects and stores metrics. It pulls, or scrapes, them over HTTP from small programs called exporters every 15 to 60 seconds. For network devices, its SNMP exporter polls routers and switches with the SNMP of lesson 177 and hands Prometheus the results.",
      show: ["devices", "prom"],
      highlight: ["prom"],
      flow: { from: "prom", to: "devices", label: "scrape every 30 s", tone: "request" },
      facts: [{ label: "Tool", value: "Prometheus" }, { label: "Job", value: "collect and store" }],
      detail: [
        { code: "rate(ifHCInOctets{instance=\"192.168.1.1\", ifName=\"Gi0/1/0\"}[5m]) * 8", lang: "text" },
        { p: "This query, in Prometheus's language PromQL, turns R1's ever-growing byte counter into bits per second, averaged over five minutes: the incoming traffic on the provider link." },
      ],
    },
    {
      title: "Grafana",
      caption: "Grafana draws dashboards: pages of graphs, gauges and tables built from Prometheus and many other sources, including logs and flow data. One dashboard can show the provider link's traffic, error counters and latency together, so a problem is visible at a glance.",
      show: ["prom", "grafana"],
      highlight: ["grafana"],
      facts: [{ label: "Tool", value: "Grafana" }, { label: "Job", value: "graph and dashboard" }],
      detail: [
        { p: "Teams often show key dashboards on a large screen in the operations room. Being able to look back at last Tuesday at 15:00 is what turns a vague complaint into evidence." },
      ],
    },
    {
      title: "Alerts",
      caption: "Alert rules watch the data: if the provider link stays above 90 percent for ten minutes, or R1 stops answering, send a message. Alerts go to chat, email or an on-call phone, with a link to the right dashboard. Prometheus's Alertmanager and Grafana both handle this.",
      show: ["prom", "alerts"],
      highlight: ["alerts"],
      flow: { from: "prom", to: "alerts", label: "link above 90% for 10 min", tone: "response" },
      facts: [{ label: "Tool", value: "alerting" }, { label: "Job", value: "notify the right people" }],
      detail: [
        { p: "The for ten minutes part matters: it stops alerts for brief spikes that fix themselves. As lesson 176 warned, fewer and clearer alerts get acted on; noisy ones get ignored." },
      ],
    },
    {
      title: "SaaS",
      caption: "Datadog and Dynatrace are commercial platforms run as cloud services. Agents and integrations send metrics, logs, traces from applications and network data to the vendor's cloud, which stores, graphs and alerts on all of it, often with AI analysis from lesson 174.",
      show: ["devices", "saas"],
      highlight: ["saas"],
      facts: [{ label: "Tool", value: "Datadog, Dynatrace" }, { label: "Job", value: "everything as a service" }],
      detail: [
        { p: "Traces follow a single request through many application components, the main focus of these platforms; network monitoring is one part of what they offer. They are quick to start and need no servers, but are paid for per device or by data volume." },
      ],
    },
    {
      title: "Choose",
      caption: "Open source tools such as Prometheus and Grafana cost nothing to license but need people to run them; commercial platforms cost money but less effort. Many companies also use network-specific tools, such as Cisco Catalyst Center's assurance, LibreNMS or ThousandEyes for internet paths.",
      show: ["prom", "grafana", "alerts", "saas"],
      highlight: ["grafana", "saas"],
      facts: [{ label: "Tool", value: "choosing" }, { label: "Job", value: "skills, cost, scale" }],
      detail: [
        { code: "tool         collect  store  graph  alert  model\nPrometheus   yes      yes    basic  yes    open source\nGrafana      no       no     yes    yes    open source\nDatadog      yes      yes    yes    yes    cloud service\nDynatrace    yes      yes    yes    yes    cloud service", lang: "text" },
        { warn: "Key points: monitoring platforms collect, store, graph and alert. Prometheus scrapes metrics from exporters, such as an SNMP exporter, and stores them as time series; Grafana builds dashboards from many sources; alert rules notify people when values cross limits. Datadog and Dynatrace are commercial cloud platforms that cover metrics, logs and traces." },
      ],
    },
  ],
};
