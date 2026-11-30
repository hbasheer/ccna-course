export default {
  id: "162-aws-azure-gcp",
  number: 162,
  title: "AWS, Azure and GCP side by side",
  track: "Cloud networking",
  summary: "Translate every cloud networking idea from lessons 158 to 161 into the names used by Amazon Web Services, Microsoft Azure and Google Cloud: virtual networks and subnets, internet and NAT gateways, firewalls, load balancers, VPNs, private links and DNS, plus the few real differences, such as Google's global networks.",
  kind: "walkthrough",
  learn: [
    "What the three big providers call a virtual network",
    "How each handles internet access and NAT",
    "What each calls its firewalls and load balancers",
    "What each calls its VPNs, private links and DNS",
    "Which differences matter beyond the names",
  ],
  intro: [
    { p: "Lessons 158 to 161 used general names on purpose: virtual network, internet gateway, security group. Each provider has its own names for the same ideas, and job adverts, documentation and certifications use those names. Once you know the idea, learning the name is easy." },
    { p: "Think of driving abroad. The road signs use different words and colours, but a roundabout is a roundabout and a stop sign still means stop. Here the company's network from lesson 161 is drawn three times, once per provider." },
  ],
  diagram: {
    nodes: [
      { id: "idea", label: "The idea", kind: "cloud", x: 640, y: 0 },
      { id: "aws", label: "Amazon Web Services", kind: "cloud", x: 0, y: 720 },
      { id: "azure", label: "Microsoft Azure", kind: "cloud", x: 640, y: 720 },
      { id: "gcp", label: "Google Cloud", kind: "cloud", x: 1280, y: 720 },
    ],
    links: [
      { from: "idea", to: "aws", medium: "fiber" },
      { from: "idea", to: "azure", medium: "fiber" },
      { from: "idea", to: "gcp", medium: "fiber" },
    ],
  },
  steps: [
    {
      title: "Networks",
      caption: "AWS and Google Cloud call the virtual network a VPC; Azure calls it a VNet. In AWS and Azure, the network belongs to one region; an AWS subnet sits in one zone, while an Azure subnet spans the whole region. In Google Cloud, one VPC is global and its subnets are regional, so one network can span the world.",
      show: ["idea", "aws", "azure", "gcp"],
      highlight: ["idea"],
      facts: [{ label: "Idea", value: "virtual network" }, { label: "Names", value: "VPC, VNet, VPC" }],
      detail: [
        { p: "In Azure, subnets span all the zones of a region, and servers are placed in zones individually. These differences change the design, not the basic ideas of lesson 159." },
      ],
    },
    {
      title: "Internet",
      caption: "For internet access, AWS attaches an internet gateway and adds a default route to it. Google Cloud has a default internet gateway route built in. Azure gives outbound access through public addresses or a NAT gateway. For private subnets: AWS NAT Gateway, Azure NAT Gateway and Google Cloud NAT.",
      show: ["idea", "aws", "azure", "gcp"],
      highlight: ["aws", "azure", "gcp"],
      facts: [{ label: "Idea", value: "internet and NAT" }, { label: "Names", value: "IGW, NAT gateway, Cloud NAT" }],
      detail: [
        { p: "Azure is phasing out its old automatic outbound access for new networks, so explicit NAT gateways are becoming the normal design there too." },
      ],
    },
    {
      title: "Firewalls",
      caption: "AWS has security groups, stateful and per network card, plus network ACLs per subnet. Azure has network security groups, stateful with allow and deny rules, attached to a subnet or a network card. Google Cloud has VPC firewall rules, stateful, applied to servers by tags or service accounts.",
      show: ["idea", "aws", "azure", "gcp"],
      highlight: ["idea"],
      facts: [{ label: "Idea", value: "firewalls" }, { label: "Names", value: "SG and NACL, NSG, firewall rules" }],
      detail: [
        { p: "Each provider also sells a full managed firewall with NGFW features from lesson 138: AWS Network Firewall, Azure Firewall and Cloud NGFW." },
      ],
    },
    {
      title: "Balancers",
      caption: "AWS Elastic Load Balancing offers an Application Load Balancer for layer 7 and a Network Load Balancer for layer 4. Azure has Application Gateway for layer 7 and Azure Load Balancer for layer 4. Google Cloud Load Balancing covers both, including global balancers with one address worldwide.",
      show: ["idea", "aws", "azure", "gcp"],
      highlight: ["idea"],
      facts: [{ label: "Idea", value: "load balancers" }, { label: "Names", value: "ALB and NLB, App Gateway, Cloud LB" }],
      detail: [
        { p: "The layer 4 and layer 7 distinction from lesson 126 is exactly how all three divide their products." },
      ],
    },
    {
      title: "Hybrid",
      caption: "To reach the office: AWS Site-to-Site VPN and Direct Connect, Azure VPN Gateway and ExpressRoute, Google Cloud VPN and Cloud Interconnect. To join many networks: AWS Transit Gateway, Azure Virtual WAN and Google's Network Connectivity Center. For DNS: Route 53, Azure DNS and Cloud DNS.",
      show: ["idea", "aws", "azure", "gcp"],
      highlight: ["aws", "azure", "gcp"],
      facts: [{ label: "Idea", value: "VPN, private links, DNS" }, { label: "Names", value: "different on each" }],
      detail: [
        { p: "All three cloud VPNs speak standard IPsec and BGP, from lessons 105 and 79, so R1 can connect to any of them with the same skills." },
      ],
    },
    {
      title: "Table",
      caption: "The whole translation fits in one table. When you meet a new provider, or a new name, ask which idea from this track it is, and you will usually already know how it works.",
      show: ["idea", "aws", "azure", "gcp"],
      highlight: ["idea"],
      facts: [{ label: "Idea", value: "the whole map" }, { label: "Names", value: "one table" }],
      detail: [
        { code: "idea              AWS                    Azure                   Google Cloud\nvirtual network   VPC                    VNet                    VPC, global\nNAT for private   NAT Gateway            NAT Gateway             Cloud NAT\nfirewall          security group, NACL   NSG                     firewall rules\nlayer 7 balancer  ALB                    Application Gateway     Cloud Load Balancing\nVPN               Site-to-Site VPN       VPN Gateway             Cloud VPN\nprivate link      Direct Connect         ExpressRoute            Cloud Interconnect\nhub               Transit Gateway        Virtual WAN             NCC\nDNS               Route 53               Azure DNS               Cloud DNS", lang: "text" },
        { p: "Smaller providers and private clouds use similar ideas under yet more names. Lesson 182 shows which cloud certifications build on this track." },
        { warn: "Key points: AWS, Azure and Google Cloud offer the same networking ideas under different names: VPC or VNet, NAT gateways, security groups, NSGs or firewall rules, layer 4 and layer 7 load balancers, cloud VPNs and private links such as Direct Connect, ExpressRoute and Cloud Interconnect. A real difference: Google Cloud VPCs are global." },
      ],
    },
  ],
};
