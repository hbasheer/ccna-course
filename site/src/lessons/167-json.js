export default {
  id: "167-json",
  number: 167,
  title: "JSON: how network data is written",
  track: "Automation",
  summary: "Learn to read JSON, the format controllers, APIs and automation tools use to exchange data. Build up an interface's data from objects, keys and values, use the six value types, nest objects and arrays, find one value by following its path, spot the error in three broken examples, and see why spaces do not matter.",
  kind: "exercise",
  learn: [
    "How JSON objects hold keys and values",
    "The six types a JSON value can have",
    "How arrays and nested objects build up structure",
    "How to find one value by following its path",
    "The mistakes that make JSON invalid",
  ],
  intro: [
    { p: "Show commands are written for people: columns, spacing and words that a script finds hard to read reliably. When a controller or API exchanges data with a program, it uses a structured format instead. The most common is JSON, JavaScript Object Notation. The lessons that follow build on it." },
    { p: "Think of a form with labelled boxes: name, address, phone. Anyone, or any program, can find the phone number by its label instead of guessing which line it is on. JSON is that form, written as text. Here R1's interfaces are described in JSON, as an API would return them." },
  ],
  diagram: {
    nodes: [
      { id: "script", label: "Script", kind: "laptop", x: 0, y: 360 },
      { id: "api", label: "API", kind: "service", x: 640, y: 360 },
      { id: "r1", label: "R1", kind: "router", x: 1280, y: 360 },
    ],
    links: [
      { from: "script", to: "api", medium: "copper" },
      { from: "api", to: "r1", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "Object",
      caption: "A JSON object sits between curly braces and holds pairs of a key and a value, separated by a colon. Pairs are separated by commas. Keys are always text in double quotes. This object describes one of R1's interfaces with four pairs.",
      show: ["script", "api", "r1"],
      highlight: ["api"],
      facts: [{ label: "Part", value: "object" }, { label: "Written as", value: "{ \"key\": value }" }],
      detail: [
        { code: "{\n  \"name\": \"GigabitEthernet0/0/0\",\n  \"description\": \"Office LAN\",\n  \"enabled\": true,\n  \"mtu\": 1500\n}", lang: "json" },
        { p: "Read it as: the name is GigabitEthernet0/0/0, the description is Office LAN, it is enabled, and its MTU is 1500. The order of the pairs does not matter." },
      ],
    },
    {
      title: "Types",
      caption: "A value has one of six types: a string of text in double quotes, a number without quotes, true or false, null for no value, an object, or an array. Above, \"Office LAN\" is a string, 1500 a number and true a boolean, which is the name for true or false.",
      show: ["script", "api"],
      highlight: ["script"],
      facts: [{ label: "Part", value: "value types" }, { label: "Written as", value: "string, number, boolean, null, object, array" }],
      detail: [
        { code: "\"192.168.1.1\"      string\n1500               number\ntrue               boolean\nnull               no value\n{ }                object\n[ ]                array", lang: "text" },
        { p: "An address is a string, because 192.168.1.1, with its three dots, is not a number; \"1500\" in quotes would also be a string, not a number, and a program would treat it differently." },
      ],
    },
    {
      title: "Nesting",
      caption: "Arrays sit between square brackets and hold a list of values in order. Objects and arrays can contain each other. Here the whole device is an object; its interfaces key holds an array; each item in the array is an object for one interface.",
      show: ["script", "api", "r1"],
      highlight: ["r1"],
      facts: [{ label: "Part", value: "arrays and nesting" }, { label: "Written as", value: "[ item, item ]" }],
      detail: [
        { code: "{\n  \"hostname\": \"R1\",\n  \"interfaces\": [\n    {\n      \"name\": \"GigabitEthernet0/0/0\",\n      \"address\": \"192.168.1.1\",\n      \"enabled\": true\n    },\n    {\n      \"name\": \"GigabitEthernet0/0/1\",\n      \"address\": \"192.168.2.1\",\n      \"enabled\": false\n    }\n  ]\n}", lang: "json" },
        { p: "Indentation shows the structure to people: each level of braces or brackets is indented a little further." },
      ],
    },
    {
      title: "Path",
      caption: "To find one value, follow the path from the outside in. Is GigabitEthernet0/0/1 enabled? Open interfaces, take the second item, read enabled: false. Programs write this path as interfaces[1].enabled, because they count list items from 0.",
      show: ["script", "api"],
      highlight: ["script"],
      flow: { from: "script", to: "api", label: "interfaces[1].enabled", tone: "request" },
      facts: [{ label: "Part", value: "path to a value" }, { label: "Written as", value: "interfaces[1].enabled" }],
      detail: [
        { p: "interfaces[0].address is 192.168.1.1 and hostname is R1. Reading JSON mostly means following paths like these, which lesson 170 does in Python." },
      ],
    },
    {
      title: "Broken",
      caption: "JSON is strict: one wrong character and a program rejects the whole thing. Try to spot the error in each of these three examples before reading the answers below them.",
      show: ["script", "api"],
      highlight: ["api"],
      facts: [{ label: "Part", value: "spot the error" }, { label: "Written as", value: "three broken examples" }],
      detail: [
        { code: "{ \"name\": \"Gi0/0/0\", \"enabled\": true, }", lang: "text" },
        { code: "{ 'name': 'Gi0/0/0' }", lang: "text" },
        { code: "{ \"name\": \"Gi0/0/0\" \"enabled\": true }", lang: "text" },
        { p: "The first has a comma after the last pair, which JSON does not allow. The second uses single quotes; JSON only accepts double quotes. The third is missing the comma between the two pairs. Online JSON validators and code editors point straight at such errors." },
      ],
    },
    {
      title: "Spaces",
      caption: "Spaces and line breaks outside strings mean nothing to a program. The same data can be pretty-printed over many lines for people, or squeezed onto one line to save space, as APIs often send it. Both are identical JSON.",
      show: ["script", "api", "r1"],
      highlight: ["api"],
      facts: [{ label: "Part", value: "whitespace" }, { label: "Written as", value: "pretty or compact" }],
      detail: [
        { code: "{\"name\":\"GigabitEthernet0/0/0\",\"enabled\":true,\"mtu\":1500}", lang: "json" },
        { p: "Ansible, in lesson 172, uses YAML, which expresses the same structures with indentation instead of braces. XML is an older format used by NETCONF in lesson 169." },
        { warn: "For the exam: interpret JSON. Objects are in curly braces with \"key\": value pairs separated by commas; arrays are in square brackets; keys and strings use double quotes; values can be strings, numbers, true, false, null, objects or arrays. Whitespace is ignored; a trailing comma, single quotes or a missing comma make JSON invalid." },
      ],
    },
  ],
  checklist: [
    { id: "object", text: "Write a JSON object describing one interface with a name, an address and enabled." },
    { id: "types", text: "Name the six types of JSON value and give an example of each." },
    { id: "array", text: "Add a second interface by turning your object into an item of an array." },
    { id: "path", text: "Write the path to the address of the second interface in the R1 example." },
    { id: "errors", text: "Find and fix the error in each of the three broken examples." },
  ],
};
