/**
 * Single source of truth for all page content.
 * Edit copy, links, projects and stack here instead of changing components.
 */

export const site = {
  name: "Paul Bernard",
  title: "Paul Bernard | Full-stack, DevOps & AI engineer in Trinidad",
  description:
    "Paul Bernard is a full-stack, DevOps and AI engineer in Trinidad & Tobago, and the founder of Vulkan Technologies, the company behind Konvelo and IslandKit.",
  location: "Trinidad & Tobago",
  email: "hello@pbernard.dev",
} as const;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Strengths", href: "#strengths" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  /** The part of the headline shown in the accent colour. */
  highlight: "business workflows",
  headline: "I build production-ready software systems for real business workflows.",
  copy: "Full-stack, DevOps and AI engineer in Trinidad & Tobago. Founder of Vulkan Technologies, the company behind Konvelo and IslandKit.",
  primaryCta: { label: "See my work", href: "#work" },
  secondaryCta: { label: "Email me", href: `mailto:${site.email}` },
} as const;

export const about = {
  heading: "About",
  body: [
    "I'm a DevOps engineer and software developer in Trinidad & Tobago, with 7+ years of experience designing, automating and operating production systems across retail, distribution, IoT and SaaS.",
    "I've led and contributed to projects that bring hardware, software, cloud and data together. One is a hardware integration platform built on RFID technology. I designed and built both the hardware and the software, and integrated them into one system the business can monitor and manage. Another is a modular fuel and retail management system covering retail, wholesale, delivery, compliance and stakeholder management.",
    "I use AI throughout my work, from planning and coding to testing and deployment. I set the direction, review the output and own the result. I'm most effective where DevOps, software, AI, automation and data meet, on systems that need to be reliable and built around how a business really operates.",
  ],
} as const;

/** Logo keys map to imports in src/components/Work.astro */
export type LogoKey =
  | "konvelo"
  | "vulkan"
  | "islandkit"
  | "concorde"
  | "appdoctor";

export interface Project {
  title: string;
  logo: LogoKey;
  /** The artwork fills its tile, instead of sitting on white. */
  logoFill?: boolean;
  status?: string;
  url?: string;
  description: string;
  /** The real path work takes through the system, in order. */
  flow?: string[];
  stack: string[];
}

export const work = {
  heading: "Work",
  company: {
    title: "Vulkan Technologies",
    logo: "vulkan" as LogoKey,
    description: "My software company. I build systems for clients, and run our own products.",
    projects: [
      {
        title: "Konvelo",
        logo: "konvelo",
        status: "Live",
        url: "https://konvelo.io",
        description:
          "An omnichannel customer communication platform for businesses. It brings conversations, customer profiles and follow-ups into one place, where AI answers from the company's own knowledge and staff can take over at any time. WhatsApp and web chat are live, with Instagram, Messenger, Telegram and email to follow.",
        flow: ["Channels", "Queue", "AI reply", "Shared inbox", "Staff handover"],
        stack: [
          "Java",
          "Spring Boot",
          "Angular",
          "PostgreSQL",
          "Redis",
          "RabbitMQ",
          "LLMs",
          "Docker",
        ],
      },
      {
        title: "IslandKit",
        logo: "islandkit",
        status: "Live",
        url: "https://islandkit.blog",
        description:
          "A digital publisher for the Caribbean. It helps people with everyday questions about money, careers, business, education and travel, through free articles written for the islands they apply to.",
        flow: ["Research", "Write", "Edit", "Publish"],
        stack: ["Spring Boot", "Angular SSR", "PostgreSQL", "Redis", "AI agents", "Docker"],
      },
    ] as Project[],
  },
  partners: {
    title: "Partner projects",
    projects: [
      {
        title: "ConcordeApp",
        url: "https://www.concordeapp.com/",
        logo: "concorde",
        logoFill: true,
        description:
          "An app that helps people get more from events: it records voice notes, summarizes them with AI and keeps track of contacts and follow-ups. I plan the architecture, and design and develop the mobile app, AI integration and backend.",
        stack: ["Spring Boot", "Angular", "Flutter", "Firebase", "Python", "AI"],
      },
      {
        title: "AppDoctor",
        url: "https://app-doctor.io/",
        logo: "appdoctor",
        logoFill: true,
        description:
          "Intelligent app management for businesses. It simplifies how teams look after their apps, from app health and crash reports to performance insights. I support the product architecture and data integrations.",
        stack: ["Spring Boot", "Angular", "Firebase"],
      },
    ] as Project[],
  },
} as const;

export const strengths = {
  heading: "Engineering strengths",
  items: [
    {
      title: "Backend systems",
      body: "I design the core of a system so it handles real workloads, protects company data and can grow with the business.",
    },
    {
      title: "Frontend applications",
      body: "I turn complicated processes into clear screens that staff and customers can pick up quickly.",
    },
    {
      title: "DevOps and infrastructure",
      body: "I take software from development to production, keep it available, and find and fix problems when they come up.",
    },
    {
      title: "AI engineering and automation",
      body: "I build AI agents and assistants that take repetitive work off a team, while people keep control of the decisions.",
    },
    {
      title: "Business systems",
      body: "I learn how departments work, then connect their purchasing, stock, sales and reporting so everyone works from the same information.",
    },
    {
      title: "Product thinking",
      body: "I take an idea from first plan to working product, and use AI-assisted development to get it in front of customers sooner.",
    },
  ],
} as const;

