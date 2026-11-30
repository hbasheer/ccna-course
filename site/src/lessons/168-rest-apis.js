export default {
  id: "168-rest-apis",
  number: 168,
  title: "REST APIs: verbs, CRUD, authentication and encoding",
  track: "Automation",
  summary: "Talk to a network controller the way programs do. Learn what a REST API is, map the HTTP verbs GET, POST, PUT, PATCH and DELETE to create, read, update and delete, authenticate with basic credentials, API keys or a token, read a request and a JSON response, create a VLAN with POST, and understand the status codes that come back.",
  kind: "walkthrough",
  learn: [
    "What a REST API is and what makes it RESTful",
    "How HTTP verbs map to CRUD operations",
    "The common ways to authenticate to an API",
    "How requests and responses carry JSON",
    "What the main HTTP status codes mean",
  ],
  intro: [
    { p: "Lesson 165 said scripts talk to controllers through northbound REST APIs, and lesson 167 explained the JSON they exchange. A REST API uses the same HTTP your browser uses, from lesson 25, but instead of web pages for people it sends and receives data for programs." },
    { p: "Think of a restaurant that takes orders through a hatch. There is a menu of things you can ask for, a fixed way to ask, a ticket proving you are a customer, and every order gets a clear answer: here it is, not available, or you are not allowed. Here a script talks to the network controller at 192.168.99.30." },
  ],
  diagram: {
    nodes: [
      { id: "script", label: "Script", kind: "laptop", x: 0, y: 360 },
      { id: "ctrl", label: "Controller API 192.168.99.30", kind: "service", x: 640, y: 360 },
      { id: "sw1", label: "SW1", kind: "switch", x: 1280, y: 0 },
      { id: "sw2", label: "SW2", kind: "switch", x: 1280, y: 720 },
    ],
    links: [
      { from: "script", to: "ctrl", medium: "copper" },
      { from: "ctrl", to: "sw1", medium: "copper" },
      { from: "ctrl", to: "sw2", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "REST",
      caption: "An API, application programming interface, lets one program use another. A REST API does it over HTTP or HTTPS. Each thing it manages, such as the device list or one VLAN, is a resource with its own address, a URL, and every request carries everything needed to answer it.",
      show: ["script", "ctrl"],
      highlight: ["ctrl"],
      facts: [{ label: "Idea", value: "REST API" }, { label: "Example", value: "/api/v1/devices" }],
      detail: [
        { p: "That last property is called stateless: the server keeps no memory of earlier requests, so each request includes its own authentication. REST stands for representational state transfer." },
      ],
    },
    {
      title: "Verbs",
      caption: "HTTP verbs say what to do with a resource, matching the four basic data operations, CRUD: create, read, update and delete. POST creates, GET reads, PUT replaces and PATCH changes part of a resource, and DELETE removes it.",
      show: ["script", "ctrl"],
      highlight: ["script"],
      facts: [{ label: "Idea", value: "verbs and CRUD" }, { label: "Example", value: "GET reads, POST creates" }],
      detail: [
        { code: "CRUD     HTTP verb\ncreate   POST\nread     GET\nupdate   PUT, PATCH\ndelete   DELETE", lang: "text" },
        { p: "GET never changes anything, so it is safe to repeat. PUT sends the whole new version of a resource; PATCH sends only the fields that change." },
      ],
    },
    {
      title: "Auth",
      caption: "APIs must know who is asking. Basic authentication sends a username and password with each request; an API key is a long secret string issued for a program; a token is obtained once by logging in and then sent with every request in the Authorization header until it expires.",
      show: ["script", "ctrl"],
      highlight: ["ctrl"],
      flow: { from: "script", to: "ctrl", label: "log in, receive a token", tone: "request" },
      facts: [{ label: "Idea", value: "authentication" }, { label: "Example", value: "basic, API key, token" }],
      detail: [
        { code: "POST /api/v1/auth/token HTTP/1.1\nHost: 192.168.99.30\nAuthorization: Basic YXV0b21hdGlvbjpTM2NyZXQtUGhyYXNlLTIwMjY=\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\"token\": \"a8f3c1e9b27d4f60\"}", lang: "http" },
        { p: "Basic authentication only encodes the credentials, it does not encrypt them, so APIs must always use HTTPS. OAuth is a more elaborate token system used by cloud services. Tokens and keys are as sensitive as passwords." },
      ],
    },
    {
      title: "GET",
      caption: "To list the devices, the script sends GET to /api/v1/devices with its token. The controller answers 200 OK and a JSON body: an object holding a devices array, with one object per device. The script can now loop through the devices, as lesson 170 shows.",
      show: ["script", "ctrl", "sw1", "sw2"],
      highlight: ["script"],
      flow: { from: "ctrl", to: "script", label: "200 OK, JSON list", tone: "response" },
      facts: [{ label: "Idea", value: "read with GET" }, { label: "Example", value: "200 OK and JSON" }],
      detail: [
        { code: "GET /api/v1/devices HTTP/1.1\nHost: 192.168.99.30\nAuthorization: Bearer a8f3c1e9b27d4f60\nAccept: application/json\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\"devices\": [{\"hostname\": \"SW1\", \"address\": \"192.168.99.11\", \"reachable\": true}, {\"hostname\": \"SW2\", \"address\": \"192.168.99.12\", \"reachable\": true}]}", lang: "http" },
        { p: "The Accept header asks for JSON. These paths are typical of a controller API; each product documents its own, often with a page where you can try requests in the browser." },
      ],
    },
    {
      title: "POST",
      caption: "To create VLAN 30 on the switches, the script sends POST with a JSON body describing the new VLAN, and Content-Type: application/json to say how the body is encoded. The controller answers 201 Created and pushes the VLAN to the devices through its southbound interface.",
      show: ["script", "ctrl", "sw1", "sw2"],
      highlight: ["sw1", "sw2"],
      flow: { from: "script", to: "ctrl", label: "POST VLAN 30", tone: "request" },
      facts: [{ label: "Idea", value: "create with POST" }, { label: "Example", value: "201 Created" }],
      detail: [
        { code: "POST /api/v1/vlans HTTP/1.1\nHost: 192.168.99.30\nAuthorization: Bearer a8f3c1e9b27d4f60\nContent-Type: application/json\n\n{\"id\": 30, \"name\": \"VOICE\"}\n\nHTTP/1.1 201 Created", lang: "http" },
        { p: "JSON is the usual encoding, but APIs may also accept XML or YAML; Content-Type says which one the request body uses, and Accept which one the client wants back." },
      ],
    },
    {
      title: "Status",
      caption: "Every response starts with a status code. 2xx means success: 200 OK, 201 Created, 204 No Content. 4xx means the client made a mistake: 400 Bad Request, 401 Unauthorized for a missing or expired token, 403 Forbidden, 404 Not Found. 5xx means the server failed.",
      show: ["script", "ctrl"],
      highlight: ["script"],
      facts: [{ label: "Idea", value: "status codes" }, { label: "Example", value: "2xx, 4xx, 5xx" }],
      detail: [
        { p: "A script should always check the status code before trusting the body. A 401 after an hour usually just means the token expired and the script must log in again." },
        { warn: "For the exam: REST APIs use HTTP and are stateless; resources are identified by URLs. CRUD maps to verbs: create POST, read GET, update PUT or PATCH, delete DELETE. Authentication uses basic credentials, API keys or tokens, always over HTTPS. Data is usually encoded as JSON, sometimes XML or YAML. Status codes: 2xx success, 4xx client error, 5xx server error." },
      ],
    },
  ],
};
