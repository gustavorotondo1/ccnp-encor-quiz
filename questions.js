const questionsData = [
  {
    "id": 1,
    "question": "Which two pieces of information are necessary to compute SNR? (Choose two.)",
    "options": [
      "EIRP",
      "noise floor",
      "antenna gain",
      "RSSI",
      "transmit power"
    ],
    "correct": [
      1,
      3
    ],
    "explanation": "SNR (Signal-to-Noise Ratio) is calculated using RSSI (Received Signal Strength Indicator) and noise floor.",
    "multipleAnswers": true
  },
  {
    "id": 2,
    "question": "A network administrator is implementing a routing configuration change and enables routing debugs to track routing behavior during the change. The logging output on the terminal is interrupting the command typing process. Which two actions can the network administrator take to minimize the possibility of typing commands incorrectly? (Choose two.)",
    "options": [
      "Configure the logging synchronous global configuration command",
      "Configure the logging delimiter feature",
      "Configure the logging synchronous command under the vty",
      "Press the TAB key to reprint the command in a new line",
      "Increase the number of lines on the screen using the terminal length command"
    ],
    "correct": [
      2,
      3
    ],
    "explanation": "Configuring logging synchronous under vty and pressing TAB to reprint commands helps manage interrupted command entry.",
    "multipleAnswers": true
  },
  {
    "id": 3,
    "question": "An engineer must block all traffic from a router to its directly connected subnet 209.165.200.0/24. The engineer applies access control list EGRESS in the outbound direction on the GigabitEthernet0/0 interface of the router. However, the router can still ping hosts on the 209.165.200.0/24 subnet. Which explanation of this behavior is true?",
    "options": [
      "Access control lists that are applied outbound to a router interface do not affect traffic that is sourced from the router.",
      "Only standard access control lists can block traffic from a source IP address.",
      "After an access control list is applied to an interface, that interface must be shut and no shut for the access control list to take effect.",
      "The access control list must contain an explicit deny to block traffic from the router."
    ],
    "correct": [
      0
    ],
    "explanation": "Outbound ACLs on a router interface do not filter traffic originated by the router itself, only transit traffic."
  },
  {
    "id": 4,
    "question": "When using TLS for syslog, which configuration allows for secure and reliable transportation of messages to its default port?",
    "options": [
      "logging host 10.2.3.4 vrf mgmt transport tcp port 6514",
      "logging host 10.2.3.4 vrf mgmt transport udp port 6514",
      "logging host 10.2.3.4 vrf mgmt transport tcp port 514",
      "logging host 10.2.3.4 vrf mgmt transport udp port 514"
    ],
    "correct": [
      0
    ],
    "explanation": "TLS syslog uses TCP port 6514 for secure and reliable message transport."
  },
  {
    "id": 5,
    "question": "When configuring WPA2 Enterprise on a WLAN, which additional security component configuration is required?",
    "options": [
      "NTP server",
      "PKI server",
      "RADIUS server",
      "TACACS server"
    ],
    "correct": [
      2
    ],
    "explanation": "WPA2 Enterprise requires a RADIUS server for authentication."
  },
  {
    "id": 6,
    "question": "If a VRRP master router fails, which router is selected as the new master router?",
    "options": [
      "router with the highest priority",
      "router with the highest loopback address",
      "router with the lowest loopback address",
      "router with the lowest priority"
    ],
    "correct": [
      0
    ],
    "explanation": "In VRRP, the router with the highest priority becomes the master router."
  },
  {
    "id": 7,
    "question": "Which HTTP status code is the correct response for a request with an incorrect password applied to a REST API session?",
    "options": [
      "HTTP Status Code 200",
      "HTTP Status Code 302",
      "HTTP Status Code 401",
      "HTTP Status Code 504"
    ],
    "correct": [
      2
    ],
    "explanation": "HTTP 401 Unauthorized is the correct response for authentication failures."
  },
  {
    "id": 8,
    "question": "Which statement about Cisco Express Forwarding is true?",
    "options": [
      "It uses a fast cache that is maintained in a router data plane.",
      "It maintains two tables in the data plane: the FIB and adjacency table.",
      "It makes forwarding decisions by a process that is scheduled through the IOS scheduler.",
      "The CPU of a router becomes directly involved with packet-switching decisions."
    ],
    "correct": [
      1
    ],
    "explanation": "CEF maintains the FIB (Forwarding Information Base) and adjacency table in the data plane for fast packet forwarding."
  },
  {
    "id": 9,
    "question": "Which IP SLA operation requires the IP SLA responder to be configured on the remote end?",
    "options": [
      "ICMP echo",
      "UDP jitter",
      "ICMP jitter",
      "TCP connect"
    ],
    "correct": [
      3
    ],
    "explanation": "TCP connect operations require an IP SLA responder on the remote end to complete the operation."
  },
  {
    "id": 10,
    "question": "Which statement about multicast RPs is true?",
    "options": [
      "RPs are required only when using protocol independent multicast dense mode.",
      "RPs are required for protocol independent multicast sparse mode and dense mode.",
      "By default, the RP is needed periodically to maintain sessions with sources and receivers.",
      "By default, the RP is needed only to start new sessions with sources and receivers."
    ],
    "correct": [
      3
    ],
    "explanation": "In PIM sparse mode, the RP is only needed to establish the initial multicast distribution tree."
  },
  {
    "id": 11,
    "question": "Which two mechanisms are available to secure NTP? (Choose two.)",
    "options": [
      "IP prefix list-based",
      "IPsec",
      "TACACS-based authentication",
      "IP access list-based",
      "Encrypted authentication"
    ],
    "correct": [
      3,
      4
    ],
    "explanation": "NTP can be secured using IP access lists and encrypted authentication (NTP authentication).",
    "multipleAnswers": true
  },
  {
    "id": 12,
    "question": "Which statement explains why Type 1 hypervisor is considered more efficient than Type 2 hypervisor?",
    "options": [
      "Type 1 hypervisor runs directly on the physical hardware of the host machine without relying on the underlying OS.",
      "Type 1 hypervisor enables other operating systems to run on it.",
      "Type 1 hypervisor relies on the existing OS of the host machine to access CPU, memory, storage, and network resources.",
      "Type 1 hypervisor is the only type of hypervisor that supports hardware acceleration techniques."
    ],
    "correct": [
      0
    ],
    "explanation": "Type 1 (bare-metal) hypervisors run directly on hardware, making them more efficient than Type 2 hypervisors that run on top of an OS."
  },
  {
    "id": 13,
    "question": "Which statement about a fabric access point is true?",
    "options": [
      "It is in local mode and must be connected directly to the fabric border node.",
      "It is in FlexConnect mode and must be connected directly to the fabric border node.",
      "It is in local mode and must be connected directly to the fabric edge switch.",
      "It is in FlexConnect mode and must be connected directly to the fabric edge switch."
    ],
    "correct": [
      2
    ],
    "explanation": "Fabric access points operate in local mode and connect to fabric edge switches in SD-Access architecture."
  },
  {
    "id": 14,
    "question": "In OSPF, which LSA type is responsible for pointing to the ASBR router?",
    "options": [
      "Type 1",
      "Type 2",
      "Type 3",
      "Type 4"
    ],
    "correct": [
      3
    ],
    "explanation": "Type 4 LSA (ASBR Summary LSA) points to the Autonomous System Boundary Router."
  },
  {
    "id": 15,
    "question": "What is the role of a fusion in an SD-Access solution?",
    "options": [
      "Provides connectivity to external networks",
      "Acts as a DNS server",
      "Performs route leaking between user-defined virtual networks and shared services",
      "Provides additional forwarding capacity to the fabric"
    ],
    "correct": [
      2
    ],
    "explanation": "A fusion router performs route leaking between VNs (Virtual Networks) and shared services in SD-Access."
  },
  {
    "id": 16,
    "question": "What is a benefit of deploying an on-premises infrastructure versus a cloud infrastructure deployment?",
    "options": [
      "Faster deployment times because additional infrastructure does not need to be purchased",
      "Lower latency between systems that are physically located near each other",
      "Less power and cooling resources needed to run infrastructure on-premises",
      "Ability to quickly increase compute power without the need to install additional hardware"
    ],
    "correct": [
      1
    ],
    "explanation": "On-premises infrastructure provides lower latency for systems that are physically co-located."
  },
  {
    "id": 17,
    "question": "What is a benefit of data modeling languages like YANG?",
    "options": [
      "They enable programmers to change or write their own application within the device operating system.",
      "They create more secure and efficient SNMP OIDs.",
      "They make the CLI simpler and more efficient.",
      "They provide a standardized data structure, which results in configuration scalability and consistency."
    ],
    "correct": [
      3
    ],
    "explanation": "YANG provides standardized data models that improve configuration consistency and scalability across network devices."
  },
  {
    "id": 18,
    "question": "Which statement describes the IP and MAC allocation requirements for virtual machines on Type 1 hypervisors?",
    "options": [
      "Each virtual machine requires a unique IP and MAC address to be able to reach other nodes.",
      "Each virtual machine requires a unique IP address but shares the MAC address with the physical server.",
      "Each virtual machine requires a unique IP address but shares the MAC address with the address of the physical server.",
      "Each virtual machine requires a unique MAC address but shares the IP address with the physical server."
    ],
    "correct": [
      0
    ],
    "explanation": "Each VM on a Type 1 hypervisor requires both unique IP and MAC addresses for proper network communication."
  },
  {
    "id": 19,
    "question": "A local router shows an EBGP neighbor in the Active state. Which statement is true about the local router?",
    "options": [
      "The local router has active prefix in the forwarding table from the neighboring router.",
      "The local router has BGP passive mode configured for the neighboring router.",
      "The local router is attempting to open a TCP session with the neighboring router.",
      "The local router is receiving prefixes from the neighboring router and adding them in RIB-IN."
    ],
    "correct": [
      2
    ],
    "explanation": "The Active state in BGP means the router is actively trying to establish a TCP connection with the neighbor."
  },
  {
    "id": 20,
    "question": "Which LISP infrastructure device provides connectivity between non-LISP sites and LISP sites by receiving non-LISP traffic with a LISP site destination?",
    "options": [
      "PETR (Proxy Egress Tunnel Router)",
      "PITR (Proxy Ingress Tunnel Router)",
      "Map Resolver",
      "Map Server"
    ],
    "correct": [
      1
    ],
    "explanation": "PITR (Proxy Ingress Tunnel Router) receives traffic from non-LISP sites destined for LISP sites and encapsulates it."
  }
];