export interface Employer {
  company: string;
  roles: {
    title: string;
    /** Hidden until it is set. */
    period?: string;
    body: string;
  }[];
}

export const experience = {
  heading: "Experience",
  employers: [
    {
      company: "Vulkan Technologies",
      roles: [
        {
          title: "Founder and engineer",
          period: "Jun 2019 to present",
          body: "I help businesses replace manual work and disconnected tools with software and AI that fit how they operate. I work with clients from the first conversation through design, delivery and support, and lead the company's own products.",
        },
      ],
    },
    {
      company: "Unipet Group",
      roles: [
        {
          title: "DevOps Engineer",
          period: "Jun 2024 to present",
          body: "I design, build and roll out the company's software and hardware solutions, including its private Odoo modules, integrations and infrastructure.",
        },
        {
          title: "Junior Developer of Operations Engineer",
          period: "Jun 2023 to Jun 2024",
          body: "I developed low-code applications and automation for the company's operations.",
        },
        {
          title: "Junior Business Delivery Engineer",
          period: "Jan 2021 to Jun 2023",
          body: "I supported the digital transformation of departmental processes, with business applications and Power BI dashboards.",
        },
        {
          title: "Project Support (contract)",
          period: "Aug 2020 to Jan 2021",
          body: "I worked on developing the company's human resource management software.",
        },
      ],
    },
    {
      company: "South Caribbean Conference",
      roles: [
        {
          title: "Administrative Assistant",
          period: "Apr 2018 to May 2019",
          body: "I prepared reports and correspondence, and managed the website.",
        },
      ],
    },
  ] as Employer[],
  areasHeading: "Systems I've worked on",
  areas: [
    {
      title: "ERP business systems",
      body: "Custom Odoo modules for purchase requests, approvals, budgets, fuel dispatch and retail analytics, with Dynamics 365 integration.",
    },
    {
      title: "Retail and loyalty",
      body: "RFID hardware and software integration, customer accounts and loyalty platforms.",
    },
    {
      title: "Fuel operations",
      body: "Dispatch, delivery, invoicing, reconciliation and inventory.",
    },
    {
      title: "AI and agents",
      body: "LLM integrations, customer-facing AI assistants, agents and AI-assisted development.",
    },
    {
      title: "Data and automation",
      body: "Azure Data Factory pipelines, Python scripts, Power Apps, Power Automate and Power BI.",
    },
    {
      title: "Infrastructure",
      body: "Deployments, CI/CD, databases and production support.",
    },
  ],
} as const;

export const stack = {
  heading: "Stack",
  groups: [
    {
      name: "Languages",
      items: [
        "Java",
        "Python",
        "Rust",
        "JavaScript",
        "TypeScript",
        "Dart",
        "SQL",
        "HTML",
        "CSS",
      ],
    },
    {
      name: "Backend",
      items: [
        "Spring Boot",
        "Node.js",
        "Django",
        "Flask",
        "RESTful APIs",
        "PostgreSQL",
        "Redis",
        "RabbitMQ",
        "Nginx",
      ],
    },
    {
      name: "Frontend",
      items: [
        "Angular",
        "React",
        "Next.js",
        "Svelte",
        "OWL (Odoo)",
        "Astro.js",
        "Flutter",
        "Tailwind CSS",
        "Playwright",
      ],
    },
    {
      name: "Infrastructure",
      items: [
        "Docker",
        "Linux",
        "Git",
        "CI/CD pipelines",
        "GitHub Actions",
        "Azure DevOps",
        "Dokploy",
        "Traefik",
        "Cloudflare",
      ],
    },
    {
      name: "AI",
      items: [
        "Claude Code",
        "Codex",
        "AI agents",
        "Agent skills",
        "MCP development",
        "Tool calling",
        "RAG",
        "Vector search",
        "Computer vision",
      ],
    },
    {
      name: "Platforms",
      items: [
        "Azure",
        "AWS",
        "Google Cloud",
        "Power Platform",
        "Odoo",
        "WordPress",
        "Meta",
        "Firebase",
        "Google Play",
        "GitHub",
      ],
    },
  ],
} as const;

export const contact = {
  heading: "Have a business system to design, build, or fix?",
  body: "I'm open to conversations on custom software, internal platforms, SaaS products, AI-enabled workflows, DevOps support, and product engineering.",
  links: [
    // Links with a null href stay hidden until a URL is added.
    { label: "LinkedIn", href: "https://www.linkedin.com/in/paulvbernard/" },
    { label: "GitHub", href: "https://github.com/pbernardtt" },
    { label: "Instagram", href: "https://www.instagram.com/_pxullll/" },
    // Built from resume/paul-bernard-resume.docx. Export it to PDF after edits.
    { label: "Download resume", href: "/paul-bernard-resume.pdf" },
  ] as { label: string; href: string | null }[],
} as const;

/** Where visits are counted. The ID is public and belongs to this site in Umami. */
export const visits = {
  script: "https://analytics.vulkantechtt.com/script.js",
  website: "07671b76-8841-4eb8-8e6f-64602f31542f",
} as const;
