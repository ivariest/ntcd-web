export type Service = {
  slug: string;
  title: string;
  navLabel: string;
  icon: "code" | "cloud" | "shield" | "academy";
  heroImage: string;
  detailImage: string;
  focusHeading: string;
  intro: string;
  summary: string;
  problem: string;
  audience: string[];
  focus: string[];
  capabilities: string[];
  deliverables: string[];
  useCases: string[];
  outcomes: string[];
  process: string[];
  cta: string;
};

export const site = {
  name: "NTCD",
  fullName: "PT Naga Tobing Cyber Development",
  description:
    "A modern company profile for software, infrastructure, cyber security, and cyber academy services.",
  contactEmail: "hello@ntcd.co.id",
  address: [
    "Infiniti Office Menara Cakrawala 12th Floor Unit 5A",
    "Jl. M.H. Thamrin Kav 9. Menteng",
    "Jakarta Pusat 10340"
  ]
};

export const services: Service[] = [
  {
    slug: "software-development",
    title: "Software Development",
    navLabel: "Software Development",
    icon: "code",
    heroImage: "/hero-studio.png",
    detailImage: "/service-software-detail.png",
    focusHeading: "From concept to usable product.",
    intro:
      "We help companies turn requirements into modern digital products, internal systems, and web platforms that are ready to launch and ready to scale.",
    summary:
      "End-to-end software delivery for teams that need sharper product thinking, stronger UX, and dependable engineering execution.",
    problem:
      "Many teams know what needs to be digitized, but the delivery breaks down between unclear scope, inconsistent UI decisions, and an engineering foundation that is hard to maintain.",
    audience: [
      "SMEs and enterprises modernizing legacy systems",
      "Teams needing a reliable build partner",
      "Businesses launching new digital products"
    ],
    focus: [
      "UI/UX design",
      "Web applications",
      "Internal business systems",
      "Frontend and backend implementation"
    ],
    capabilities: [
      "Product discovery and scoping",
      "UI/UX flows, wireframes, and interface systems",
      "Responsive web and company profile development",
      "Frontend architecture with reusable components",
      "Backend services and API development",
      "QA, deployment, and post-launch support"
    ],
    deliverables: [
      "Business-ready web platforms",
      "Reusable component architecture",
      "API documentation and handoff",
      "Launch and support plan"
    ],
    useCases: [
      "Company profile and corporate websites",
      "Internal operational systems",
      "Customer portals and dashboards",
      "Modernization of legacy web applications"
    ],
    outcomes: [
      "A clearer product scope before development starts",
      "A professional interface that supports trust and conversion",
      "A scalable frontend and backend foundation",
      "A launch-ready product with maintainable code"
    ],
    process: ["Discover", "Design", "Build", "Test", "Launch", "Support"],
    cta: "Talk to us about your next software build"
  },
  {
    slug: "networking-cloud-datacenter",
    title: "Networking, Cloud & Datacenter",
    navLabel: "Networking, Cloud & Datacenter",
    icon: "cloud",
    heroImage: "/hero-cloud-datacenter.png",
    detailImage: "/service-cloud-detail.png",
    focusHeading: "Infrastructure built to stay reliable.",
    intro:
      "We help organizations modernize infrastructure, improve availability, and make cloud and datacenter decisions with more confidence.",
    summary:
      "Infrastructure support for teams that need cleaner architecture, more resilient operations, and a clearer path to modernization.",
    problem:
      "Infrastructure often grows through urgent fixes, disconnected vendors, and unclear ownership. The result is fragile operations, slow changes, and architecture that is difficult to scale safely.",
    audience: [
      "Businesses planning cloud migration",
      "IT teams modernizing network environments",
      "Organizations with on-prem and hybrid infrastructure"
    ],
    focus: [
      "Network design",
      "Cloud migration",
      "Datacenter setup",
      "Infrastructure monitoring"
    ],
    capabilities: [
      "Network assessment and architecture",
      "Cloud deployment and migration planning",
      "Hybrid infrastructure and datacenter planning",
      "Firewall, routing, switching, and connectivity advisory",
      "Backup, recovery, and disaster readiness",
      "Monitoring and maintenance strategy"
    ],
    deliverables: [
      "Infrastructure roadmap",
      "Cloud and network architecture",
      "Migration checklist",
      "Operational support framework"
    ],
    useCases: [
      "Office and branch network modernization",
      "Cloud migration planning",
      "Hybrid datacenter architecture",
      "Backup, recovery, and monitoring improvement"
    ],
    outcomes: [
      "A clearer infrastructure roadmap",
      "More reliable connectivity and system availability",
      "Cleaner operational ownership",
      "Better readiness for growth and incidents"
    ],
    process: ["Assess", "Architect", "Migrate", "Stabilize", "Monitor", "Optimize"],
    cta: "Discuss your infrastructure roadmap"
  },
  {
    slug: "cyber-security",
    title: "Cyber Security",
    navLabel: "Cyber Security",
    icon: "shield",
    heroImage: "/hero-cyber-security.png",
    detailImage: "/service-cyber-detail.png",
    focusHeading: "Security with practical priorities.",
    intro:
      "We help businesses reduce operational and security risk through assessments, hardening programs, readiness planning, and practical remediation guidance.",
    summary:
      "Security-first support for organizations that need clearer priorities, stronger protection, and a more mature security baseline.",
    problem:
      "Security risk becomes difficult to manage when findings, users, devices, vendors, and policies are all handled separately. Teams need a clearer view of what matters first and what should be fixed next.",
    audience: [
      "Teams that need a security baseline",
      "Businesses preparing for audits or compliance",
      "Organizations improving incident readiness"
    ],
    focus: [
      "Security assessment",
      "Vulnerability management",
      "Security hardening",
      "Security awareness"
    ],
    capabilities: [
      "Security audit and advisory",
      "Penetration testing coordination",
      "Vulnerability assessment and remediation planning",
      "Endpoint and network protection guidance",
      "Policy, governance, and hardening support"
    ],
    deliverables: [
      "Risk assessment summary",
      "Prioritized remediation plan",
      "Security improvement roadmap",
      "Awareness and policy recommendations"
    ],
    useCases: [
      "Security baseline assessment",
      "Vulnerability and remediation program",
      "Endpoint and network hardening",
      "Security awareness for internal teams"
    ],
    outcomes: [
      "A prioritized view of risk",
      "Practical remediation steps",
      "Improved resilience across people, systems, and networks",
      "A stronger foundation for audits and compliance"
    ],
    process: ["Assess", "Prioritize", "Harden", "Educate", "Validate", "Improve"],
    cta: "Strengthen your security posture with NTCD"
  },
  {
    slug: "cyber-academy",
    title: "Cyber Academy",
    navLabel: "Cyber Academy",
    icon: "academy",
    heroImage: "/hero-cyber-academy.png",
    detailImage: "/service-academy-detail.png",
    focusHeading: "Training paths that build real capability.",
    intro:
      "We create cyber learning programs for organizations, professionals, and new learners who need practical knowledge they can actually apply.",
    summary:
      "Training-focused programs for awareness, upskilling, and cyber capability growth across teams and communities.",
    problem:
      "Cyber capability is not built by tools alone. Teams and learners also need structured training paths that connect concepts, habits, and hands-on application.",
    audience: [
      "Students and fresh graduates",
      "Professionals reskilling into cyber",
      "Companies running internal awareness programs"
    ],
    focus: [
      "Awareness programs",
      "Bootcamps",
      "Corporate training",
      "Certification-oriented learning"
    ],
    capabilities: [
      "Beginner to advanced learning tracks",
      "Workshop and seminar delivery",
      "Cyber awareness programs for organizations",
      "Corporate awareness training",
      "Program design for future academy growth"
    ],
    deliverables: [
      "Training syllabus",
      "Program landing pages",
      "Lead capture flow",
      "Corporate training proposal"
    ],
    useCases: [
      "Corporate cyber awareness training",
      "Beginner cyber security bootcamps",
      "Workshops for schools and communities",
      "Upskilling programs for IT teams"
    ],
    outcomes: [
      "More confident learners and internal teams",
      "Clearer training paths for different skill levels",
      "Practical awareness that supports daily security habits",
      "A scalable academy business line for NTCD"
    ],
    process: ["Define", "Design", "Deliver", "Practice", "Assess", "Grow"],
    cta: "Explore cyber training and academy programs"
  }
];

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Service" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export const metrics = [
  { value: "Software", label: "product engineering" },
  { value: "Infrastructure", label: "network, cloud, and datacenter" },
  { value: "Cloud", label: "infrastructure readiness" },
  { value: "Cyber", label: "security-aware delivery" }
];

export const reasons = [
  {
    title: "End-to-end delivery",
    text: "We can move from problem framing to deployment without turning the experience into a handoff maze."
  },
  {
    title: "Security-aware by default",
    text: "Even software projects are shaped with resilience, access control, and risk reduction in mind."
  },
  {
    title: "Built for growth",
    text: "The structure is intentionally reusable so new services and landing pages can be added later."
  }
];

export const process = [
  {
    step: "01",
    title: "Discover",
    text: "Understand the business problem, target audience, and outcome we want the site to drive."
  },
  {
    step: "02",
    title: "Design",
    text: "Shape the visual system, page hierarchy, and content blocks around clarity and trust."
  },
  {
    step: "03",
    title: "Build",
    text: "Implement the responsive site in a modular frontend architecture ready for scale."
  },
  {
    step: "04",
    title: "Connect",
    text: "Prepare the content flow for WordPress so non-technical updates stay manageable."
  }
];

export const aboutValues = [
  {
    title: "Clarity",
    text: "We keep the message direct so buyers quickly understand what NTCD does."
  },
  {
    title: "Confidence",
    text: "The presentation should feel premium, credible, and capable."
  },
  {
    title: "Adaptability",
    text: "The website should grow as the services and academy expand."
  }
];
