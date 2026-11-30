export default {
  id: "171-netmiko-napalm",
  number: 171,
  title: "Netmiko and NAPALM",
  track: "Automation",
  summary: "Connect Python to real routers and switches. Netmiko logs in over SSH and runs commands for you, handling prompts and paging, sends configuration to many devices, and can turn show output into data. NAPALM goes further: the same functions return the same facts from Cisco, Juniper or Arista devices, and configuration changes can be compared before they are committed.",
  kind: "walkthrough",
  learn: [
    "What Netmiko does when a script logs in over SSH",
    "How to run show commands and send configuration with Netmiko",
    "How to turn show output into structured data",
    "How NAPALM gives the same facts from different vendors",
    "How NAPALM compares and commits configuration safely",
  ],
  intro: [
    { p: "Lesson 170 wrote a report from a JSON file. Many devices have no API like RESTCONF, but every one has SSH. Two Python libraries make SSH automation practical: Netmiko, which drives the CLI for you, and NAPALM, which hides the differences between vendors behind one set of functions." },
    { p: "Think of an assistant who knows how to talk to every supplier. Netmiko is an assistant who can phone any supplier and read out your exact words, then write down the answer. NAPALM is an assistant who also translates, so you ask one question and get the answer in the same form from every supplier. Here a script talks to R1 and the switches." },
  ],
  diagram: {
    nodes: [
      { id: "script", label: "Python script", kind: "laptop", x: 0, y: 360 },
      { id: "r1", label: "R1 192.168.1.1, Cisco", kind: "router", x: 640, y: 0 },
      { id: "sw1", label: "SW1 192.168.99.11, Cisco", kind: "switch", x: 640, y: 720 },
      { id: "other", label: "Firewall, another vendor", kind: "firewall", x: 1280, y: 360 },
    ],
    links: [
      { from: "script", to: "r1", medium: "copper" },
      { from: "script", to: "sw1", medium: "copper" },
      { from: "script", to: "other", medium: "copper" },
    ],
  },
  steps: [
    {
      title: "SSH",
      caption: "A script can use SSH like a person: log in, wait for the prompt, type a command, read the output. Doing this by hand in code is fiddly: prompts differ, enable mode needs a password, and long output pauses at --More--. Netmiko handles all of that for many device types.",
      show: ["script", "r1", "sw1"],
      highlight: ["script"],
      facts: [{ label: "Library", value: "SSH automation" }, { label: "Gives", value: "prompts and paging handled" }],
      detail: [
        { code: "pip install netmiko napalm", lang: "bash", where: "host" },
        { p: "pip installs Python libraries. Netmiko uses the SSH set up in lesson 136 and the admin user from lesson 134; nothing needs to be added for Netmiko; NAPALM's change functions on IOS also need ip scp server enable and an archive configured." },
      ],
    },
    {
      title: "Netmiko",
      caption: "With Netmiko, a dictionary describes the device: its type, address and login. ConnectHandler logs in, send_command runs a show command and returns its output as text, and the connection closes when the with block ends. The password is asked for at run time, never written in the script.",
      show: ["script", "r1"],
      highlight: ["r1"],
      flow: { from: "script", to: "r1", label: "SSH: show ip interface brief", tone: "request" },
      facts: [{ label: "Library", value: "Netmiko" }, { label: "Gives", value: "send_command" }],
      detail: [
        { code: "from getpass import getpass\nfrom netmiko import ConnectHandler\n\nr1 = {\n    \"device_type\": \"cisco_ios\",\n    \"host\": \"192.168.1.1\",\n    \"username\": \"admin\",\n    \"password\": getpass(\"Password: \"),\n}\n\nwith ConnectHandler(**r1) as conn:\n    output = conn.send_command(\"show ip interface brief\")\n    print(output)", lang: "python" },
        { p: "device_type tells Netmiko which kind of CLI to expect; cisco_ios covers IOS and IOS XE, and there are types for many other vendors. The output printed is the command's output, as in lesson 155, without the prompt." },
      ],
    },
    {
      title: "Config",
      caption: "send_config_set enters configuration mode, sends a list of lines and leaves again; save_config saves the running configuration. Put the device dictionaries in a list and loop over them, and the NTP change from lesson 163 reaches every switch.",
      show: ["script", "r1", "sw1"],
      highlight: ["sw1"],
      flow: { from: "script", to: "sw1", label: "ntp server 203.0.113.124", tone: "request" },
      facts: [{ label: "Library", value: "Netmiko" }, { label: "Gives", value: "send_config_set" }],
      detail: [
        { code: "commands = [\"no ntp server 203.0.113.123\", \"ntp server 203.0.113.124\"]\n\nfor device in devices:\n    with ConnectHandler(**device) as conn:\n        conn.send_config_set(commands)\n        conn.save_config()\n        print(device[\"host\"], \"done\")", lang: "python" },
        { p: "devices is a list of dictionaries like r1 above, perhaps built from the JSON file of lesson 170. A real script also catches errors, so one unreachable switch is reported instead of stopping the loop." },
      ],
    },
    {
      title: "Parse",
      caption: "Text output is hard for a script to use. With use_textfsm=True, Netmiko runs the output through a ready-made template and returns structured data instead: a list with one dictionary per interface, ready for loops and reports.",
      show: ["script", "r1"],
      highlight: ["script"],
      facts: [{ label: "Library", value: "TextFSM templates" }, { label: "Gives", value: "text into data" }],
      detail: [
        { code: "interfaces = conn.send_command(\"show ip interface brief\", use_textfsm=True)\n\n[\n  {\"interface\": \"GigabitEthernet0/0/0\", \"ip_address\": \"192.168.1.1\", \"status\": \"up\", \"proto\": \"up\"},\n  {\"interface\": \"GigabitEthernet0/0/1\", \"ip_address\": \"192.168.2.1\", \"status\": \"administratively down\", \"proto\": \"down\"}\n]", lang: "python" },
        { p: "The templates come from a community collection called ntc-templates, covering hundreds of show commands. This turns screen scraping into something almost as tidy as the JSON of an API." },
      ],
    },
    {
      title: "NAPALM",
      caption: "NAPALM offers the same functions for every vendor it supports. get_facts returns the hostname, model, software version and uptime in the same form whether the device runs Cisco IOS, Junos or Arista EOS. The script does not need to know each vendor's commands.",
      show: ["script", "r1", "sw1", "other"],
      highlight: ["other"],
      flow: { from: "script", to: "other", label: "get_facts, any vendor", tone: "request" },
      facts: [{ label: "Library", value: "NAPALM" }, { label: "Gives", value: "same facts, any vendor" }],
      detail: [
        { code: "from getpass import getpass\nfrom napalm import get_network_driver\n\npassword = getpass(\"Password: \")\ndriver = get_network_driver(\"ios\")\nwith driver(\"192.168.1.1\", \"admin\", password) as device:\n    facts = device.get_facts()\n    print(facts[\"hostname\"], facts[\"model\"], facts[\"os_version\"])", lang: "python" },
        { p: "Changing \"ios\" to \"junos\", \"eos\" or \"nxos_ssh\" is all it takes to talk to another platform. Other functions include get_interfaces, get_arp_table and get_bgp_neighbors." },
      ],
    },
    {
      title: "Changes",
      caption: "NAPALM also handles configuration safely. load_merge_candidate stages new lines, compare_config shows what will be sent, and only then commit_config applies it, or discard_config throws it away. rollback undoes the last commit.",
      show: ["script", "r1"],
      highlight: ["r1"],
      facts: [{ label: "Library", value: "NAPALM" }, { label: "Gives", value: "compare, commit, rollback" }],
      detail: [
        { code: "device.load_merge_candidate(config=\"ntp server 203.0.113.124\")\nprint(device.compare_config())\ndevice.commit_config()", lang: "python" },
        { p: "Seeing the difference before committing is the safety check lesson 163 asked for. Ansible, in lesson 172, has its own SSH connection for network devices and a NAPALM module." },
        { warn: "Key points: Netmiko automates the CLI over SSH, handling logins, prompts and paging; send_command runs show commands, send_config_set sends configuration, and TextFSM templates turn output into data. NAPALM gives one set of functions across vendors, such as get_facts, and safe changes with compare_config, commit_config and rollback." },
      ],
    },
  ],
};
