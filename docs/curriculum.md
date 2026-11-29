# Curriculum map

## What this is

A bilingual (Arabic and English) interactive course that teaches the whole of
[roadmap.sh/network-engineer](https://roadmap.sh/network-engineer) and every Cisco CCNA 200-301
exam topic, written for people with **no technical background**. Nothing is assumed: the course
starts with what a bit is and how to open a terminal, and every topic gets its own explanation,
big or small.

The site engine, lesson format and layout come from `~/Projects/web-pentest-course`. This file
replaces nothing there; it is the plan for this course only.

## How the two sources map

- **Backbone: roadmap.sh.** The tracks follow the roadmap from top to bottom. All 196 topic nodes
  are listed in [`roadmap-topics.txt`](roadmap-topics.txt), fetched from roadmap.sh's own API on
  2026-11-29. Three labels appear twice on the roadmap (Access Points, Transport, Application), so
  they carry a suffix: `access-points/devices`, `transport/osi` and so on.
- **CCNA depth on top.** Every CCNA item is in [`ccna-topics.txt`](ccna-topics.txt), copied from
  Cisco's official PDFs. Where a roadmap topic and a CCNA item overlap, one lesson covers both.
  Where the CCNA goes deeper (IOS configuration, OSPF, STP, ACLs, wireless controllers), the CCNA
  sets the depth and the topic gets extra lessons.
- **Both CCNA blueprints.** v1.1 is the live exam today. Cisco's v2.0 replaces it on
  **3 February 2027**. The course covers the union of both, so it stays valid for either exam.
  Plain keys (`1.6`) are v1.1. Keys starting `v2:` (`v2:1.3`) are v2.0.
- **Extra tracks the roadmap does not draw.** Track 0 (absolute basics), part of track 7 (the
  Cisco command line) and track 12 (IP services on the router) exist because a beginner cannot do
  the CCNA without them. They are marked as additions.
- The coverage check at the end lists every roadmap key and every CCNA key with the lessons that
  cover it. It is generated from the tables below by a script, not by hand.

## Who it is for, and what that changes

- **Plain words first.** Every lesson opens with an everyday picture (letters and envelopes,
  roads and junctions, a receptionist) before any term. A technical term is introduced once,
  explained, and then used consistently.
- **Small lessons.** Dense topics are split. OSPF is six lessons, subnetting is seven, STP is
  four. A lesson is 6 to 10 steps, readable in 15 to 25 minutes.
- **Nothing to install to start.** Tracks 0 to 6 need only a browser and the computer the learner
  already has. Cisco configuration is shown in the lesson's simulated terminal with realistic IOS
  output, so no Cisco device or licence is needed to follow along.
- **Exercises are safe and read-only.** They look at the learner's own computer (`ipconfig`,
  `ping`, `nslookup`, the browser's padlock). They never change network settings. Every exercise
  gives the Windows, macOS and Linux version of each command.
- **Exam traps.** Each CCNA lesson ends with the two or three things the exam likes to trick
  people on.

## Lesson kinds

| Kind | What the learner does |
|---|---|
| walkthrough | Steps through the animated diagram and the simulated terminal or browser. Nothing to run. |
| exercise | The walkthrough, then a short checklist done on their own computer or with pen and paper. |
| lab | The walkthrough, then a hands-on lab. None are marked yet, because the lab platform is an open question (see the end). Lessons marked "(lab later)" are the best candidates. |

## Diagram nodes this course needs

The engine has browser, attacker, server, db, service and bot nodes. Networking needs new ones in
the same isometric style: **router, switch (layer 2 and layer 3), hub, firewall, access point,
wireless controller, PC, laptop, phone, printer, IP phone, modem, cloud, and a cable/link style for
copper, fiber, trunk and wireless**. These are built before the first lesson that uses them.

---

## Track 0. Start here (addition)

4 lessons, 0 to 3. The basics a non-technical learner needs before the roadmap begins.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 0 | `00-start-here` | Start here: what a network engineer does, and how this course works | exercise | `introduction` | | A day in the life: a laptop, a switch, a router and the internet. A tour of steps, the simulated terminal and the checklist. |
| 1 | `01-binary` | Counting like a computer: bits, bytes and binary | exercise | | | Eight light switches become a byte. Convert 192, 168 and your age to binary on paper, then check with your calculator's programmer mode. |
| 2 | `02-hex` | Hexadecimal: a short way to write binary | exercise | | | One hex digit stands for four switches. Convert a MAC address fragment and check it in the calculator. |
| 3 | `03-terminal` | Your first terminal: Command Prompt, PowerShell and Terminal | exercise | | | Open the terminal on your own system and run `hostname` and `whoami`. Learn what a command, an argument and output are. |

## Track 1. Introduction and basic terminology

8 lessons, 4 to 11.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 4 | `04-how-the-internet-works` | What happens when you open a website | walkthrough | `how-does-the-internet-work` | | A phone asks for a page; follow it through Wi-Fi, the home router, the provider, the server and back. |
| 5 | `05-clients-servers-hosts` | Clients, servers and hosts | walkthrough | `client`, `server`, `host` | `1.1.f`, `1.1.g` | A shop: customers (clients) ask, the shop (server) answers, and everyone with an address is a host or endpoint. |
| 6 | `06-packets-frames-protocols` | Packets, frames and protocols: how data is wrapped | walkthrough | `package`, `frame`, `protocol` | | A letter goes into an envelope, then into a mail bag. Each wrapper is a protocol with its own rules. |
| 7 | `07-speed-words` | Bandwidth, latency and throughput | exercise | `bandwidth`, `latency`, `throughput` | | A motorway: lanes (bandwidth), travel time (latency), cars that actually arrive (throughput). Ping a website and read the milliseconds. |
| 8 | `08-ip-and-mac` | The two addresses every device has: IP and MAC | exercise | `ip-address`, `mac-address` | | A street address that can change and a serial number that cannot. Find both on your own computer. |
| 9 | `09-arp` | ARP: finding the MAC behind an IP | exercise | `arp` | | A laptop shouts "who has 192.168.1.1?" and the router answers. Read your ARP table with `arp -a`. |
| 10 | `10-ports-sockets` | Ports and sockets: which program gets the data | exercise | `port`, `socket` | | One building, many doors: web on 443, email on 993. List the connections your browser has open. |
| 11 | `11-cables-and-media` | Copper, fiber and radio: transmission media | walkthrough | `transmission-media-types` | `1.3`, `1.3.a`, `1.3.b` | Twisted pair categories, RJ45, straight and crossover, single-mode vs multimode fiber, shared media vs point-to-point. |

## Track 2. What are networks

3 lessons, 12 to 14.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 12 | `12-network-sizes` | What a network is, and its sizes: PAN, LAN, MAN and WAN | walkthrough | `what-are-networks`, `pan`, `lan`, `man`, `wan` | `1.2.d` | The same picture zooms out: earbuds and phone, an office, a city, the world. |
| 13 | `13-special-networks` | WLAN, SAN, VPN and cloud networks | walkthrough | `wlan`, `san`, `vpn`, `cloud` | `1.2.f` | Four networks named by what they do rather than how big they are. |
| 14 | `14-client-server-p2p` | Client-server and peer-to-peer networks | walkthrough | `client-server-network`, `peer-to-peer-network` | | A shop with a till vs a group of friends swapping files directly. Strengths and weak spots of each. |

## Track 3. Network devices

5 lessons, 15 to 19.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 15 | `15-network-devices` | A tour of network devices | walkthrough | `network-devices` | `1.1` | Every box in a small office lit up in turn, with one sentence on its job. |
| 16 | `16-hubs-switches` | Hubs and switches | walkthrough | `hub`, `switches` | `1.1.b` | A hub repeats every frame to everyone; a switch learns who is where. Layer 2 vs layer 3 switches. |
| 17 | `17-routers-modems` | Routers and modems | walkthrough | `routers`, `modems` | `1.1.a` | The modem translates the line; the router chooses the road between networks. |
| 18 | `18-aps-firewalls-poe` | Access points, controllers, firewalls and PoE | walkthrough | `access-points/devices` | `1.1.c`, `1.1.d`, `1.1.e`, `1.1.h` | An AP bridges radio to cable, a controller manages many APs, a firewall and IPS guard the door, and PoE powers devices through the cable. |
| 19 | `19-home-router` | Your home router is five devices in one (SOHO) | exercise | | `1.2.e` | Split the home box into modem, router, switch, AP and firewall. Find your default gateway and open its admin page to look, without changing anything. |

## Track 4. Network models

3 lessons, 20 to 22.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 20 | `20-osi-lower` | The OSI model, part 1: layers 1 to 3 | walkthrough | `osi-model`, `physical`, `data-link`, `network` | | A message goes down the bottom three floors of a building: signals, frames with MACs, packets with IPs. |
| 21 | `21-osi-upper` | The OSI model, part 2: layers 4 to 7 | walkthrough | `transport/osi`, `session`, `presentation`, `application/osi` | | The top four floors: ports and reliability, sessions, formats and encryption, the app itself. |
| 22 | `22-tcpip-model` | The TCP/IP model and encapsulation | walkthrough | `tcpip-model`, `network-access`, `internet`, `transport/tcpip`, `application/tcpip` | | The four-layer model the internet actually uses, side by side with OSI, as headers are added and removed. |

## Track 5. Core protocols

11 lessons, 23 to 33.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 23 | `23-tcp` | TCP: reliable delivery and the three-way handshake | walkthrough | `tcp` | `1.5` | SYN, SYN-ACK, ACK, then numbered segments, a lost one resent, and a polite FIN. |
| 24 | `24-udp-icmp` | UDP and ICMP | walkthrough | `udp`, `icmp` | `1.5` | UDP throws postcards and does not wait; ICMP carries "unreachable" and "time exceeded" notes back. TCP vs UDP table for the exam. |
| 25 | `25-http-websocket` | The web: HTTP, HTTPS and WebSocket | exercise | `http--https`, `websocket` | | A request and response read line by line. Open your browser's network tab and find the status codes. |
| 26 | `26-tls` | SSL and TLS: what the padlock means | exercise | `ssl--tls` | | The handshake, the certificate and the chain of trust. Click the padlock on a site and read its certificate. |
| 27 | `27-ssh-telnet` | Remote control: Telnet and SSH | walkthrough | `ssh` | | The same login over Telnet (password visible on the wire) and SSH (only noise visible). |
| 28 | `28-file-transfer` | Moving files: FTP, SFTP, TFTP and SCP | walkthrough | `ftp--sftp` | `4.9` | Four ways to copy a file, compared on ports, passwords and encryption. Why routers still use TFTP. |
| 29 | `29-email` | Email: SMTP, IMAP and POP3 | walkthrough | `smtp--imap` | | A message leaves through SMTP, hops between mail servers, and is read through IMAP. |
| 30 | `30-time` | Keeping time: NTP and SNTP | exercise | `ntp`, `sntp` | | Why a wrong clock breaks logs and certificates. Strata, servers and clients. Check that your own clock is synced. |
| 31 | `31-dns` | DNS: the internet's phone book | exercise | `dns` | `4.3` | A resolver walks root, TLD and authoritative servers, then caches. Run `nslookup` on a site. |
| 32 | `32-dns-records-resolvers` | DNS records and public resolvers | exercise | `cloudflare`, `google`, `opendns`, `quad9` | `v2:4.4` | A, AAAA, CNAME, MX, NS and PTR records. Ask 1.1.1.1, 8.8.8.8, OpenDNS and 9.9.9.9 the same question and compare. |
| 33 | `33-dhcp` | DHCP: how a device gets its address | exercise | `dhcp` | `4.3` | Discover, Offer, Request, Acknowledge. Find your current lease and when it expires. |

## Track 6. Network design principles

5 lessons, 34 to 38.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 34 | `34-design-principles` | Why network design matters: hierarchy and topologies | walkthrough | `network-design-principles` | `1.2` | The same office wired badly, then well. Star, mesh, full mesh and partial mesh. |
| 35 | `35-two-three-tier` | Two-tier and three-tier campus networks | walkthrough | `two-tier`, `three-tier` | `1.2.a`, `1.2.b` | Access, distribution and core layers, then the collapsed core of a smaller site. |
| 36 | `36-spine-leaf` | Spine-leaf data centre networks | walkthrough | `spine-leaf` | `1.2.c` | Every leaf connects to every spine, so any server is two hops from any other. |
| 37 | `37-design-best-practices` | Design best practices: redundancy, documentation and naming | walkthrough | `design-best-practices` | | A checklist applied to a small office: no single point of failure, an IP plan, names and diagrams. |
| 38 | `38-wan-and-cloud` | WANs and on-premises vs cloud | walkthrough | | `1.2.d`, `1.2.f` | Leased lines, broadband, metro Ethernet and internet VPNs joining branch offices; what moves when servers go to the cloud. |

## Track 7. Building a network: simulators, the Cisco CLI and Linux

8 lessons, 39 to 46. Lessons 40 to 43 are an addition.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 39 | `39-simulators` | Practice labs: Packet Tracer, GNS3 and EVE-NG | walkthrough | `network-simulators`, `cisco-packet-tracer`, `gns3`, `eve-ng` | | What each simulator is good at, what it costs and which to pick for the CCNA. |
| 40 | `40-ios-cli` | Meet the Cisco command line: modes, help and shortcuts | walkthrough | | | User, privileged and configuration modes; `?`, Tab, abbreviations and reading error messages. |
| 41 | `41-ios-config-files` | Running and startup config: show, save and reload | walkthrough | | | Why changes vanish after a reboot until you save. `show running-config`, `copy run start`. |
| 42 | `42-ios-first-setup` | First-time setup: hostname, passwords, banner and console | walkthrough | | `5.3` | A brand new router set up line by line, with `enable secret` and a console password. |
| 43 | `43-ios-interfaces` | Interfaces on Cisco devices: names, status and `no shutdown` | walkthrough | | `v2:2.1.a` | `show ip interface brief` explained column by column: up/up, down/down, administratively down. |
| 44 | `44-virtualization` | Virtual machines, containers and hypervisors | walkthrough | | `1.12`, `v2:1.2` | One physical server split into many: type 1 and type 2 hypervisors, VMs, containers and virtual switches. |
| 45 | `45-linux-networking` | Linux for networking: `ip`, `ss` and the files that matter | exercise | `linux-for-networking` | | Read addresses, routes, DNS settings and open ports on a Linux system. |
| 46 | `46-shell-scripting` | Shell scripting: your first automated network check | exercise | `shell--scripting` | | A five-line script that pings a list of addresses and prints which ones answer. |

## Track 8. IP addressing

10 lessons, 47 to 56.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 47 | `47-ipv4` | IPv4 addresses: four numbers, 32 bits | exercise | `ip-addressing` | `1.6` | Dotted decimal turned into binary and back; network part vs host part; classes as history. |
| 48 | `48-public-private` | Public and private addresses | exercise | `public-vs-private-addresses` | `1.7` | The RFC 1918 ranges, loopback and APIPA. Compare your computer's address with what a "what is my IP" page shows. |
| 49 | `49-ip-mac-arp` | IP vs MAC vs ARP: how a packet crosses each hop | walkthrough | `ip-vs-mac-vs-arp` | | IPs stay the same end to end, MACs are rewritten at every router. The gateway's MAC is what the PC really sends to. |
| 50 | `50-client-ip-settings` | Check IP settings on Windows, macOS and Linux | exercise | | `1.10` | Find address, mask, gateway and DNS server on your own computer in each OS's terminal and settings screen. |
| 51 | `51-ios-ipv4` | Configure and verify IPv4 on a Cisco router | walkthrough | | `1.6`, `v2:2.1.a` | `ip address`, `no shutdown`, then `show ip interface brief` and a ping across the link. (lab later) |
| 52 | `52-ipv6-intro` | IPv6: why we need it and how to read it | exercise | `ipv4-vs-ipv6` | `1.8` | 128 bits in hex, the two shortening rules, and prefix lengths. Shorten five addresses on paper. |
| 53 | `53-ipv6-types` | IPv6 address types | walkthrough | | `1.9`, `1.9.a`, `1.9.b`, `1.9.c` | Global unicast, unique local, link-local, multicast and anycast, each shown on the same small network. |
| 54 | `54-ipv6-config` | Configure IPv6: prefixes, EUI-64 and SLAAC | walkthrough | | `1.8`, `1.9.d`, `v2:1.4` | An interface builds its own address from its MAC (EUI-64). Static, SLAAC and DHCPv6 compared on a router. (lab later) |
| 55 | `55-nat-pat` | NAT and PAT: sharing public addresses | walkthrough | `nat-vs-pat`, `static-vs-dynamic-nat`, `patnat-overload` | | A whole office leaves through one public address; the router's translation table keeps track using ports. |
| 56 | `56-nat64` | NAT64: when IPv6-only meets IPv4 | walkthrough | `nat64` | | An IPv6-only phone reaches an IPv4-only site through a translator and DNS64. |

## Track 9. Subnetting

7 lessons, 57 to 63.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 57 | `57-subnet-masks` | Subnet masks: which part is the network | exercise | `subnetting`, `subnet-masks` | `1.6` | The mask as a stencil over the address. Work out network and broadcast for three addresses. |
| 58 | `58-cidr` | CIDR and slash notation | exercise | `cidr` | `1.6` | /24, /26, /30 and /32 side by side with their masks and host counts. |
| 59 | `59-subnetting-steps` | Subnetting step by step | exercise | | `1.6` | Split 192.0.2.0/24 into equal subnets by hand, slowly, with every step shown. |
| 60 | `60-subnetting-fast` | Subnetting fast: exam methods and drills | exercise | | `1.6` | The magic number method and a table to memorise. A timed drill of ten questions. |
| 61 | `61-vlsm` | VLSM: right-sized subnets | exercise | `vlsm` | `1.6` | Carve one block into subnets of different sizes for a real office, biggest first. |
| 62 | `62-supernetting` | Supernetting and route summarisation | exercise | `supernetting` | | Four /24s become one /22 route. Find the summary for a set of networks. |
| 63 | `63-troubleshoot-addressing` | Troubleshoot IPv4 and IPv6 addressing | walkthrough | | `v2:1.3`, `v2:1.4` | Five broken PCs: wrong mask, wrong gateway, duplicate address, APIPA, IPv6 prefix mismatch. Find each fault from the output. |

## Track 10. Routing

19 lessons, 64 to 82.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 64 | `64-routing-table` | What routing is, and how to read a routing table | walkthrough | `routing` | `3.1`, `3.1.a`, `3.1.b`, `3.1.c`, `3.1.d`, `v2:3.1` | `show ip route` taken apart: codes, prefix, mask, next hop, outgoing interface. |
| 65 | `65-default-gateway` | The default gateway and the gateway of last resort | exercise | `default-gateway` | `3.1.g` | Where a PC sends anything not local, and the router's own default route. Find your gateway with `ipconfig` or `ip route`. |
| 66 | `66-route-selection` | How a router picks a route: longest prefix, AD and metric | walkthrough | | `3.2`, `3.2.a`, `3.2.b`, `3.2.c`, `3.1.e`, `3.1.f` | Three matching routes for one packet, ranked in the order the router really uses. |
| 67 | `67-static-vs-dynamic` | Static vs dynamic routing | walkthrough | `static-vs-dynamic-routing` | | Typed-in directions vs routers that tell each other. When each makes sense. |
| 68 | `68-static-ipv4` | Static routes for IPv4: network, host, default and floating | walkthrough | | `3.3`, `3.3.a`, `3.3.b`, `3.3.c`, `3.3.d`, `v2:3.2.a`, `v2:3.2.b`, `v2:3.2.c`, `v2:3.2.d` | Four kinds of static route on a three-router network; the floating route takes over when a link is cut. (lab later) |
| 69 | `69-static-ipv6` | Static routes for IPv6 | walkthrough | | `3.3` | The same four route types with `ipv6 route`, including link-local next hops. (lab later) |
| 70 | `70-troubleshoot-static` | Troubleshoot static routes | walkthrough | | `v2:3.2` | Missing return route, wrong next hop, wrong mask: find each in `show ip route` and a failed ping. |
| 71 | `71-rip` | RIP: distance-vector routing | walkthrough | `rip` | | Routers tell neighbours "I can reach this in N hops". Why hop count and slow convergence retired it. |
| 72 | `72-ospf-concepts` | OSPF concepts: link state, areas and cost | walkthrough | `ospf` | `3.4` | Every router builds the same map and runs shortest path first. Cost from bandwidth. |
| 73 | `73-ospf-neighbors` | OSPF neighbours: hellos, states and the router ID | walkthrough | | `3.4.a`, `3.4.d`, `v2:3.3.a`, `v2:3.3.d` | Down, Init, 2-Way, ExStart, Exchange, Loading, Full, and how the router ID is chosen. |
| 74 | `74-ospf-config` | Configure single-area OSPFv2 | walkthrough | | `3.4`, `v2:3.3` | `router ospf`, `network` statements vs interface config, passive interfaces, verified with `show ip ospf neighbor`. (lab later) |
| 75 | `75-ospf-network-types` | OSPF network types: point-to-point, broadcast, DR and BDR | walkthrough | | `3.4.b`, `3.4.c`, `v2:3.3.b`, `v2:3.3.c` | Why a shared segment elects a DR and BDR, how priority decides, and why point-to-point skips it. |
| 76 | `76-ospfv3` | OSPFv3 for IPv6 | walkthrough | | `v2:3.3` | The same single area running for IPv6, configured per interface. (lab later) |
| 77 | `77-ospf-troubleshoot` | Why OSPF neighbours will not come up | walkthrough | | `v2:3.3.a` | Mismatched area, timers, subnet, MTU and duplicate router ID, each with the output that gives it away. |
| 78 | `78-eigrp` | EIGRP | walkthrough | `eigrp` | | Cisco's advanced distance-vector protocol: successors, feasible successors and fast failover. |
| 79 | `79-bgp` | BGP: how networks route the internet | walkthrough | `bgp` | | Autonomous systems, paths and policy. How one wrong announcement can take a site offline. |
| 80 | `80-mpls` | MPLS: label switching in provider networks | walkthrough | `mpls` | | Packets get a label at the edge and are switched by label through the provider's core. |
| 81 | `81-vrfs` | VRFs: several routing tables in one router | walkthrough | `vrfs` | `1.12` | Two customers with the same 10.0.0.0/24 kept apart inside one router. |
| 82 | `82-sd-wan` | SD-WAN | walkthrough | `sd-wan` | | Branches using broadband and LTE together, steered by a central controller by application. |

## Track 11. Switching

14 lessons, 83 to 96.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 83 | `83-mac-table` | How a switch learns: the MAC address table | walkthrough | `switching`, `mac-address-tables` | `1.13`, `1.13.a`, `1.13.b`, `1.13.c`, `1.13.d` | Learning, aging, forwarding and flooding, shown as `show mac address-table` fills up. |
| 84 | `84-interface-problems` | Speed, duplex and cable problems | walkthrough | | `1.4`, `v2:1.1` | `show interfaces` counters read for collisions, CRC errors and late collisions; duplex mismatch, bad pinout, fiber distance and signal levels. |
| 85 | `85-vlans` | VLANs: one switch, many networks | walkthrough | `vlans` | `2.1`, `2.1.b` | One switch split into Sales and Staff; VLAN 1 and why it is left alone. (lab later) |
| 86 | `86-access-voice` | Access ports: data and voice VLANs | walkthrough | | `2.1.a`, `v2:2.2.c` | A desk with a phone and a PC behind it sharing one port, each in its own VLAN. |
| 87 | `87-trunks` | Trunks, 802.1Q and the native VLAN | walkthrough | | `2.2`, `2.2.a`, `2.2.b`, `2.2.c`, `v2:2.1`, `v2:2.1.b` | The VLAN tag added and removed between switches; what goes wrong with a native VLAN mismatch. (lab later) |
| 88 | `88-inter-vlan` | Routing between VLANs: router-on-a-stick, SVIs and layer 3 switches | walkthrough | | `2.1.c`, `1.1.b`, `v2:2.1.a`, `v2:2.1.d` | Sub-interfaces on a router, then SVIs on a layer 3 switch, then a routed port. |
| 89 | `89-edge-ports` | Connecting real devices: PCs, printers, IoT, APs, VM hosts | walkthrough | | `v2:2.2`, `v2:2.2.a`, `v2:2.2.b`, `v2:2.2.c`, `v2:2.2.d`, `v2:2.2.e`, `1.1.h` | The right port settings for each device: VLAN, PoE, trunk for a VM host or AP, port channel for an appliance. |
| 90 | `90-cdp-lldp` | CDP and LLDP: who is on the other end of this cable | walkthrough | | `2.3`, `v2:2.3` | Check a network diagram against `show cdp neighbors` and `show lldp neighbors` and find the mistake. |
| 91 | `91-stp-why` | Why loops break networks: Spanning Tree basics | walkthrough | `stp` | `2.5` | A broadcast storm in slow motion, then STP blocking one port to stop it. |
| 92 | `92-stp-election` | STP elections: root bridge, root ports and port roles | walkthrough | | `2.5.a`, `2.5.b`, `v2:2.5.a`, `v2:2.5.b` | Bridge IDs compared, the root elected, then root, designated and alternate ports chosen. |
| 93 | `93-rapid-pvst` | Rapid PVST+: configure and read it | walkthrough | | `2.5`, `v2:2.5` | Primary and secondary root per VLAN, and `show spanning-tree` read line by line. |
| 94 | `94-stp-guards` | PortFast, BPDU guard, root guard, loop guard and BPDU filter | walkthrough | | `2.5.c`, `2.5.d`, `v2:2.5.c`, `v2:2.5.d` | What each feature protects against, shown by plugging the wrong thing into the wrong port. |
| 95 | `95-etherchannel` | EtherChannel and LACP | walkthrough | `link-aggregation` | `2.4`, `v2:2.1.c` | Two cables become one logical link; LACP active and passive; layer 2 and layer 3 port channels. (lab later) |
| 96 | `96-vxlan` | VXLAN: stretching layer 2 across layer 3 | walkthrough | `vxlan` | | Frames wrapped in UDP to cross a routed data centre, with VNIs instead of VLAN IDs. |

## Track 12. IP services on the router (addition)

6 lessons, 97 to 102. Not a roadmap node of its own; these are the CCNA configuration skills for
protocols explained in track 5.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 97 | `97-nat-config` | Configure NAT: static, pool and overload | walkthrough | | `4.1`, `v2:4.3` | Inside and outside interfaces, then static NAT, a dynamic pool and PAT, checked with `show ip nat translations`. (lab later) |
| 98 | `98-dhcp-config` | DHCP on Cisco devices: server, client and relay | walkthrough | | `4.6`, `v2:1.7` | A router hands out addresses, an interface gets one, and `ip helper-address` relays requests across subnets. |
| 99 | `99-dhcp-troubleshoot` | Troubleshoot DHCP | walkthrough | | `v2:1.7` | Missing relay, exhausted pool, excluded range mistakes, read from `show ip dhcp binding` and debug output. |
| 100 | `100-ntp-config` | Configure NTP: client and server | walkthrough | | `4.2` | One router syncs from a server and serves time to the rest; `show ntp associations` explained. |
| 101 | `101-dns-on-ios` | DNS on Cisco devices, and diagnosing record problems | walkthrough | | `4.3`, `v2:4.4` | `ip name-server`, `ip domain lookup`, and why a typo in an MX or PTR record breaks mail or logs. |
| 102 | `102-ios-files` | Managing configs and software: TFTP, FTP, SFTP and SCP | walkthrough | | `4.9`, `v2:4.2` | Back up a config and copy an IOS image, first with TFTP, then securely with SCP and SFTP. |

## Track 13. Tunneling and VPNs

6 lessons, 103 to 108.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 103 | `103-vpn-tunnels` | What a VPN tunnel is | walkthrough | `tunneling--vpns` | | A packet placed inside another packet, then locked, to cross the internet privately. |
| 104 | `104-site-to-site-remote` | Site-to-site vs remote access VPNs | walkthrough | `site-to-site-vs-remote-access` | `5.5`, `v2:4.5` | Two offices joined permanently vs one laptop dialling in from a café. |
| 105 | `105-ipsec` | Inside IPsec: IKE, ESP, AH, tunnel and transport mode | walkthrough | | `5.5`, `v2:4.5` | The two IKE phases, then ESP wrapping a packet in tunnel mode and in transport mode. |
| 106 | `106-ipsec-vs-ssl-vpn` | IPsec vs SSL/TLS VPNs | walkthrough | `ipsec-vs-ssl-vpn` | | Which layer each works at, what the user installs, and which firewalls let each through. |
| 107 | `107-gre-ipsec` | GRE and GRE over IPsec | walkthrough | `greipsec-tunnels` | | GRE carries routing protocols but has no lock; IPsec adds the lock. |
| 108 | `108-mpls-vpn` | MPLS VPNs | walkthrough | `mlps-vpn` | | A provider keeps many customers' sites apart on one MPLS network using VRFs and labels. |

## Track 14. Wireless networking

12 lessons, 109 to 120.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 109 | `109-radio-basics` | Radio basics: frequency, signal strength and RF | walkthrough | `wireless-networking` | `1.11`, `1.11.c`, `v2:1.5`, `v2:1.5.b` | Waves, dBm, RSSI and SNR; absorption, reflection and why walls and water matter. |
| 110 | `110-wifi-standards` | Wi-Fi standards: 802.11a to Wi-Fi 7 | walkthrough | `wifi-standards` | | Each generation on a timeline with its bands and real-world speed. |
| 111 | `111-ssid-joining` | SSIDs, and how a device joins Wi-Fi | exercise | | `1.11.b` | Beacons, probe, authenticate, associate. List the networks your laptop can see and their signal. |
| 112 | `112-channels` | Bands, channels and interference | walkthrough | `channel-planning` | `1.11.a`, `v2:1.5.a`, `v2:1.5.d` | Why only 1, 6 and 11 do not overlap in 2.4 GHz; 5 and 6 GHz; microwaves, neighbours and co-channel interference. |
| 113 | `113-ap-placement` | AP placement, coverage and site surveys | walkthrough | `ap-placement--coverage`, `wireless-site-surveys` | | A floor plan heat map before and after moving three APs. Predictive vs walk-through surveys. |
| 114 | `114-roaming` | Roaming and band steering | walkthrough | `roaming--band-steering` | | A phone walks down a corridor and hands over between APs; dual-band clients nudged to 5 GHz. |
| 115 | `115-wireless-architectures` | Cisco wireless architectures and AP modes | walkthrough | `access-points/wireless`, `controllers` | `2.6`, `1.1.e` | Autonomous, controller-based (CAPWAP) and cloud-managed; local, FlexConnect, monitor and sniffer modes. |
| 116 | `116-wlan-wiring` | Wiring APs and controllers: access ports, trunks and LAG | walkthrough | | `2.7`, `v2:2.2.b` | Why a lightweight AP sits on an access port and a WLC on a trunk or LAG. |
| 117 | `117-wireless-security` | Wireless security: WEP, WPA, WPA2, WPA3 and WPS | walkthrough | `wireless-security`, `wpa-vs-wps` | `5.9`, `1.11.d`, `v2:1.5.c` | Each protocol's encryption and why WEP and WPS are broken. Personal (PSK) vs Enterprise (802.1X). |
| 118 | `118-wlc-gui` | Create a WLAN in the controller GUI with WPA2-PSK | walkthrough | | `2.9`, `5.10` | A simulated WLC web page: create the WLAN, set security, QoS profile and advanced settings, then verify a client joins. |
| 119 | `119-short-range` | Short-range radios: Bluetooth, NFC, Zigbee and Z-Wave | walkthrough | `bluetooth`, `nfc`, `zigbee--z-wave` | | Earbuds, tap-to-pay and smart-home sensors compared on range, power and use. |
| 120 | `120-long-range` | Mobile networks, hotspots, LoRaWAN and satellite | walkthrough | `mobile-networks`, `hotspot-and-tethering`, `lorawan`, `satellite` | | 4G and 5G cells, a phone sharing its connection, low-power sensors miles away, and satellite links. |

## Track 15. Packet analysis

2 lessons, 121 to 122.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 121 | `121-capture` | Capturing packets with Wireshark and tcpdump | exercise | `packet-analysis`, `wireshark` | `v2:2.4` | What a capture is and where to capture. Install Wireshark, capture your own traffic for a minute, and apply a display filter. |
| 122 | `122-read-capture` | Reading a capture: one web visit, frame by frame | walkthrough | `packet-analysis` | `v2:2.4` | ARP, DNS, the TCP handshake and TLS in a real-looking capture, each field explained. |

## Track 16. High availability and traffic management

6 lessons, 123 to 128.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 123 | `123-high-availability` | High availability: no single point of failure | walkthrough | `high-availability`, `failover` | | Redundant links, devices and power; active/standby vs active/active failover. |
| 124 | `124-fhrp` | First hop redundancy: HSRP, VRRP and GLBP | walkthrough | `hsrp`, `vrrp`, `glbp` | `3.5` | Two routers share one virtual gateway address; the standby takes over when the active fails. |
| 125 | `125-fhrp-status` | Reading HSRP and VRRP status | walkthrough | | `v2:3.4` | `show standby brief` and `show vrrp brief` read for state, priority, preemption and virtual MAC. |
| 126 | `126-load-balancers` | Load balancers: round robin and least connections | walkthrough | `load-balancer`, `round-robin`, `least-connections` | | Requests shared across three servers by two algorithms, and health checks removing a dead one. |
| 127 | `127-qos-marking` | QoS: classification, marking and priority | walkthrough | `traffic-management`, `qos-quality-of-service`, `packet-prioritization` | `4.7` | Why a video call stutters when someone downloads; trust boundaries, DSCP and CoS marks. |
| 128 | `128-qos-queues` | QoS: queuing, congestion, policing and shaping | walkthrough | `traffic-shaping` | `4.7` | Queues at a busy interface; tail drop vs WRED; policing drops, shaping delays. |

## Track 17. Network security

19 lessons, 129 to 147.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 129 | `129-security-words` | Threats, vulnerabilities, exploits and mitigations | walkthrough | | `5.1` | A house: an unlocked window (vulnerability), a burglar (threat), the way in (exploit), a lock (mitigation). |
| 130 | `130-security-program` | People and buildings: awareness, training and physical access | walkthrough | | `5.2` | Phishing drills, badge readers and locked wiring closets. |
| 131 | `131-network-attacks` | Network attacks: spoofing, man-in-the-middle, DoS and DDoS | walkthrough | `network-attacks`, `dos--ddos` | `5.1` | ARP and DHCP spoofing, a MITM in a café, and a flood that takes a server offline. |
| 132 | `132-encryption` | Encryption basics: keys, hashes and certificates | walkthrough | `encryption-basics` | | Symmetric and asymmetric keys, hashing and signatures, using a padlock-and-key story. |
| 133 | `133-passwords-mfa` | Password policy, MFA, certificates and biometrics | walkthrough | | `5.4` | Length vs complexity, password managers, and the three factors: something you know, have and are. |
| 134 | `134-device-passwords` | Lock the device: enable secret, console, VTY and local users | walkthrough | | `5.3`, `v2:4.1` | Every way into a router secured: `enable secret`, `login local`, `username ... secret`, password encryption. |
| 135 | `135-management-access` | Ways to manage a device: console, Telnet, SSH, HTTP(S) and cloud | walkthrough | | `2.8` | Out-of-band console vs in-band remote access, and cloud-managed dashboards. |
| 136 | `136-ssh-config` | Configure SSH on a router or switch | walkthrough | | `4.8` | Hostname, domain, RSA keys, `transport input ssh`, then `show ip ssh`. (lab later) |
| 137 | `137-aaa` | AAA with TACACS+ and RADIUS | walkthrough | | `5.8`, `v2:4.1` | Who you are, what you may do, what you did. A router asks a central server instead of its own list. |
| 138 | `138-firewalls` | Firewalls: packet filtering, stateful inspection and NGFW | walkthrough | `firewalls`, `packet-filtering`, `stateful-inspection`, `next-generation` | `1.1.c` | The same traffic judged by a simple filter, a stateful firewall that remembers conversations, and an NGFW that knows the app. |
| 139 | `139-proxy-waf` | Proxy, circuit-level and web application firewalls | walkthrough | `proxy`, `circuit-level-gateway`, `web-application` | | A proxy speaking on your behalf, a gateway checking sessions, a WAF reading web requests. |
| 140 | `140-ids-ips` | IDS and IPS | walkthrough | `ids--ips` | `1.1.c` | A camera (IDS) vs a guard who blocks (IPS); signatures vs anomalies; false positives. |
| 141 | `141-acl-basics` | ACLs: how matching works | walkthrough | `acls` | `5.6` | Top-down matching, the implicit deny at the end, wildcard masks, and where to apply an ACL. |
| 142 | `142-standard-acls` | Standard ACLs: numbered and named | walkthrough | | `5.6`, `v2:4.6` | Allow one subnet to reach the server and block another; edit a named ACL by sequence number. (lab later) |
| 143 | `143-extended-acls` | Extended ACLs | walkthrough | | `5.6`, `v2:4.6` | Match by protocol and port: web allowed, Telnet blocked, `show access-lists` hit counts. (lab later) |
| 144 | `144-port-security` | Port security | walkthrough | | `5.7`, `v2:4.7`, `v2:4.7.e` | A port that allows two MAC addresses; violation modes protect, restrict and shutdown; err-disabled recovery. |
| 145 | `145-dhcp-snooping-dai` | DHCP snooping and dynamic ARP inspection | walkthrough | | `5.7`, `v2:4.7.a`, `v2:4.7.b` | A rogue DHCP server and an ARP spoofer stopped by trusted and untrusted ports and the binding table. |
| 146 | `146-storm-ra-guard` | Storm control and IPv6 RA guard | walkthrough | | `v2:4.7.c`, `v2:4.7.d` | A broadcast flood capped at a threshold, and a fake IPv6 router advertisement dropped. |
| 147 | `147-zero-trust` | Zero trust architecture | walkthrough | `zero-trust-architecture` | | "Never trust, always verify": identity, device health and least privilege on every request. |

## Track 18. Troubleshooting

10 lessons, 148 to 157.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 148 | `148-troubleshooting-method` | A troubleshooting method: top-down, bottom-up, divide and conquer | walkthrough | `troubleshooting`, `methdologies` | | A "the internet is down" call worked through with each method, writing down each test. |
| 149 | `149-ipconfig` | ipconfig, ifconfig and ip: read your own settings | exercise | `ipconfig--ifconfig` | `1.10` | Every line of `ipconfig /all` (Windows), `ifconfig` (macOS) and `ip addr` (Linux) explained, then run on your own computer. |
| 150 | `150-ping` | ping and extended ping | exercise | `ping` | `v2:2.4` | Replies, timeouts and unreachables; ping your gateway then a website; extended ping options on IOS. |
| 151 | `151-traceroute` | traceroute and tracert | exercise | `traceroute--tracert` | `v2:2.4` | Each hop answers as TTL runs out. Trace to a website and read where the time is spent. |
| 152 | `152-nslookup` | nslookup and dig | exercise | `nslookup` | `v2:4.4` | Ask for A, MX and PTR records and spot a missing or wrong record. |
| 153 | `153-netstat` | netstat and ss: who is talking to whom | exercise | `netstat` | | List your computer's open connections and listening ports, and match each to a program. |
| 154 | `154-speedtest` | Speed tests: measuring your connection honestly | exercise | `speedtest` | | Download, upload, latency and jitter. Run a test on Wi-Fi and on cable and compare. |
| 155 | `155-show-commands` | Cisco show commands and logs for troubleshooting | walkthrough | | `v2:2.4` | A layer 1 to layer 3 checklist using `show interfaces`, `show ip route`, `show logging` and friends. |
| 156 | `156-client-connectivity` | Fix a device that cannot connect: wired and wireless | exercise | | `v2:1.6` | IP settings, reachability and Wi-Fi security settings checked on Windows, macOS and Linux, in order. |
| 157 | `157-common-issues` | Common network issues: a casebook | walkthrough | `common-networks-issues` | `v2:1.1`, `v2:1.3` | Ten short cases (bad cable, duplex, DNS, gateway, VLAN, duplicate IP and more), each with the clue and the fix. |

## Track 19. Cloud networking

5 lessons, 158 to 162.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 158 | `158-cloud-basics` | Cloud networking basics: public, private and hybrid | walkthrough | `cloud-networking-basics`, `cloud-network-types` | `1.2.f` | An office's servers moved to a provider; what stays on-premises and how the two connect. |
| 159 | `159-virtual-networks` | Virtual networks in the cloud: VPCs, VNets and subnets | walkthrough | `virtual-networks` | | The same office network drawn again inside a cloud provider. |
| 160 | `160-cloud-routing-vpn` | Cloud routing and cloud VPNs | walkthrough | `cloud-routing`, `cloud-vpn` | | Route tables, internet and NAT gateways, and a VPN back to the office. |
| 161 | `161-cloud-lb-security-groups` | Cloud load balancing and security groups | walkthrough | `load-balancing`, `security-groups` | | A managed load balancer in front of servers, each wrapped in a stateful security group. |
| 162 | `162-aws-azure-gcp` | AWS, Azure and GCP side by side | walkthrough | `aws`, `azure`, `gcp` | | One table translating each idea into each provider's name for it. |

## Track 20. APIs, automation and infrastructure as code

13 lessons, 163 to 175.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 163 | `163-why-automate` | Why automate networks | walkthrough | `network-automation` | `6.1` | Changing 200 switches by hand vs with one script: time, mistakes and consistency. |
| 164 | `164-management-approaches` | Five ways to manage a network | walkthrough | | `v2:5.3` | Device by device, cloud dashboard, controller, automation tools and infrastructure as code compared. |
| 165 | `165-sdn` | Controller-based networking: planes and APIs | walkthrough | | `6.2`, `6.3`, `6.3.a`, `6.3.b` | Control plane vs data plane, a controller in the middle, northbound and southbound APIs. |
| 166 | `166-overlay-fabric` | Overlay, underlay and fabric | walkthrough | | `6.3` | A virtual network drawn on top of the physical one, as in Cisco SD-Access. |
| 167 | `167-json` | JSON: how network data is written | exercise | | `6.7` | Objects, arrays, keys and values in an interface's data. Spot the error in three broken examples. |
| 168 | `168-rest-apis` | REST APIs: verbs, CRUD, authentication and encoding | walkthrough | `apis-for-networking` | `6.5` | GET, POST, PUT, PATCH and DELETE against a controller, with tokens and JSON bodies. |
| 169 | `169-yang-netconf-restconf` | YANG, NETCONF and RESTCONF | walkthrough | `yang`, `netconf`, `restconf` | | A data model describes the config; NETCONF and RESTCONF read and change it. |
| 170 | `170-python` | Python for networking | exercise | `python-for-networking` | | Read a list of devices and print a report: variables, loops and a little JSON. |
| 171 | `171-netmiko-napalm` | Netmiko and NAPALM | walkthrough | `netmiko`, `napalm` | | A script logs into routers over SSH and pulls the same facts from different vendors. |
| 172 | `172-ansible` | Ansible: run commands on many devices | walkthrough | `ansible` | `6.6`, `v2:5.5` | Inventory, playbook and output for a VLAN pushed to ten switches. (lab later) |
| 173 | `173-terraform-iac` | Terraform and infrastructure as code | walkthrough | `terraform`, `infrastructure-as-code` | `6.6` | A network described in a file, planned, applied and changed safely. Ansible vs Terraform. |
| 174 | `174-ai-ml` | AI and machine learning in network operations | walkthrough | | `6.4` | Predictive AI spotting a failing link before it fails; generative AI explaining a config. |
| 175 | `175-agentic-ai` | Agentic AI and good prompts for network work | walkthrough | | `v2:5.1`, `v2:5.2` | An AI agent that gathers show output and proposes a fix; choosing the right prompt by persona, format and data sensitivity. |

## Track 21. Observability

6 lessons, 176 to 181.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 176 | `176-observability` | Observability: knowing the network is healthy | walkthrough | `observability` | | Metrics, logs and flows as the three ways to see inside a network. |
| 177 | `177-snmp` | SNMP | walkthrough | `snmp` | `4.4`, `v2:5.4` | A manager polls agents, agents send traps; MIBs, OIDs and why v3 matters. |
| 178 | `178-syslog` | Syslog: reading device messages | walkthrough | | `4.5`, `v2:5.6` | A log line taken apart: timestamp, facility, severity 0 to 7, mnemonic and text. Sending logs to a server. |
| 179 | `179-netflow` | NetFlow and sFlow | walkthrough | `netflow--sflow` | | Who talked to whom and how much, without capturing every packet. |
| 180 | `180-nmap` | Nmap: what is on my network | walkthrough | `nmap` | | Host discovery and port scans explained, with output from a lab network. Scan only what you own. |
| 181 | `181-monitoring-platforms` | Monitoring platforms: Prometheus, Grafana, Datadog and Dynatrace | walkthrough | `prometheus`, `grafana`, `datadog`, `dynatrace` | | Collect, store, graph and alert, and which tool does which part. |

## Track 22. Where next

3 lessons, 182 to 184.

| # | id | Title | Kind | Roadmap topics | CCNA topics | What you see and do |
|---|---|---|---|---|---|---|
| 182 | `182-certifications` | Certifications: CCNA, CCNP, Network+, Security+ and cloud | walkthrough | `ccna`, `ccnp`, `comptia-network`, `comptia-security`, `cloud-certifications` | | A map from this course's tracks to each certification. |
| 183 | `183-ccna-exam` | Sitting the CCNA: v1.1 vs v2.0, question types and a study plan | walkthrough | `ccna` | | What changes on 3 February 2027, simulation and drag-and-drop questions, and a 12-week plan built from these lessons. |
| 184 | `184-capstone` | Capstone: build a small office network from scratch | walkthrough | | | Addressing plan, VLANs, trunks, inter-VLAN routing, OSPF, NAT, DHCP, ACLs and SSH on one network, each step pointing back to its lesson. (lab later) |

## Build order

Lessons are written in batches that share diagram nodes and story, so one session can build them
together. Each batch is reviewed before the next starts.

| Batch | Lessons | Theme | Why together |
|---|---|---|---|
| 0 | none | Engine work | New diagram nodes (router, switch, AP, firewall, PC and others), branding, `ccna-` storage keys, and the Arabic/English switch. Every lesson needs these first. |
| 1 | 0 to 14 (15) | Start here, terminology, network types | No devices beyond PC, router and server; sets the plain-language voice for the whole course. |
| 2 | 15 to 33 (19) | Devices, models, core protocols | One small-office diagram reused throughout. |
| 3 | 34 to 46 (13) | Design, simulators, the Cisco CLI | Introduces the simulated IOS terminal every later CCNA lesson relies on. |
| 4 | 47 to 63 (17) | IP addressing and subnetting | Paper exercises and one addressing diagram; the hardest maths in the course, done together. |
| 5 | 64 to 82 (19) | Routing | One three-router topology reused for static routes and OSPF. |
| 6 | 83 to 102 (20) | Switching and IP services | One two-switch, one-router office reused for VLANs, STP, NAT and DHCP. |
| 7 | 103 to 128 (26) | VPNs, wireless, packet analysis, HA and QoS | Mostly walkthroughs; wireless shares a floor plan diagram. |
| 8 | 129 to 157 (29) | Security and troubleshooting | ACLs and L2 security reuse the batch 6 office; troubleshooting reviews everything before it. |
| 9 | 158 to 184 (27) | Cloud, automation, observability, where next, capstone | Ends on the capstone, which points back to every earlier batch. |

## Decisions

Made by the user on 2026-11-29, when the curriculum above was approved.

1. **Labs use Cisco Packet Tracer.** The "(lab later)" lessons are the lab candidates. How a lab
   is presented and checked is settled in the design doc.
2. **Arabic is Modern Standard Arabic (فصحى).**
3. **Size stays at 185 lessons.** Nothing is merged away.

## Coverage check

Generated from the tables above. 196 roadmap nodes and 170 CCNA items (v1.1 and v2.0). Every one is covered by at least one lesson; none are missing.

### Roadmap topics

Top-to-bottom roadmap order.

| Roadmap key | Label | Covered by |
|---|---|---|
| `ccna` | CCNA | `182-certifications`, `183-ccna-exam` |
| `ccnp` | CCNP | `182-certifications` |
| `comptia-network` | CompTIA Network+ | `182-certifications` |
| `client` | Client | `05-clients-servers-hosts` |
| `server` | Server | `05-clients-servers-hosts` |
| `comptia-security` | CompTIA Security+ | `182-certifications` |
| `host` | Host | `05-clients-servers-hosts` |
| `package` | Package | `06-packets-frames-protocols` |
| `cloud-certifications` | Cloud Certifications | `182-certifications` |
| `frame` | Frame | `06-packets-frames-protocols` |
| `bandwidth` | Bandwidth | `07-speed-words` |
| `introduction` | Introduction | `00-start-here` |
| `how-does-the-internet-work` | How does the Internet Work? | `04-how-the-internet-works` |
| `latency` | Latency | `07-speed-words` |
| `throughput` | Throughput | `07-speed-words` |
| `protocol` | Protocol | `06-packets-frames-protocols` |
| `port` | Port | `10-ports-sockets` |
| `socket` | Socket | `10-ports-sockets` |
| `ip-address` | IP Address | `08-ip-and-mac` |
| `lan` | LAN | `12-network-sizes` |
| `wan` | WAN | `12-network-sizes` |
| `mac-address` | Mac Address | `08-ip-and-mac` |
| `arp` | ARP | `09-arp` |
| `man` | MAN | `12-network-sizes` |
| `wlan` | WLAN | `13-special-networks` |
| `transmission-media-types` | Transmission Media Types | `11-cables-and-media` |
| `pan` | PAN | `12-network-sizes` |
| `san` | SAN | `13-special-networks` |
| `what-are-networks` | What are Networks? | `12-network-sizes` |
| `vpn` | VPN | `13-special-networks` |
| `cloud` | Cloud | `13-special-networks` |
| `tcp` | TCP | `23-tcp` |
| `udp` | UDP | `24-udp-icmp` |
| `icmp` | ICMP | `24-udp-icmp` |
| `client-server-network` | Client-Server Network | `14-client-server-p2p` |
| `peer-to-peer-network` | Peer-to-Peer Network | `14-client-server-p2p` |
| `http--https` | HTTP / HTTPS | `25-http-websocket` |
| `websocket` | WebSocket | `25-http-websocket` |
| `routers` | Routers | `17-routers-modems` |
| `switches` | Switches | `16-hubs-switches` |
| `ssl--tls` | SSL / TLS | `26-tls` |
| `ssh` | SSH | `27-ssh-telnet` |
| `network-devices` | Network Devices | `15-network-devices` |
| `hub` | Hub | `16-hubs-switches` |
| `modems` | Modems | `17-routers-modems` |
| `ftp--sftp` | FTP / SFTP | `28-file-transfer` |
| `ntp` | NTP | `30-time` |
| `access-points/devices` | Access Points | `18-aps-firewalls-poe` |
| `smtp--imap` | SMTP / IMAP | `29-email` |
| `sntp` | SNTP | `30-time` |
| `dns` | DNS | `31-dns` |
| `dhcp` | DHCP | `33-dhcp` |
| `physical` | Physical | `20-osi-lower` |
| `cloudflare` | Cloudflare | `32-dns-records-resolvers` |
| `google` | Google | `32-dns-records-resolvers` |
| `data-link` | Data Link | `20-osi-lower` |
| `opendns` | OpenDNS | `32-dns-records-resolvers` |
| `quad9` | Quad9 | `32-dns-records-resolvers` |
| `osi-model` | OSI Model | `20-osi-lower` |
| `network` | Network | `20-osi-lower` |
| `transport/osi` | Transport | `21-osi-upper` |
| `network-access` | Network Access | `22-tcpip-model` |
| `session` | Session | `21-osi-upper` |
| `internet` | Internet | `22-tcpip-model` |
| `presentation` | Presentation | `21-osi-upper` |
| `transport/tcpip` | Transport | `22-tcpip-model` |
| `tcpip-model` | TCP/IP Model | `22-tcpip-model` |
| `application/osi` | Application | `21-osi-upper` |
| `application/tcpip` | Application | `22-tcpip-model` |
| `two-tier` | Two-Tier | `35-two-three-tier` |
| `network-design-principles` | Network Design Principles | `34-design-principles` |
| `design-best-practices` | Design Best Practices | `37-design-best-practices` |
| `three-tier` | Three-Tier | `35-two-three-tier` |
| `network-simulators` | Network Simulators | `39-simulators` |
| `cisco-packet-tracer` | Cisco Packet Tracer | `39-simulators` |
| `spine-leaf` | Spine-Leaf | `36-spine-leaf` |
| `gns3` | GNS3 | `39-simulators` |
| `eve-ng` | EVE-NG | `39-simulators` |
| `shell--scripting` | Shell & Scripting | `46-shell-scripting` |
| `static-vs-dynamic-nat` | Static vs Dynamic NAT | `55-nat-pat` |
| `patnat-overload` | PAT/NAT Overload | `55-nat-pat` |
| `linux-for-networking` | Linux for Networking | `45-linux-networking` |
| `nat64` | NAT64 | `56-nat64` |
| `ipv4-vs-ipv6` | IPv4 vs IPv6 | `52-ipv6-intro` |
| `ip-addressing` | IP Addressing | `47-ipv4` |
| `nat-vs-pat` | NAT vs PAT | `55-nat-pat` |
| `public-vs-private-addresses` | Public vs Private Addresses | `48-public-private` |
| `subnet-masks` | Subnet Masks | `57-subnet-masks` |
| `ip-vs-mac-vs-arp` | IP vs MAC vs ARP | `49-ip-mac-arp` |
| `cidr` | CIDR | `58-cidr` |
| `vlsm` | VLSM | `61-vlsm` |
| `subnetting` | Subnetting | `57-subnet-masks` |
| `supernetting` | Supernetting | `62-supernetting` |
| `bgp` | BGP | `79-bgp` |
| `ospf` | OSPF | `72-ospf-concepts` |
| `rip` | RIP | `71-rip` |
| `eigrp` | EIGRP | `78-eigrp` |
| `mpls` | MPLS | `80-mpls` |
| `routing` | Routing | `64-routing-table` |
| `static-vs-dynamic-routing` | Static vs Dynamic Routing | `67-static-vs-dynamic` |
| `default-gateway` | Default Gateway | `65-default-gateway` |
| `sd-wan` | SD-WAN | `82-sd-wan` |
| `vrfs` | VRFs | `81-vrfs` |
| `vlans` | VLANs | `85-vlans` |
| `vxlan` | VXLAN | `96-vxlan` |
| `stp` | STP | `91-stp-why` |
| `switching` | Switching | `83-mac-table` |
| `ipsec-vs-ssl-vpn` | IPSec vs SSL VPN | `106-ipsec-vs-ssl-vpn` |
| `link-aggregation` | Link Aggregation | `95-etherchannel` |
| `site-to-site-vs-remote-access` | Site-to-Site vs Remote Access | `104-site-to-site-remote` |
| `mac-address-tables` | MAC Address Tables | `83-mac-table` |
| `tunneling--vpns` | Tunneling & VPNs | `103-vpn-tunnels` |
| `mlps-vpn` | MLPS VPN | `108-mpls-vpn` |
| `greipsec-tunnels` | GRE/IPSec Tunnels | `107-gre-ipsec` |
| `wifi-standards` | WiFi Standards | `110-wifi-standards` |
| `access-points/wireless` | Access Points | `115-wireless-architectures` |
| `controllers` | Controllers | `115-wireless-architectures` |
| `ap-placement--coverage` | AP Placement & Coverage | `113-ap-placement` |
| `bluetooth` | Bluetooth | `119-short-range` |
| `nfc` | NFC | `119-short-range` |
| `roaming--band-steering` | Roaming & Band Steering | `114-roaming` |
| `wireless-networking` | Wireless Networking | `109-radio-basics` |
| `zigbee--z-wave` | Zigbee & Z-Wave | `119-short-range` |
| `channel-planning` | Channel Planning | `112-channels` |
| `mobile-networks` | Mobile Networks | `120-long-range` |
| `wireless-site-surveys` | Wireless Site Surveys | `113-ap-placement` |
| `hotspot-and-tethering` | Hotspot and Tethering | `120-long-range` |
| `wireless-security` | Wireless Security | `117-wireless-security` |
| `packet-analysis` | Packet Analysis | `121-capture`, `122-read-capture` |
| `lorawan` | LoRaWAN | `120-long-range` |
| `satellite` | Satellite | `120-long-range` |
| `wpa-vs-wps` | WPA vs WPS | `117-wireless-security` |
| `high-availability` | High Availability | `123-high-availability` |
| `hsrp` | HSRP | `124-fhrp` |
| `vrrp` | VRRP | `124-fhrp` |
| `glbp` | GLBP | `124-fhrp` |
| `load-balancer` | Load Balancer | `126-load-balancers` |
| `qos-quality-of-service` | QoS (Quality of Service) | `127-qos-marking` |
| `round-robin` | Round Robin | `126-load-balancers` |
| `traffic-shaping` | Traffic shaping | `128-qos-queues` |
| `traffic-management` | Traffic Management | `127-qos-marking` |
| `least-connections` | Least Connections | `126-load-balancers` |
| `packet-prioritization` | Packet prioritization | `127-qos-marking` |
| `failover` | Failover | `123-high-availability` |
| `packet-filtering` | Packet Filtering | `138-firewalls` |
| `firewalls` | Firewalls | `138-firewalls` |
| `stateful-inspection` | Stateful Inspection | `138-firewalls` |
| `network-attacks` | Network Attacks | `131-network-attacks` |
| `dos--ddos` | DoS & DDoS | `131-network-attacks` |
| `next-generation` | Next-Generation | `138-firewalls` |
| `encryption-basics` | Encryption Basics | `132-encryption` |
| `proxy` | Proxy | `139-proxy-waf` |
| `ids--ips` | IDS / IPS | `140-ids-ips` |
| `circuit-level-gateway` | Circuit Level Gateway | `139-proxy-waf` |
| `acls` | ACLs | `141-acl-basics` |
| `web-application` | Web Application | `139-proxy-waf` |
| `zero-trust-architecture` | Zero Trust Architecture | `147-zero-trust` |
| `methdologies` | Methdologies | `148-troubleshooting-method` |
| `ping` | ping | `150-ping` |
| `nslookup` | nslookup | `152-nslookup` |
| `troubleshooting` | Troubleshooting | `148-troubleshooting-method` |
| `common-networks-issues` | Common Networks Issues | `157-common-issues` |
| `netstat` | netstat | `153-netstat` |
| `speedtest` | speedtest | `154-speedtest` |
| `traceroute--tracert` | traceroute / tracert | `151-traceroute` |
| `ipconfig--ifconfig` | ipconfig / ifconfig | `149-ipconfig` |
| `cloud-network-types` | Cloud Network Types | `158-cloud-basics` |
| `cloud-networking-basics` | Cloud Networking Basics | `158-cloud-basics` |
| `aws` | AWS | `162-aws-azure-gcp` |
| `azure` | Azure | `162-aws-azure-gcp` |
| `gcp` | GCP | `162-aws-azure-gcp` |
| `virtual-networks` | Virtual Networks | `159-virtual-networks` |
| `netmiko` | Netmiko | `171-netmiko-napalm` |
| `napalm` | NAPALM | `171-netmiko-napalm` |
| `cloud-routing` | Cloud Routing | `160-cloud-routing-vpn` |
| `load-balancing` | Load Balancing | `161-cloud-lb-security-groups` |
| `apis-for-networking` | APIs for Networking | `168-rest-apis` |
| `python-for-networking` | Python for Networking | `170-python` |
| `cloud-vpn` | Cloud VPN | `160-cloud-routing-vpn` |
| `yang` | YANG | `169-yang-netconf-restconf` |
| `netconf` | NETCONF | `169-yang-netconf-restconf` |
| `restconf` | RESTCONF | `169-yang-netconf-restconf` |
| `security-groups` | Security Groups | `161-cloud-lb-security-groups` |
| `ansible` | Ansible | `172-ansible` |
| `network-automation` | Network Automation | `163-why-automate` |
| `wireshark` | Wireshark | `121-capture` |
| `nmap` | Nmap | `180-nmap` |
| `terraform` | Terraform | `173-terraform-iac` |
| `infrastructure-as-code` | Infrastructure as Code | `173-terraform-iac` |
| `netflow--sflow` | NetFlow / sFlow | `179-netflow` |
| `observability` | Observability | `176-observability` |
| `snmp` | SNMP | `177-snmp` |
| `prometheus` | Prometheus | `181-monitoring-platforms` |
| `grafana` | Grafana | `181-monitoring-platforms` |
| `datadog` | Datadog | `181-monitoring-platforms` |
| `dynatrace` | Dynatrace | `181-monitoring-platforms` |

### CCNA 200-301 exam topics

| Key | Exam topic | Covered by |
|---|---|---|
| `1.1` | Explain the role and function of network components | `15-network-devices` |
| `1.1.a` | Routers | `17-routers-modems` |
| `1.1.b` | Layer 2 and Layer 3 switches | `16-hubs-switches`, `88-inter-vlan` |
| `1.1.c` | Next-generation firewalls and IPS | `18-aps-firewalls-poe`, `138-firewalls`, `140-ids-ips` |
| `1.1.d` | Access points | `18-aps-firewalls-poe` |
| `1.1.e` | Controllers | `18-aps-firewalls-poe`, `115-wireless-architectures` |
| `1.1.f` | Endpoints | `05-clients-servers-hosts` |
| `1.1.g` | Servers | `05-clients-servers-hosts` |
| `1.1.h` | PoE | `18-aps-firewalls-poe`, `89-edge-ports` |
| `1.2` | Describe characteristics of network topology architectures | `34-design-principles` |
| `1.2.a` | Two-tier | `35-two-three-tier` |
| `1.2.b` | Three-tier | `35-two-three-tier` |
| `1.2.c` | Spine-leaf | `36-spine-leaf` |
| `1.2.d` | WAN | `12-network-sizes`, `38-wan-and-cloud` |
| `1.2.e` | Small office/home office (SOHO) | `19-home-router` |
| `1.2.f` | On-premises and cloud | `13-special-networks`, `38-wan-and-cloud`, `158-cloud-basics` |
| `1.3` | Compare physical interface and cabling types | `11-cables-and-media` |
| `1.3.a` | Single-mode fiber, multimode fiber, copper | `11-cables-and-media` |
| `1.3.b` | Connections (Ethernet shared media and point-to-point) | `11-cables-and-media` |
| `1.4` | Identify interface and cable issues (collisions, errors, mismatch duplex, and/or speed) | `84-interface-problems` |
| `1.5` | Compare TCP to UDP | `23-tcp`, `24-udp-icmp` |
| `1.6` | Configure and verify IPv4 addressing and subnetting | `47-ipv4`, `51-ios-ipv4`, `57-subnet-masks`, `58-cidr`, `59-subnetting-steps`, `60-subnetting-fast`, `61-vlsm` |
| `1.7` | Describe private IPv4 addressing | `48-public-private` |
| `1.8` | Configure and verify IPv6 addressing and prefix | `52-ipv6-intro`, `54-ipv6-config` |
| `1.9` | Describe IPv6 address types | `53-ipv6-types` |
| `1.9.a` | Unicast (global, unique local, and link local) | `53-ipv6-types` |
| `1.9.b` | Anycast | `53-ipv6-types` |
| `1.9.c` | Multicast | `53-ipv6-types` |
| `1.9.d` | Modified EUI 64 | `54-ipv6-config` |
| `1.10` | Verify IP parameters for Client OS (Windows, Mac OS, Linux) | `50-client-ip-settings`, `149-ipconfig` |
| `1.11` | Describe wireless principles | `109-radio-basics` |
| `1.11.a` | Nonoverlapping Wi-Fi channels | `112-channels` |
| `1.11.b` | SSID | `111-ssid-joining` |
| `1.11.c` | RF | `109-radio-basics` |
| `1.11.d` | Encryption | `117-wireless-security` |
| `1.12` | Explain virtualization fundamentals (server virtualization, containers, and VRFs) | `44-virtualization`, `81-vrfs` |
| `1.13` | Describe switching concepts | `83-mac-table` |
| `1.13.a` | MAC learning and aging | `83-mac-table` |
| `1.13.b` | Frame switching | `83-mac-table` |
| `1.13.c` | Frame flooding | `83-mac-table` |
| `1.13.d` | MAC address table | `83-mac-table` |
| `2.1` | Configure and verify VLANs (normal range) spanning multiple switches | `85-vlans` |
| `2.1.a` | Access ports (data and voice) | `86-access-voice` |
| `2.1.b` | Default VLAN | `85-vlans` |
| `2.1.c` | InterVLAN connectivity | `88-inter-vlan` |
| `2.2` | Configure and verify interswitch connectivity | `87-trunks` |
| `2.2.a` | Trunk ports | `87-trunks` |
| `2.2.b` | 802.1Q | `87-trunks` |
| `2.2.c` | Native VLAN | `87-trunks` |
| `2.3` | Configure and verify Layer 2 discovery protocols (Cisco Discovery Protocol and LLDP) | `90-cdp-lldp` |
| `2.4` | Configure and verify (Layer 2/Layer 3) EtherChannel (LACP) | `95-etherchannel` |
| `2.5` | Interpret basic operations of Rapid PVST+ Spanning Tree Protocol | `91-stp-why`, `93-rapid-pvst` |
| `2.5.a` | Root port, root bridge (primary/secondary), and other port names | `92-stp-election` |
| `2.5.b` | Port states and roles | `92-stp-election` |
| `2.5.c` | PortFast | `94-stp-guards` |
| `2.5.d` | Root guard, loop guard, BPDU filter, and BPDU guard | `94-stp-guards` |
| `2.6` | Describe Cisco Wireless Architectures and AP modes | `115-wireless-architectures` |
| `2.7` | Describe physical infrastructure connections of WLAN components (AP, WLC, access/trunk ports, and LAG) | `116-wlan-wiring` |
| `2.8` | Describe network device management access (Telnet, SSH, HTTP, HTTPS, console, TACACS+/RADIUS, and cloud managed) | `135-management-access` |
| `2.9` | Interpret the wireless LAN GUI configuration for client connectivity, such as WLAN creation, security settings, QoS profiles, and advanced settings | `118-wlc-gui` |
| `3.1` | Interpret the components of routing table | `64-routing-table` |
| `3.1.a` | Routing protocol code | `64-routing-table` |
| `3.1.b` | Prefix | `64-routing-table` |
| `3.1.c` | Network mask | `64-routing-table` |
| `3.1.d` | Next hop | `64-routing-table` |
| `3.1.e` | Administrative distance | `66-route-selection` |
| `3.1.f` | Metric | `66-route-selection` |
| `3.1.g` | Gateway of last resort | `65-default-gateway` |
| `3.2` | Determine how a router makes a forwarding decision by default | `66-route-selection` |
| `3.2.a` | Longest prefix match | `66-route-selection` |
| `3.2.b` | Administrative distance | `66-route-selection` |
| `3.2.c` | Routing protocol metric | `66-route-selection` |
| `3.3` | Configure and verify IPv4 and IPv6 static routing | `68-static-ipv4`, `69-static-ipv6` |
| `3.3.a` | Default route | `68-static-ipv4` |
| `3.3.b` | Network route | `68-static-ipv4` |
| `3.3.c` | Host route | `68-static-ipv4` |
| `3.3.d` | Floating static | `68-static-ipv4` |
| `3.4` | Configure and verify single area OSPFv2 | `72-ospf-concepts`, `74-ospf-config` |
| `3.4.a` | Neighbor adjacencies | `73-ospf-neighbors` |
| `3.4.b` | Point-to-point | `75-ospf-network-types` |
| `3.4.c` | Broadcast (DR/BDR selection) | `75-ospf-network-types` |
| `3.4.d` | Router ID | `73-ospf-neighbors` |
| `3.5` | Describe the purpose, functions, and concepts of first hop redundancy protocols | `124-fhrp` |
| `4.1` | Configure and verify inside source NAT using static and pools | `97-nat-config` |
| `4.2` | Configure and verify NTP operating in a client and server mode | `100-ntp-config` |
| `4.3` | Explain the role of DHCP and DNS within the network | `31-dns`, `33-dhcp`, `101-dns-on-ios` |
| `4.4` | Explain the function of SNMP in network operations | `177-snmp` |
| `4.5` | Describe the use of syslog features, including facilities and severity levels | `178-syslog` |
| `4.6` | Configure and verify DHCP client and relay | `98-dhcp-config` |
| `4.7` | Explain the forwarding per-hop behavior (PHB) for QoS such as classification, marking, queuing, congestion, policing, and shaping | `127-qos-marking`, `128-qos-queues` |
| `4.8` | Configure network devices for remote access using SSH | `136-ssh-config` |
| `4.9` | Describe the capabilities and functions of TFTP/FTP in the network | `28-file-transfer`, `102-ios-files` |
| `5.1` | Define key security concepts (threats, vulnerabilities, exploits, and mitigation techniques) | `129-security-words`, `131-network-attacks` |
| `5.2` | Describe security program elements (user awareness, training, and physical access control) | `130-security-program` |
| `5.3` | Configure and verify device access control using local passwords | `42-ios-first-setup`, `134-device-passwords` |
| `5.4` | Describe security password policy elements, such as management, complexity, and password alternatives (multifactor authentication, certificates, and biometrics) | `133-passwords-mfa` |
| `5.5` | Describe IPsec remote access and site-to-site VPNs | `104-site-to-site-remote`, `105-ipsec` |
| `5.6` | Configure and verify access control lists | `141-acl-basics`, `142-standard-acls`, `143-extended-acls` |
| `5.7` | Configure and verify Layer 2 security features (DHCP snooping, dynamic ARP inspection, and port security) | `144-port-security`, `145-dhcp-snooping-dai` |
| `5.8` | Compare authentication, authorization, and accounting concepts | `137-aaa` |
| `5.9` | Describe wireless security protocols (WPA, WPA2, and WPA3) | `117-wireless-security` |
| `5.10` | Configure and verify WLAN within the GUI using WPA2 PSK | `118-wlc-gui` |
| `6.1` | Explain how automation impacts network management | `163-why-automate` |
| `6.2` | Compare traditional networks with controller-based networking | `165-sdn` |
| `6.3` | Describe controller-based, software defined architecture (overlay, underlay, and fabric) | `165-sdn`, `166-overlay-fabric` |
| `6.3.a` | Separation of control plane and data plane | `165-sdn` |
| `6.3.b` | Northbound and Southbound APIs | `165-sdn` |
| `6.4` | Explain AI (generative and predictive) and machine learning in network operations | `174-ai-ml` |
| `6.5` | Describe characteristics of REST-based APIs (authentication types, CRUD, HTTP verbs, and data encoding) | `168-rest-apis` |
| `6.6` | Recognize the capabilities of configuration management mechanisms such as Ansible and Terraform | `172-ansible`, `173-terraform-iac` |
| `6.7` | Recognize components of JSON-encoded data | `167-json` |
| `v2:1.1` | Diagnose interface and cable (copper and fiber) issues such as collisions, errors, mismatched duplex, speed, distance, interface, signal levels, pin out, and cable types | `84-interface-problems`, `157-common-issues` |
| `v2:1.2` | Describe the role and function of hypervisors, virtual machines, and containers | `44-virtualization` |
| `v2:1.3` | Troubleshoot IPv4 address configuration, assignment, and subnetting (public and private) | `63-troubleshoot-addressing`, `157-common-issues` |
| `v2:1.4` | Troubleshoot IPv6 address configuration, assignment, and prefix sizing (unicast and modified EUI 64) | `54-ipv6-config`, `63-troubleshoot-addressing` |
| `v2:1.5` | Describe wireless principles | `109-radio-basics` |
| `v2:1.5.a` | Band and channel selection | `112-channels` |
| `v2:1.5.b` | RF characteristics | `109-radio-basics` |
| `v2:1.5.c` | Security protocols | `117-wireless-security` |
| `v2:1.5.d` | Cause of interference | `112-channels` |
| `v2:1.6` | Troubleshoot wired and wireless client connectivity (IP configuration, network reachability, and wireless security parameters on Windows, MacOS, and Linux) | `156-client-connectivity` |
| `v2:1.7` | Troubleshoot DHCPv4 client, server, and relay on IOS devices | `98-dhcp-config`, `99-dhcp-troubleshoot` |
| `v2:2.1` | Configure network infrastructure connectivity (switch-to-switch and switch-to-router) | `87-trunks` |
| `v2:2.1.a` | Layer 2/Layer 3 physical interfaces | `43-ios-interfaces`, `51-ios-ipv4`, `88-inter-vlan` |
| `v2:2.1.b` | Layer 2 802.1Q trunk interfaces | `87-trunks` |
| `v2:2.1.c` | Layer 2/Layer 3 LACP port-channel/EtherChannel | `95-etherchannel` |
| `v2:2.1.d` | Switch virtual interface (SVI) | `88-inter-vlan` |
| `v2:2.2` | Configure Layer 2 switch port attributes for edge-host connectivity (VLAN, PoE, port channel, and LACP) | `89-edge-ports` |
| `v2:2.2.a` | Desktop, printer, and IOT appliances | `89-edge-ports` |
| `v2:2.2.b` | Wireless access points (standalone and controller based) | `89-edge-ports`, `116-wlan-wiring` |
| `v2:2.2.c` | Voice over IP phone | `86-access-voice`, `89-edge-ports` |
| `v2:2.2.d` | Virtualized hosts | `89-edge-ports` |
| `v2:2.2.e` | Network appliances | `89-edge-ports` |
| `v2:2.3` | Validate the accuracy of network documentation using CDP and LLDP | `90-cdp-lldp` |
| `v2:2.4` | Troubleshoot basic Layer 2/Layer 3 connectivity and device operations using show commands (including show logs), ping, extended ping, trace route, and packet capture output | `121-capture`, `122-read-capture`, `150-ping`, `151-traceroute`, `155-show-commands` |
| `v2:2.5` | Configure operations of the Rapid Per VLAN Spanning Tree Protocol (Rapid PVST+) | `93-rapid-pvst` |
| `v2:2.5.a` | Root port, root bridge (primary/secondary), and other port names | `92-stp-election` |
| `v2:2.5.b` | Port states and roles | `92-stp-election` |
| `v2:2.5.c` | PortFast | `94-stp-guards` |
| `v2:2.5.d` | Root guard, loop guard, and BPDU guard | `94-stp-guards` |
| `v2:3.1` | Interpret a routing table to identify the next hop for a packet (routing protocol, prefix/mask, administrative distance, metric, and default route) | `64-routing-table` |
| `v2:3.2` | Troubleshoot IPv4 and IPv6 static routing | `70-troubleshoot-static` |
| `v2:3.2.a` | Default route | `68-static-ipv4` |
| `v2:3.2.b` | Network route | `68-static-ipv4` |
| `v2:3.2.c` | Host route | `68-static-ipv4` |
| `v2:3.2.d` | Floating static | `68-static-ipv4` |
| `v2:3.3` | Configure single area OSPFv2 for IPv4 and OSPFv3 for IPv6 | `74-ospf-config`, `76-ospfv3` |
| `v2:3.3.a` | Neighbor adjacencies (excluding authentication) | `73-ospf-neighbors`, `77-ospf-troubleshoot` |
| `v2:3.3.b` | Point-to-point | `75-ospf-network-types` |
| `v2:3.3.c` | Broadcast (DR/BDR selection) | `75-ospf-network-types` |
| `v2:3.3.d` | Router ID | `73-ospf-neighbors` |
| `v2:3.4` | Interpret the operational status of First Hop Redundancy Protocols (HSRP and VRRP) | `125-fhrp-status` |
| `v2:4.1` | Configure network devices with local usernames and as an AAA client (TACACS+ and RADIUS) for management | `134-device-passwords`, `137-aaa` |
| `v2:4.2` | Manage device configuration and software files using secure file transfer operations with SFTP/SCP | `102-ios-files` |
| `v2:4.3` | Configure NAT/PAT on IOS XE routers | `97-nat-config` |
| `v2:4.4` | Diagnose issues with DNS records (A, AAAA, CNAME, MX, NS, and PTR) to support host, web application, and mail server access by name | `32-dns-records-resolvers`, `101-dns-on-ios`, `152-nslookup` |
| `v2:4.5` | Describe IPsec remote access and site-to-site VPNs (protocols and transport modes) | `104-site-to-site-remote`, `105-ipsec` |
| `v2:4.6` | Configure IPv4 access control lists (standard, extended, numbered, and named ACLs) | `142-standard-acls`, `143-extended-acls` |
| `v2:4.7` | Configure Layer 2 security features | `144-port-security` |
| `v2:4.7.a` | DHCP snooping | `145-dhcp-snooping-dai` |
| `v2:4.7.b` | Dynamic ARP inspection | `145-dhcp-snooping-dai` |
| `v2:4.7.c` | Storm control | `146-storm-ra-guard` |
| `v2:4.7.d` | RA guard | `146-storm-ra-guard` |
| `v2:4.7.e` | Port security | `144-port-security` |
| `v2:5.1` | Describe the role of agentic AI in network operations | `175-agentic-ai` |
| `v2:5.2` | Select a prompt to send to a generative AI system to support network operations considering prompt components such as data classification, output format, persona, and instructions | `175-agentic-ai` |
| `v2:5.3` | Describe network management approaches (device-based, cloud-based, controller-based, automation-based, and infrastructure as code) | `164-management-approaches` |
| `v2:5.4` | Describe the function of SNMP in network operations | `177-snmp` |
| `v2:5.5` | Use configuration management mechanisms such as Ansible to execute commands | `172-ansible` |
| `v2:5.6` | Interpret syslog message content, severity levels, and facilities | `178-syslog` |
