import type { Station } from "./types";

/**
 * Hand-authored octolinear layout (validated by src/data/subway/index.test.ts).
 *
 * Grid bands: C (Career) gy=0 · E (Education) gy=4 · P (Projects) gy=6 ·
 * W (Weekend) gy=9, dashed, branching 45° off P-01. The E line starts at gx=-1 so the earned
 * certifications fit to the left of the Security+ ↔ P-04 interchange, which is
 * pinned at gx=9 by the peanut spacing rule.
 *
 * Honesty rule: work that actually happened is "operational"; the remaining
 * cert path is "planned"; anything underway is "in-progress". A finished
 * role stays "operational" and carries its end date in `dates`.
 */
export const STATIONS: Station[] = [
  // ───────────────────────── E — Education (cyan) ─────────────────────────
  {
    code: "E-01",
    name: "High School",
    nameJa: "高校",
    lineCodes: ["E"],
    grid: { gx: -1, gy: 4 },
    status: "operational",
    dates: "2015 to 2020",
    summary:
      "West Career & Technical Academy, Las Vegas: a Graphic Design diploma. That's where the visual side of this map comes from. The technical line starts after it.",
  },
  {
    code: "E-02",
    name: "A+",
    nameJa: "A＋",
    lineCodes: ["E"],
    grid: { gx: 1, gy: 4 },
    status: "operational",
    dates: "Jun 2026",
    summary:
      "CompTIA A+ (220-1201 and 220-1202): hardware, operating systems, endpoint support and troubleshooting. The first step toward CSIS.",
    stack: [
      "Hardware",
      "Windows / Linux / macOS",
      "Endpoint support",
      "Troubleshooting",
    ],
  },
  {
    code: "E-03",
    name: "Network+",
    nameJa: "ネットワーク＋",
    lineCodes: ["E"],
    grid: { gx: 3, gy: 4 },
    status: "operational",
    dates: "Jun 2026",
    summary:
      "CompTIA Network+: addressing, routing and switching, and network troubleshooting. It's the credential behind the SD-WAN, VLAN segmentation and firewall work on the Career line.",
    stack: [
      "TCP/IP",
      "Routing & switching",
      "VLANs",
      "Network troubleshooting",
    ],
  },
  {
    code: "E-04",
    name: "IT Ops Specialist",
    nameJa: "IT運用専門",
    lineCodes: ["E"],
    grid: { gx: 5, gy: 4 },
    status: "operational",
    dates: "Jun 2026",
    summary:
      "CompTIA IT Operations Specialist (CIOS): the stackable credential awarded for holding A+ and Network+ together. It isn't a separate exam.",
    stack: ["A+", "Network+", "Stackable"],
  },
  {
    code: "E-05",
    name: "ITIL v4",
    nameJa: "ITIL v4",
    lineCodes: ["E"],
    grid: { gx: 7, gy: 4 },
    status: "operational",
    // Deliberately no `dates`: this one is asserted by the resume but no dated
    // certificate was to hand, and an invented date on a verifiable credential
    // is worse than none.
    summary:
      "ITIL v4 Foundations: the service-management terms I use for the GLPI ITSM setup at both companies. That's incident, problem, change and service request.",
    stack: [
      "Incident management",
      "Problem management",
      "Change enablement",
      "Service desk",
    ],
  },
  {
    code: "E-06",
    name: "Security+",
    nameJa: "セキュリティ＋",
    lineCodes: ["E"],
    grid: { gx: 9, gy: 4 },
    status: "operational",
    dates: "Sep 2026",
    hasBody: true,
    summary:
      "CompTIA Security+ (SY0-701), earned September 2026: threats and attacks, security architecture, operations and incident response, and governance. It's the credential behind the detection stack at its interchange.",
    stack: [
      "Threats & attacks",
      "Security architecture",
      "Operations & incident response",
      "Governance & risk",
    ],
  },
  {
    code: "E-07",
    name: "CySA+",
    nameJa: "サイサ＋",
    lineCodes: ["E"],
    grid: { gx: 11, gy: 4 },
    status: "operational",
    dates: "Sep 2026",
    summary:
      "CompTIA CySA+, earned September 2026: threat detection, behavioural analytics and incident response. It's the analyst side of the stack that's already running at P-04. Transfers to the Malware Analysis Lab.",
    stack: [
      "Threat detection",
      "Behavioural analytics",
      "Vulnerability management",
      "Incident response",
    ],
  },
  {
    code: "E-08",
    name: "PenTest+",
    nameJa: "ペンテスト＋",
    lineCodes: ["E"],
    grid: { gx: 13, gy: 4 },
    status: "operational",
    dates: "Oct 2026",
    summary:
      "CompTIA PenTest+, earned October 2026: scoping and planning, reconnaissance, exploitation, and writing findings up so someone can act on them. That last part matters most day to day.",
    stack: [
      "Scoping & planning",
      "Reconnaissance",
      "Exploitation",
      "Reporting",
    ],
  },
  {
    code: "E-09",
    name: "Project+",
    nameJa: "プロジェクト＋",
    lineCodes: ["E"],
    grid: { gx: 15, gy: 4 },
    status: "operational",
    dates: "Sep 2026",
    summary:
      "CompTIA Project+ (PK0-005), earned September 2026: project scoping, scheduling, communication and delivery. That's what running a $750K budget and multi-site rollouts takes.",
    stack: [
      "Project scoping",
      "Scheduling",
      "Stakeholder communication",
      "Delivery",
    ],
  },
  {
    code: "E-10",
    name: "CSIS",
    nameJa: "CSIS",
    lineCodes: ["E"],
    grid: { gx: 17, gy: 4 },
    status: "operational",
    dates: "Sep 2026",
    summary:
      "CompTIA Secure Infrastructure Specialist (CSIS): the stackable credential awarded for holding A+, Network+ and Security+ together. It isn't a fourth exam.",
    stack: ["A+", "Network+", "Security+", "Stackable"],
  },
  {
    code: "E-11",
    name: "Data+",
    nameJa: "データ＋",
    lineCodes: ["E"],
    grid: { gx: 19, gy: 4 },
    status: "operational",
    dates: "Sep 2026",
    summary:
      "CompTIA Data+ (DA0-002), earned September 2026: data concepts, mining, analysis, visualisation and governance. It's the credential side of the SQL Server and Power BI reporting the business runs on.",
    stack: [
      "Data concepts",
      "Data mining",
      "Analysis",
      "Visualisation",
      "Data governance",
    ],
  },
  {
    code: "E-14",
    name: "CSAP",
    nameJa: "CSAP",
    lineCodes: ["E"],
    grid: { gx: 21, gy: 4 },
    status: "operational",
    dates: "Sep 2026",
    summary:
      "CompTIA Security Analytics Professional (CSAP): the stackable credential awarded for holding Security+ and CySA+ together. It isn't a separate exam.",
    stack: ["Security+", "CySA+", "Stackable"],
  },
  {
    code: "E-12",
    name: "WGU B.S. Cybersecurity",
    nameJa: "学士課程",
    lineCodes: ["E"],
    grid: { gx: 23, gy: 4 },
    status: "operational",
    terminus: true,
    labelSide: "below", // keep the upward master's spur clear of the label
    labelBand: "near", // pull the below-label up off the Projects trunk
    dates: "Sep 2026",
    hasBody: true,
    summary:
      "Western Governors University: B.S. Cybersecurity & Information Assurance, graduated September 2026. It's competency-based, so each course is a proctored assessment or a defended project and not seat time.",
    stack: [
      "Security operations",
      "Network security",
      "Digital forensics",
      "Secure software",
      "Governance & compliance",
    ],
  },
  {
    code: "E-13",
    name: "M.S. Cybersecurity",
    nameJa: "修士課程",
    lineCodes: ["E"],
    grid: { gx: 23, gy: 2 },
    status: "operational",
    dates: "Oct 2026",
    summary:
      "Western Governors University: M.S. Cybersecurity & Information Assurance, completed October 2026, on the same competency-based model as the bachelor's.",
  },

  // ───────────────────────── P — Projects (magenta) ─────────────────────────
  {
    code: "P-01",
    name: "Proxmox Homelab",
    nameJa: "ホームラボ",
    lineCodes: ["P"],
    grid: { gx: 3, gy: 6 },
    status: "operational",
    labelSide: "above", // keep the Weekend spur clear of the label
    hasBody: true,
    summary: "Proxmox VE cluster hosting dozens of self-hosted services.",
    dates: "2020 to Present",
    stack: ["Proxmox VE", "Docker", "LXC", "Tailscale", "Nginx"],
  },
  {
    code: "P-03",
    name: "Yacht AV / UniFi Network",
    nameJa: "ヨットAV網",
    lineCodes: ["P"],
    grid: { gx: 7, gy: 6 },
    status: "operational",
    hasBody: true,
    summary: "Full network + AV integration on Ocean Alexander 32E and Princess Y72.",
    dates: "2025",
    stack: ["UniFi", "Control4", "Dual Starlink", "VLANs", "PoE"],
    relatedPosts: ["yacht-av-network"],
  },
  {
    code: "P-04",
    name: "Security Observability Stack",
    nameJa: "監視基盤",
    lineCodes: ["P"],
    grid: { gx: 9, gy: 6 },
    status: "operational",
    hasBody: true,
    // No `dates` yet: the resume's "since 2023" refers to the uptime figure, not
    // to when this stack went in, and nothing on hand dates the deployment. An
    // inferred date on the marquee station is not worth the risk.
    summary:
      "Detection and monitoring in production across eight sites: Wazuh, Suricata and Zeek feeding Graylog, Elasticsearch and Grafana. Transfer from Security+.",
    stack: [
      "Wazuh",
      "Suricata",
      "Zeek",
      "Graylog",
      "Elasticsearch",
      "Grafana",
    ],
  },
  {
    code: "P-05",
    name: "Malware Analysis Lab",
    nameJa: "マルウェア解析室",
    lineCodes: ["P"],
    grid: { gx: 11, gy: 6 },
    status: "planned",
    summary: "Planned hardened QEMU/KVM detonation lab. Transfer from CySA+.",
    stack: ["QEMU/KVM", "Linux", "Network isolation"],
  },
  {
    code: "P-07",
    name: "Montr Signage",
    nameJa: "モントル",
    lineCodes: ["P"],
    grid: { gx: 15, gy: 6 },
    status: "operational",
    hasBody: true,
    summary: "Distributed digital signage: Rust client, Node/TS server, 25+ displays.",
    dates: "2025 to Present",
    stack: ["Rust", "Node.js", "TypeScript", "WebSocket", "mpv"],
    links: [{ label: "github.com/0x000NULL", href: "https://github.com/0x000NULL" }],
    relatedPosts: ["montr-signage"],
  },
  {
    code: "P-08",
    name: "Fimil",
    nameJa: "フィミル",
    lineCodes: ["P"],
    grid: { gx: 17, gy: 6 },
    status: "operational",
    terminus: true,
    summary:
      "Security scanning platform I built and ran on Kubernetes on DigitalOcean. It scanned 200+ of my repos and Malco's, running 13 scanners per repo and removing duplicate findings across them.",
    dates: "2026",
    stack: ["Python", "FastAPI", "Celery", "PostgreSQL", "Redis", "React", "Kubernetes", "Helm"],
  },

  // ───────────────────────── C — Career (red, express) ─────────────────────────
  {
    code: "C-00",
    name: "Starbucks",
    nameJa: "スターバックス",
    lineCodes: ["C"],
    grid: { gx: -1, gy: 0 },
    status: "operational",
    summary:
      "Assistant Store Manager for the four years before the technical work.",
    dates: "Jun 2017 to Sep 2021",
  },
  {
    code: "C-01",
    name: "Malco / Budget",
    nameJa: "マルコ社",
    lineCodes: ["C"],
    grid: { gx: 2, gy: 0 },
    status: "operational",
    hasBody: true,
    summary:
      "Chief Technology Officer: security operations, infrastructure and software for 314 employees across eight locations. Uptime has been 99.993% since 2023, on a $750K annual IT budget.",
    dates: "Sep 2021 to Present",
    stack: [
      "Wazuh",
      "Suricata",
      "Microsoft Defender",
      "Sentinel",
      "Docker",
      "SD-WAN",
      "Cisco IOS",
      "Terraform",
      "Node.js",
      "Python/FastAPI",
    ],
    links: [{ label: "Résumé (PDF)", href: "/resume.pdf" }],
  },
  {
    code: "C-03",
    name: "Twelve Management",
    nameJa: "トゥエルブ社",
    lineCodes: ["C"],
    grid: { gx: 5, gy: 0 },
    status: "operational",
    express: true,
    hasBody: true,
    summary:
      "Chief Technology Officer: IT built from scratch for nine subsidiaries and a team of 52.",
    dates: "Nov 2021 to Present",
    stack: ["Windows Server", "Active Directory", "Networking", "Security Policy"],
    links: [{ label: "Résumé (PDF)", href: "/resume.pdf" }],
  },

  // Milestones of the CTO run, each a resume bullet. No dates: these ran in
  // parallel across 2021 to present, and a guessed year would be invented.
  {
    code: "C-04",
    name: "Security Operations",
    nameJa: "セキュリティ運用",
    lineCodes: ["C"],
    grid: { gx: 8, gy: 0 },
    status: "operational",
    summary:
      "Sole responder for 314 employees across eight sites. Wazuh, Suricata and Zeek do detection, and Graylog and Elasticsearch do aggregation. Microsoft Defender and Sentinel cover the Windows and Azure side. I also do forensic investigation of suspect endpoints.",
    stack: ["Wazuh", "Suricata", "Zeek", "Defender", "Sentinel", "Forensics"],
  },
  {
    code: "C-05",
    name: "PCI DSS Compliance",
    nameJa: "PCI DSS準拠",
    lineCodes: ["C"],
    grid: { gx: 11, gy: 0 },
    status: "operational",
    summary:
      "I own PCI DSS across every payment system. That's recurring audits, vulnerability remediation cycles and defending a live cardholder data environment. AD hardening and network segmentation back it up.",
    stack: ["PCI DSS", "Active Directory", "Group Policy", "VLAN segmentation"],
  },
  {
    code: "C-06",
    name: "Paperless Platform",
    nameJa: "ペーパーレス基盤",
    lineCodes: ["C"],
    grid: { gx: 14, gy: 0 },
    status: "operational",
    summary:
      "The distributed application stack that replaced paper across the company. It covers digital check-in/check-out at ~5,600 transactions a day, claims management, vehicle inspections and a rental workflow engine. It runs in Docker on three DigitalOcean servers behind a load balancer, built with Terraform.",
    stack: ["Node.js", "Express", "MongoDB", "Docker", "Caddy", "Terraform"],
  },
  {
    code: "C-07",
    name: "Maverik Mainframe API",
    nameJa: "メインフレームAPI",
    lineCodes: ["C"],
    grid: { gx: 17, gy: 0 },
    status: "operational",
    summary:
      "Maverik: an API over the mainframe rental platform's Bluezone HLLAPI interface. It saves $260,000 a year in labor.",
    stack: ["Node.js", "C#", "HLLAPI"],
  },
  {
    code: "C-08",
    name: "MCP Data Servers",
    nameJa: "MCPサーバー",
    lineCodes: ["C"],
    grid: { gx: 20, gy: 0 },
    status: "operational",
    terminus: true,
    summary:
      "Internal Model Context Protocol servers. They put the rental, fleet-reporting and rate-management SQL Server databases behind an interface agents can call.",
    stack: ["MCP", "SQL Server", "Python"],
  },

  // ───────────────────────── W — Weekend (dashed spur off P-01) ─────────────────────
  // Keep these in trunk order (lines.ts): list views and the alternating label rows
  // follow array order, and the stops are only 2 apart.
  {
    code: "W-01",
    name: "Honda Beat K24",
    nameJa: "ホンダ・ビート",
    lineCodes: ["W"],
    grid: { gx: 6, gy: 9 },
    status: "operational",
    summary: "Mid-engine K24 swap targeting 200+ HP.",
  },
  {
    code: "W-04",
    name: "PISTON",
    nameJa: "ピストン",
    lineCodes: ["W"],
    grid: { gx: 8, gy: 9 },
    status: "in-progress", // early alpha; downloads at pistonsim.com
    summary:
      "Engine simulator and virtual dyno in C++17 for four-stroke engines, with a Windows GUI and a command-line tool. Early alpha: its numbers are not validated.",
    stack: ["C++17", "CMake", "ImGui"],
    links: [
      {
        label: "PISTON engine simulator (official site)",
        href: "https://pistonsim.com/",
      },
      {
        label: "PISTON: engine dyno simulator",
        href: "https://projects.ethanaldrich.net/piston/",
      },
    ],
  },
  {
    code: "W-02",
    name: "AE101 Levin",
    nameJa: "カローラ・レビン",
    lineCodes: ["W"],
    grid: { gx: 10, gy: 9 },
    status: "operational",
    summary: "1992 Toyota Corolla Levin SJ with a 4A-GE 20V Silvertop, JDM import.",
  },
  {
    code: "W-05",
    name: "Fruit Basket",
    nameJa: "フルーツバスケット",
    lineCodes: ["W"],
    grid: { gx: 12, gy: 9 },
    status: "operational",
    summary:
      "Fruit Basket: 15 console emulators and one launcher for Windows, macOS and Linux. No BIOS files needed. There's one fruit for each console, from the Atari 2600 to the PS2 and PSP. The launcher installs and updates them.",
    links: [
      {
        label: "Fruit Basket: emulators and recompilers, one per console",
        href: "https://projects.ethanaldrich.net/fruit-basket/",
      },
      {
        label: "Fruit Basket launcher download",
        href: "https://projects.ethanaldrich.net/fruit-basket/launcher/",
      },
    ],
  },
  {
    code: "W-03",
    name: "Racecar Build",
    nameJa: "レーシングカー",
    lineCodes: ["W"],
    grid: { gx: 14, gy: 9 },
    status: "planned",
    summary: "Twin-charged K24 in a 4130 chromoly space frame. Early fabrication.",
  },
  {
    code: "W-06",
    name: "GTA VI Modding Tools",
    nameJa: "MODツール",
    lineCodes: ["W"],
    grid: { gx: 16, gy: 9 },
    status: "operational",
    hasBody: true,
    summary:
      "Three tools for GTA VI: ViceHook (script hook, .asi loader and trainer for offline story mode), vicerpf (RPF9 archive tool) and a browser save editor. 25,000+ ViceHook and 7,500+ vicerpf downloads (December 2026).",
    stack: ["Rust", "Python", "MCP", "MinHook"],
    links: [
      {
        label: "ViceHook: GTA VI script hook, .asi loader and trainer",
        href: "https://projects.ethanaldrich.net/vicehook/",
      },
      {
        label: "vicerpf: tool for GTA VI RPF9 archives",
        href: "https://projects.ethanaldrich.net/vicerpf/",
      },
      {
        label: "GTA VI save editor: runs in the browser",
        href: "https://projects.ethanaldrich.net/gta6-save-editor/",
      },
    ],
  },
];
