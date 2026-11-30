export default {
  id: "178-syslog",
  number: 178,
  title: "Syslog: reading device messages",
  track: "Observability",
  summary: "Take a Cisco log message apart: timestamp, facility, severity from 0 to 7, mnemonic and text. Learn the eight severity levels, where messages can go, the console, terminal sessions, a memory buffer and a syslog server, configure R1 to send its logs to the monitoring server with good timestamps, and read show logging.",
  kind: "walkthrough",
  learn: [
    "The parts of a Cisco syslog message",
    "The eight severity levels and what each means",
    "Where log messages can be sent",
    "How to send logs to a syslog server",
    "How to read show logging and its timestamps",
  ],
  intro: [
    { p: "Log messages have appeared throughout this course: interfaces going down in lesson 155, port security violations in lesson 144, DHCP snooping drops in lesson 145. Lesson 176 said logs are one of the three kinds of observability data. This lesson explains how they are built and collected." },
    { p: "Think of a ship's logbook: every entry has the time, who wrote it, how serious it is and what happened. A captain reading it later can rebuild the voyage. Here R1 writes its log entries and sends them to the monitoring server at 192.168.1.80." },
  ],
  diagram: {
    nodes: [
      { id: "r1", label: "R1", kind: "router", x: 0, y: 360 },
      { id: "console", label: "Console", kind: "laptop", x: 640, y: 0 },
      { id: "mon", label: "Syslog server 192.168.1.80", kind: "server", x: 640, y: 720 },
    ],
    links: [
      { from: "r1", to: "console", medium: "serial" },
      { from: "r1", to: "mon", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "Anatomy",
      caption: "A Cisco log message has five parts. The timestamp says when. Then, between the % and the first dash, the facility: the part of the system that wrote it, here LINK. Then the severity, 3, and the mnemonic, UPDOWN, a short name for the event. Last comes the readable description.",
      show: ["r1", "console"],
      highlight: ["r1"],
      facts: [{ label: "Part", value: "message format" }, { label: "Example", value: "%LINK-3-UPDOWN" }],
      detail: [
        { code: "Nov 30 09:12:44.311 UTC: %LINK-3-UPDOWN: Interface GigabitEthernet0/0/1, changed state to down\ntimestamp                facility-severity-mnemonic: description", lang: "text" },
        { p: "Searching for the mnemonic, such as PSECURE_VIOLATION or DUPADDR from lessons 144 and 157, is the quickest way to find every occurrence of one kind of event." },
      ],
    },
    {
      title: "Severity",
      caption: "Severity runs from 0, the most serious, to 7, the least. 0 emergency means the system is unusable; 3 error, 4 warning and 5 notification are everyday events such as interfaces and configuration changes; 6 informational and 7 debugging are routine detail.",
      show: ["r1", "console"],
      highlight: ["console"],
      facts: [{ label: "Part", value: "severity levels" }, { label: "Example", value: "0 emergency to 7 debugging" }],
      detail: [
        { code: "0  emergency\n1  alert\n2  critical\n3  error\n4  warning\n5  notification\n6  informational\n7  debugging", lang: "text" },
        { p: "A common memory aid: Every Awesome Cisco Engineer Will Need Ice cream Daily. Lower numbers are more serious, which surprises many people." },
      ],
    },
    {
      title: "Where",
      caption: "Messages can go to four places: the console, terminal sessions over SSH, which only show them after terminal monitor, a buffer in the router's memory, read with show logging, and a syslog server on the network. Each destination has its own severity level.",
      show: ["r1", "console", "mon"],
      highlight: ["r1"],
      facts: [{ label: "Part", value: "destinations" }, { label: "Example", value: "console, VTY, buffer, server" }],
      detail: [
        { p: "Setting a level sends that level and everything more serious. logging console warnings shows levels 0 to 4 on the console; logging trap informational sends levels 0 to 6 to the server. Level 7, debugging, can flood a busy router, so it is used briefly and carefully." },
      ],
    },
    {
      title: "Server",
      caption: "A syslog server collects messages from every device in one place, kept even if a router reboots and loses its buffer. logging host names the server, logging trap sets the level sent, and messages travel over UDP port 514.",
      show: ["r1", "mon"],
      highlight: ["mon"],
      flow: { from: "r1", to: "mon", label: "syslog, UDP 514", tone: "response" },
      facts: [{ label: "Part", value: "syslog server" }, { label: "Example", value: "logging host, UDP 514" }],
      detail: [
        { code: "configure terminal\nservice timestamps log datetime msec show-timezone\nlogging buffered 64000 informational\nlogging host 192.168.1.80\nlogging trap informational\nlogging source-interface GigabitEthernet0/0/0\nend", lang: "ios", where: "device:R1" },
        { p: "service timestamps adds the date and time to the millisecond, with the time zone. logging source-interface makes every message come from the same address, so the server always recognises R1." },
      ],
    },
    {
      title: "Time",
      caption: "Logs are only as good as their timestamps. With NTP from lesson 100, every device stamps the same time, so events on R1 and SW1 can be lined up. An asterisk before a timestamp means the clock is not synchronised and the time should not be trusted.",
      show: ["r1", "mon"],
      highlight: ["r1"],
      facts: [{ label: "Part", value: "timestamps" }, { label: "Example", value: "NTP, no asterisk" }],
      detail: [
        { p: "A full stop before the timestamp means the clock was synchronised once but has lost contact with its time source. Either sign is worth fixing before trusting the logs in an investigation." },
      ],
    },
    {
      title: "Read",
      caption: "show logging first summarises each destination and its level, including the syslog server, then lists the buffer, oldest first. Here the guest interface went down, and two minutes later admin changed the configuration from a VTY session.",
      show: ["r1", "console", "mon"],
      highlight: ["console"],
      facts: [{ label: "Part", value: "show logging" }, { label: "Example", value: "summary, then buffer" }],
      detail: [
        { code: "show logging", lang: "ios", where: "device:R1" },
        { warn: "For the exam: a syslog message has a timestamp, facility, severity, mnemonic and description. Severity levels run from 0 emergency, 1 alert, 2 critical, 3 error, 4 warning, 5 notification and 6 informational to 7 debugging; a level includes all more serious ones. Logs can go to the console, terminal lines, the buffer and a syslog server on UDP 514." },
      ],
      result: {
        view: "terminal",
        title: "R1",
        where: "device:R1",
        prompt: "R1#",
        lines: [
          "R1# show logging",
          "Syslog logging: enabled (0 messages dropped, 0 flushes, 0 overruns)",
          "    Console logging: level debugging, 45 messages logged",
          "    Buffer logging:  level informational, 18 messages logged",
          "[[    Trap logging: level informational, 21 message lines logged]]",
          "[[        Logging to 192.168.1.80  (udp port 514, audit disabled, link up)]]",
          "Log Buffer (64000 bytes):",
          "Nov 30 09:12:44.311 UTC: %LINK-3-UPDOWN: Interface GigabitEthernet0/0/1, changed state to down",
          "Nov 30 09:14:02.118 UTC: %SYS-5-CONFIG_I: Configured from console by admin on vty0 (192.168.1.40)",
        ],
      },
    },
  ],
};
