export default {
  id: "154-speedtest",
  number: 154,
  title: "Speed tests: measuring your connection honestly",
  track: "Troubleshooting",
  summary: "Measure your internet connection so the numbers mean something. Learn what download, upload, latency and jitter are, run a test on Wi-Fi and again on a cable and compare, avoid the usual mistakes that make a connection look slower than it is, and check latency under load, the cause of choppy video calls.",
  kind: "exercise",
  learn: [
    "What download, upload, latency and jitter measure",
    "Why megabits and megabytes give different numbers",
    "How to run a fair test and compare Wi-Fi with a cable",
    "What latency under load, or bufferbloat, is",
    "How to compare results with what the provider sells",
  ],
  intro: [
    { p: "The internet is slow is one of the most common complaints. A speed test turns it into numbers, but only if it is done fairly. A test on a busy, distant Wi-Fi connection measures the Wi-Fi, not the internet service, and a single test at a busy hour can mislead." },
    { p: "Think of timing a delivery van. To judge the road, you drive the same route at a quiet time, with an empty van, more than once, and you time how long it takes to leave the depot as well as how fast it drives. Here Sara tests her home connection, sold as 500 Mbps download and 50 Mbps upload." },
  ],
  diagram: {
    nodes: [
      { id: "laptop", label: "Sara's laptop", kind: "laptop", x: 0, y: 360 },
      { id: "home", label: "Home router", kind: "router", x: 560, y: 360 },
      { id: "isp", label: "Provider network", kind: "cloud", x: 1000, y: 360 },
      { id: "test", label: "Speed test server", kind: "server", x: 1440, y: 360 },
    ],
    links: [
      { from: "laptop", to: "home", medium: "wireless" },
      { from: "home", to: "isp", medium: "fiber" },
      { from: "isp", to: "test", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "Measures",
      caption: "A speed test reports four things. Download is how fast data comes to you, upload how fast you send it, both in megabits per second, Mbps. Latency is the round-trip time in milliseconds, as in ping. Jitter is how much the latency varies from one packet to the next.",
      show: ["laptop", "home", "isp", "test"],
      highlight: ["test"],
      facts: [{ label: "Measure", value: "four numbers" }, { label: "Unit", value: "Mbps and ms" }],
      detail: [
        { p: "Download matters for streaming and downloads, upload for video calls and sending files, latency for games and anything interactive, and jitter for voice and video, as the QoS lessons 127 and 128 explained." },
      ],
    },
    {
      title: "Bits",
      caption: "Speeds are sold in megabits per second, but downloads show megabytes per second, MB/s. One byte is 8 bits, so a 500 Mbps connection downloads at most about 60 MB/s. A file that arrives at 55 MB/s is using the connection fully.",
      show: ["laptop", "home"],
      highlight: ["laptop"],
      facts: [{ label: "Measure", value: "bits and bytes" }, { label: "Unit", value: "8 bits per byte" }],
      detail: [
        { p: "A small b means bits, a capital B bytes. Overheads such as headers, from lesson 22, use a few percent, so a little below the theoretical maximum is normal." },
      ],
    },
    {
      title: "Your turn",
      caption: "Run a test in a browser, using any well-known speed test site, first on Wi-Fi in your usual spot. Then connect the laptop to the router with a cable, if you can, and test again. Write both results down.",
      show: ["laptop", "home", "isp", "test"],
      highlight: ["laptop"],
      flow: { from: "laptop", to: "test", label: "download, then upload", tone: "request" },
      facts: [{ label: "Measure", value: "Wi-Fi versus cable" }, { label: "Unit", value: "two tests" }],
      detail: [
        { code: "networkQuality", lang: "bash", where: "host", os: "macos" },
        { p: "Common choices are speedtest.net, fast.com and speed.cloudflare.com. macOS also has a built-in test: run networkQuality in Terminal. Close other downloads and video first." },
        { code: "          Wi-Fi    cable\ndownload  212      487     Mbps\nupload    38       47      Mbps\nlatency   18       6       ms\njitter    9        1       ms", lang: "text" },
        { p: "Sara's results: the cable gets close to the 500 and 50 she pays for, and the latency drops from 18 to 6 milliseconds. So the internet service is fine; her Wi-Fi is what limits her." },
      ],
    },
    {
      title: "Fair test",
      caption: "Many things make a connection look slower than it is: distance and walls between laptop and router, other people streaming at the same time, a VPN, an old device or a 100 Mbps network port, and a test server far away. Test several times, at different times of day.",
      show: ["laptop", "home"],
      highlight: ["home"],
      facts: [{ label: "Measure", value: "fair conditions" }, { label: "Unit", value: "several tests" }],
      detail: [
        { p: "Lessons 112 and 113 explained why Wi-Fi speed falls with distance, walls and busy channels. A slow result on Wi-Fi and a good one on a cable points at the Wi-Fi; slow on both points at the router or the service." },
      ],
    },
    {
      title: "Under load",
      caption: "Latency when idle can be low while latency during a big upload or download is terrible. That is bufferbloat: a router queues so many packets that everything waits behind them, from lesson 128. Many speed tests now report loaded latency, and macOS calls it responsiveness.",
      show: ["laptop", "home", "isp"],
      highlight: ["home"],
      facts: [{ label: "Measure", value: "loaded latency" }, { label: "Unit", value: "ms while busy" }],
      detail: [
        { p: "If video calls freeze whenever someone uploads photos, loaded latency is the number to look at. Routers with smart queuing, sometimes called SQM, keep it low by managing their queues." },
      ],
    },
    {
      title: "Contract",
      caption: "Compare cable results with the plan. Providers sell speeds up to a figure, measured at their equipment, not on your Wi-Fi. Results on a cable close to the plan mean the service is fine; results far below it, at many times, are worth reporting, with your test results as evidence.",
      show: ["home", "isp", "test"],
      highlight: ["isp"],
      facts: [{ label: "Measure", value: "compare with the plan" }, { label: "Unit", value: "evidence for the provider" }],
      detail: [
        { p: "Providers usually ask for tests on a cable with nothing else running, exactly the fair test above. Keeping the results with their dates makes the conversation much easier." },
        { warn: "Key points: a speed test measures download and upload in megabits per second, plus latency and jitter in milliseconds; 8 bits make a byte. Test fairly: on a cable as well as Wi-Fi, with nothing else running, several times. Latency under load reveals bufferbloat. Compare cable results with the plan before blaming the provider." },
      ],
    },
  ],
  checklist: [
    { id: "four", text: "Name the four numbers a speed test reports and what each one matters for." },
    { id: "convert", text: "Convert your download speed in Mbps into MB/s." },
    { id: "wifi", text: "Run a speed test on Wi-Fi and write down the results." },
    { id: "cable", text: "Run the test again on a cable, or closer to the router, and compare." },
    { id: "plan", text: "Compare your best result with the speed of your plan." },
  ],
};
