export default {
  id: "183-ccna-exam",
  number: 183,
  title: "Sitting the CCNA: v1.1 vs v2.0, question types and a study plan",
  track: "Where next",
  summary: "Get ready to sit CCNA 200-301. Learn how the exam is booked and run, what changes when version 2.0 replaces version 1.1 on 3 February 2027, the question types including drag and drop and simulations, how to practise for the hands-on questions, and a 12-week study plan built from the lessons of this course.",
  kind: "walkthrough",
  learn: [
    "How the CCNA exam is booked, timed and scored",
    "What changes between exam versions 1.1 and 2.0",
    "Which question types appear and how to approach them",
    "How to prepare for simulation questions",
    "How to plan 12 weeks of study with this course",
  ],
  intro: [
    { p: "Lesson 182 placed CCNA among the certifications. This lesson is practical: what the exam looks like on the day, which version you will sit, and how to turn the 185 lessons of this course into a study plan you can actually follow." },
    { p: "Think of preparing for a driving test: you learn the rules, practise on real roads, take mock tests, and find out exactly how the test day works so nothing surprises you. Here the plan uses this course's lessons, Packet Tracer from lesson 39 and practice questions." },
  ],
  diagram: {
    nodes: [
      { id: "you", label: "You", kind: "laptop", x: 0, y: 360 },
      { id: "lessons", label: "185 lessons", kind: "service", x: 480, y: 0 },
      { id: "labs", label: "Packet Tracer labs", kind: "router", x: 480, y: 720 },
      { id: "exam", label: "CCNA 200-301", kind: "server", x: 960, y: 360 },
    ],
    links: [
      { from: "you", to: "lessons", medium: "copper" },
      { from: "you", to: "labs", medium: "copper" },
      { from: "lessons", to: "exam", medium: "fiber" },
      { from: "labs", to: "exam", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "Exam",
      caption: "CCNA is one exam, 200-301, booked through Pearson VUE and taken at a test centre or online from home with a webcam. It lasts 120 minutes. Cisco does not publish the number of questions or the exact pass mark. The certification is valid for three years.",
      show: ["you", "exam"],
      highlight: ["exam"],
      facts: [{ label: "Topic", value: "the exam" }, { label: "Detail", value: "200-301, 120 minutes" }],
      detail: [
        { p: "You cannot go back to an earlier question once you have moved on, so answer each one before continuing. The price is set by Cisco and varies by country; check the current price when you book." },
      ],
    },
    {
      title: "Versions",
      caption: "Version 1.1 of the exam is live now. Version 2.0 replaces it on 3 February 2027. Version 2.0 puts more weight on troubleshooting, many topics now begin with troubleshoot or diagnose, and adds AI agents and prompts, management approaches, Ansible and layer 2 security such as storm control and RA guard.",
      show: ["lessons", "exam"],
      highlight: ["lessons"],
      facts: [{ label: "Topic", value: "v1.1 and v2.0" }, { label: "Detail", value: "change on 3 February 2027" }],
      detail: [
        { p: "This course covers the topics of both versions, so it prepares you for whichever you sit. If you sit the exam before 3 February 2027 you take version 1.1; from that date, version 2.0. Always check Cisco's official exam topics page before booking." },
      ],
    },
    {
      title: "Questions",
      caption: "Most questions are multiple choice, with one answer or several; the question says how many to pick. Drag and drop asks you to match or order items, such as severity levels or OSPF states. Some questions show an exhibit, such as show command output, that you must read carefully.",
      show: ["you", "exam"],
      highlight: ["you"],
      facts: [{ label: "Topic", value: "question types" }, { label: "Detail", value: "choice, drag and drop, exhibits" }],
      detail: [
        { p: "Read the last line of a question first, so you know what you are looking for in a long exhibit. Wrong answers often use a real command in the wrong place, which is why the For the exam notes in this course stress exact details." },
      ],
    },
    {
      title: "Simulations",
      caption: "Simulations give you devices to configure or troubleshoot in a simplified command line, for example fix an OSPF neighbour or apply an ACL. They take longer, so leave time for them. The only real preparation is typing commands many times, in Packet Tracer or real equipment.",
      show: ["you", "labs", "exam"],
      highlight: ["labs"],
      flow: { from: "you", to: "labs", label: "practise commands", tone: "request" },
      facts: [{ label: "Topic", value: "simulations" }, { label: "Detail", value: "hands-on, practise in labs" }],
      detail: [
        { p: "In a simulation, help with ? and Tab may be limited, so know commands well. Check your work with show commands before moving on, and save the configuration if the task says so. The capstone in lesson 184 is good practice." },
      ],
    },
    {
      title: "Plan",
      caption: "Twelve weeks at about an hour a day covers the course with time to review. Each week, work through the lessons, type the commands in Packet Tracer where it supports them, and end with practice questions on those topics. Spend the last two weeks on weak areas, the capstone and full practice exams.",
      show: ["you", "lessons", "labs"],
      highlight: ["lessons"],
      facts: [{ label: "Topic", value: "12-week plan" }, { label: "Detail", value: "lessons, labs, practice" }],
      detail: [
        { code: "week  lessons\n1     0 to 33\n2     34 to 63\n3     64 to 82\n4     83 to 96\n5     97 to 108\n6     109 to 122\n7     123 to 136\n8     137 to 147\n9     148 to 157\n10    158 to 175\n11    176 to 181, review weak areas\n12    lesson 184, full practice exams", lang: "text" },
        { p: "Subnetting, lessons 57 to 61, deserves daily practice from week 2 onwards until it is fast; it appears in many questions in disguise. Your progress through the course is saved in this browser, so you can see what is left." },
      ],
    },
    {
      title: "Exam day",
      caption: "Sleep well, arrive early or test your online setup the day before, and bring the identification the booking asks for. Watch the clock: about a minute per question, more for simulations. If you do not pass, the score report shows your weak areas; review them and try again.",
      show: ["you", "exam"],
      highlight: ["exam"],
      facts: [{ label: "Topic", value: "exam day" }, { label: "Detail", value: "time, calm, score report" }],
      detail: [
        { p: "Many people pass on their second attempt; the first one teaches exactly what the exam is like. Whatever the result, what you learnt in this course is what makes you useful on a real network." },
        { warn: "Key points: CCNA is exam 200-301, 120 minutes, booked through Pearson VUE, valid for three years. Version 2.0 replaces 1.1 on 3 February 2027, with more troubleshooting, AI and automation. Expect multiple choice, drag and drop, exhibits and simulations. Practise commands in Packet Tracer and follow a steady plan." },
      ],
    },
  ],
};
