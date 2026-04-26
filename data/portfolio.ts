import {
  Binary,
  Bot,
  BriefcaseBusiness,
  Bug,
  Fingerprint,
  GitBranch,
  GraduationCap,
  Lock,
  Radar,
  ScanSearch,
  ServerCog,
  ShieldCheck,
  TerminalSquare,
  Waypoints
} from "lucide-react";

export const heroStats = [
  { label: "Attack Surface Reviews", value: "12+" },
  { label: "Security Labs Built", value: "08" },
  { label: "Internship Ready", value: "2026" }
];

export const focusAreas = [
  "Penetration Testing",
  "Vulnerability Assessment",
  "Blockchain Security",
  "Attack Simulation",
  "Linux Hardening"
];

export const education = [
  {
    title: "B.Sc. (Hons) Cyber Security",
    institution: "K.R. Mangalam University",
    period: "2024-2027",
    accent: "Current Mission"
  },
  {
    title: "Class XII (CBSE)",
    institution: "Kendriya Vidyalaya, New Delhi",
    period: "2024",
    accent: "Academic Milestone"
  },
  {
    title: "Class X (CBSE)",
    institution: "Kendriya Vidyalaya, New Delhi",
    period: "2022",
    accent: "Foundation Layer"
  }
];

export const skillGroups = [
  {
    title: "Programming",
    icon: Binary,
    items: ["Python", "JavaScript", "HTML", "CSS"]
  },
  {
    title: "Security Tools",
    icon: ShieldCheck,
    items: ["Kali Linux", "Burp Suite", "Penetration Testing", "Vulnerability Assessment"]
  },
  {
    title: "Tools & Cloud",
    icon: ServerCog,
    items: ["Linux Access Management", "Linux Hardening", "Git", "GitHub", "Render", "Supabase"]
  },
  {
    title: "Specializations",
    icon: Fingerprint,
    items: ["Blockchain Security", "Attack Simulation", "Security Testing"]
  }
];

export const projects = [
  {
    title: "Sentinel-X",
    status: "Ongoing",
    objective: "Deliver secure collaboration with privacy-first messaging and active surface analysis.",
    problem:
      "A modern chat platform should protect conversations while helping users understand potential exposure points before threats escalate.",
    highlights: [
      "Encrypted chat module with client-side encryption",
      "Secure message exchange with Supabase authentication",
      "Integrated vulnerability scanner workflows",
      "Port scanner concepts for host visibility"
    ],
    tools: ["Python", "HTML", "CSS", "JavaScript", "Render", "Supabase"],
    accent: "Primary Launch",
    icon: Lock
  },
  {
    title: "PhantomShield",
    status: "Ongoing",
    objective: "Model adversarial behavior after authentication to validate resilience beyond the login wall.",
    problem:
      "Many systems fail after the perimeter. This environment explores post-auth attack simulation and the trust abuse paths that teams often overlook.",
    highlights: [
      "Post-authentication attack simulation",
      "Account takeover testing flows",
      "Insider threat scenario modeling",
      "Risk scoring and decoy environment validation"
    ],
    tools: ["Security Testing", "Attack Simulation", "Risk Validation"],
    accent: "Red Team Lab",
    icon: Radar
  },
  {
    title: "Bug Bounty Research",
    status: "Field Practice",
    objective: "Learn from real systems, real constraints, and real disclosure discipline.",
    problem:
      "Responsible research requires balancing curiosity, technical rigor, ethics, and communication while working against live targets.",
    highlights: [
      "Real-world vulnerability discovery exposure",
      "Responsible disclosure workflow awareness",
      "Live target security testing practice",
      "Continuous learning through observed edge cases"
    ],
    tools: ["Bug Hunting", "Disclosure", "Recon", "Validation"],
    accent: "Live Recon",
    icon: Bug
  }
];

export const missionTimeline = [
  {
    title: "IT & Cybersecurity Intern",
    company: "Paxmah Infotech Private Limited, Delhi",
    period: "Jun 2025 - Jul 2025",
    summary:
      "Worked across system review, Linux hardening, and operational resilience in a practical IT environment.",
    bullets: [
      "Identified vulnerabilities across assigned environments",
      "Supported Linux system hardening",
      "Prepared secure IT workflow documentation",
      "Monitored and troubleshot systems"
    ],
    icon: BriefcaseBusiness
  }
];

export const certifications = [
  { title: "Cybersecurity Fundamentals", issuer: "UpGrad", icon: ShieldCheck },
  { title: "Python Programming Course", issuer: "UpGrad", icon: TerminalSquare }
];

export const events = [
  "Amazon Best in Tech Awards",
  "MediaTek Dimensity Tech Event",
  "Game On with MSI",
  "Game On with Nord 5"
];

export const contactLinks = [
  {
    label: "Email",
    value: "Use the secure contact form below",
    href: "#contact",
    icon: Bot
  },
  {
    label: "Phone",
    value: "Shared during direct outreach",
    href: "#contact",
    icon: Waypoints
  },
  {
    label: "GitHub",
    value: "GitHub profile available on request",
    href: "#contact",
    icon: GitBranch
  },
  {
    label: "LinkedIn",
    value: "LinkedIn details shared on connection",
    href: "#contact",
    icon: GraduationCap
  }
];

export const terminalFeed = [
  "Initializing defense lattice...",
  "Loading encrypted node clusters...",
  "Firewall rings stabilized.",
  "Threat telemetry online."
];

export const heroPills = [
  "Futuristic SOC Thinking",
  "Security Research Mindset",
  "Hands-On Offensive Testing",
  "Resilient Systems Focus"
];

export const missionMetrics = [
  { label: "Threat Models", value: "09" },
  { label: "Linux Labs", value: "14" },
  { label: "Security Focus", value: "24/7" }
];

export const expertisePanels = [
  {
    title: "Attack Surface Mapping",
    description: "Tracing trust boundaries, exposed endpoints, and weak operational assumptions.",
    icon: ScanSearch
  },
  {
    title: "Linux Defense Ops",
    description: "Hardening systems with disciplined access controls, patching, and observability.",
    icon: ServerCog
  },
  {
    title: "Adversarial Simulation",
    description: "Thinking through exploitation chains before they become incidents.",
    icon: Radar
  }
];
