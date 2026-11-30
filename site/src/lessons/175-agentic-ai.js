export default {
  id: "175-agentic-ai",
  number: 175,
  title: "Agentic AI and good prompts for network work",
  track: "Automation",
  summary: "Meet AI agents that do more than answer: they plan, run tools such as show commands, read the results and propose a fix. Learn the guardrails that keep them safe, read-only access, human approval and logging, then learn to write good prompts by choosing a persona, giving context and data, asking for a format, and deciding what data is safe to share.",
  kind: "walkthrough",
  learn: [
    "What makes an AI agent different from a chat assistant",
    "How an agent gathers show output and proposes a fix",
    "Which guardrails keep agents safe on a network",
    "How persona, context and format make a prompt better",
    "How data sensitivity decides what goes into a prompt",
  ],
  intro: [
    { p: "Lesson 174 showed generative AI answering questions. The next step is agentic AI: an assistant that can use tools, such as running commands or calling the controller's API from lesson 168, and keep going step by step until it reaches a goal. It is powerful, and it needs clear limits." },
    { p: "Think of a new junior engineer. You can let them look at anything and report back, but you check their plan before they change a production router, and you give them clear, complete instructions. Here office users report a slow internet connection, and an engineer asks an AI agent to investigate R1." },
  ],
  diagram: {
    nodes: [
      { id: "engineer", label: "Engineer", kind: "laptop", x: 0, y: 360 },
      { id: "agent", label: "AI agent", kind: "bot", x: 520, y: 360 },
      { id: "tools", label: "Read-only tools", kind: "service", x: 1040, y: 0 },
      { id: "r1", label: "R1", kind: "router", x: 1040, y: 720 },
    ],
    links: [
      { from: "engineer", to: "agent", medium: "copper" },
      { from: "agent", to: "tools", medium: "copper" },
      { from: "tools", to: "r1", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "Agent",
      caption: "An AI agent combines a language model with tools and a loop. Given a goal, it plans a step, uses a tool, reads the result, and decides the next step, repeating until it has an answer. A chat assistant only talks; an agent acts.",
      show: ["engineer", "agent", "tools"],
      highlight: ["agent"],
      facts: [{ label: "Topic", value: "AI agent" }, { label: "Key idea", value: "plan, act, observe, repeat" }],
      detail: [
        { p: "Tools are defined actions the agent is allowed to call, such as run a show command, query monitoring data or open a ticket. The agent can only do what its tools allow." },
      ],
    },
    {
      title: "Gather",
      caption: "The agent runs show interfaces on R1's provider link through a read-only tool, sees CRC errors climbing, runs show logging and finds the link flapping since the morning. It reports: probable cable or optic fault on Gi0/1/0, with the evidence, and proposes clearing counters and checking the cable.",
      show: ["agent", "tools", "r1"],
      highlight: ["r1"],
      flow: { from: "agent", to: "r1", label: "show interfaces, show logging", tone: "request" },
      facts: [{ label: "Topic", value: "gather and propose" }, { label: "Key idea", value: "evidence, then a fix" }],
      detail: [
        { p: "This is the bottom-up method of lesson 148 and the checklist of lesson 155, done by an agent in seconds. The engineer still judges whether the reasoning holds." },
      ],
    },
    {
      title: "Guardrails",
      caption: "Agents need limits. Give them read-only tools by default; require a person to approve any change before it is made; grant the least access needed, as in lesson 147; log every action; and test changes in a lab first. An agent that can change routers without approval is a risk.",
      show: ["engineer", "agent", "tools", "r1"],
      highlight: ["tools"],
      facts: [{ label: "Topic", value: "guardrails" }, { label: "Key idea", value: "read-only, approval, logs" }],
      detail: [
        { p: "Agents can be misled by what they read: a log line or document containing instructions might try to steer them. Approval steps and limited tools stop a misled agent from causing harm." },
      ],
    },
    {
      title: "Persona",
      caption: "Prompts shape answers. Start by giving a persona, the role the AI should take: act as a senior network engineer reviewing a junior's work. Then state the task clearly and give the context: the device, the symptom, what has already been checked.",
      show: ["engineer", "agent"],
      highlight: ["engineer"],
      facts: [{ label: "Topic", value: "persona and context" }, { label: "Key idea", value: "role, task, background" }],
      detail: [
        { p: "Weak prompt: why is my network slow? Strong prompt: act as a senior network engineer. Users at a branch office report slow access since 9:00. Below is show interfaces output from the branch router's WAN link. Identify likely causes, most likely first, and say which command would confirm each." },
      ],
    },
    {
      title: "Format",
      caption: "Ask for the format you need: a numbered list of steps, a table, a configuration snippet, or JSON for a script. Say who the answer is for, such as a manager or an engineer, and set limits, such as only IOS XE commands or no more than five points.",
      show: ["engineer", "agent"],
      highlight: ["agent"],
      facts: [{ label: "Topic", value: "output format" }, { label: "Key idea", value: "list, table, JSON" }],
      detail: [
        { p: "Adding real data, output, logs or the exact error, helps more than any wording: the model reasons about what you give it instead of guessing. Ask it to say when it is unsure." },
      ],
    },
    {
      title: "Sensitivity",
      caption: "Before sending data to an AI tool, decide how sensitive it is. Public documentation is fine anywhere. Configurations with passwords, keys, customer data or internal addresses need care: remove secrets, use placeholders, or use only a tool your company has approved for that data.",
      show: ["engineer", "agent"],
      highlight: ["engineer"],
      facts: [{ label: "Topic", value: "data sensitivity" }, { label: "Key idea", value: "redact or use approved tools" }],
      detail: [
        { p: "Replace enable secret hashes, SNMP communities, pre-shared keys and usernames with placeholders such as REMOVED before pasting a configuration. Follow your company's rules on which tools may see which data." },
        { warn: "For the exam: agentic AI uses tools in a loop to plan, act and observe toward a goal, such as gathering show output and proposing a fix. Use guardrails: read-only access, human approval for changes, least privilege and logging. Good prompts give a persona, a clear task, context and data, and a desired format; consider data sensitivity and remove secrets before sharing." },
      ],
    },
  ],
};
