/**
 * Single source of truth for all page content.
 * Edit copy, links, projects and stack here instead of changing components.
 */

export const site = {
  name: "Paul Bernard",
  title: "Paul Bernard | Full-stack and DevOps engineer",
  description:
    "Paul Bernard is a full-stack and DevOps engineer in Trinidad & Tobago, and the founder of Vulkan Technologies, the company behind Konvelo and IslandKit.",
  location: "Trinidad & Tobago",
  email: "info@pbernard.dev",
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
  headline: "I build production-ready software systems for real business workflows.",
  copy: "Full-stack and DevOps engineer in Trinidad & Tobago. Founder of Vulkan Technologies, the company behind Konvelo and IslandKit.",
  primaryCta: { label: "See my work", href: "#work" },
  secondaryCta: { label: "Email me", href: `mailto:${site.email}` },
} as const;

export const about = {
  heading: "About",
  body: [
    "I'm Paul Bernard, a software engineer and product builder based in Trinidad & Tobago. I build software that supports real operations: enterprise and ERP systems, retail and fuel technology, loyalty platforms and AI-powered communication tools.",
    "I enjoy working where software meets the business. That means internal tools, customer-facing platforms, integrations and automation, along with the infrastructure that keeps them running.",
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
    description: "My software company. I design, build and run its products.",
    projects: [
      {
        title: "Konvelo",
        logo: "konvelo",
        status: "Live",
        url: "https://konvelo.io",
        description:
          "A shared WhatsApp inbox for businesses. AI answers routine questions, and staff can take over any conversation.",
        flow: ["WhatsApp", "Webhook", "RabbitMQ", "AI reply", "Staff handover"],
        stack: ["Spring Boot", "Angular", "PostgreSQL", "RabbitMQ", "Docker"],
      },
      {
        title: "IslandKit",
        logo: "islandkit",
        status: "Launching soon",
        // Add url: "https://islandkit.blog" when the site opens.
        description:
          "Practical guides for Caribbean life, each marked with the places it covers. A person approves every guide before it is published.",
        flow: ["Research", "Draft", "Review", "Approve", "Publish"],
        stack: ["Spring Boot", "Angular SSR", "PostgreSQL", "Redis", "Docker"],
      },
    ] as Project[],
  },
  partners: {
    title: "Partner projects",
    projects: [
      {
        title: "ConcordeApp",
        logo: "concorde",
        logoFill: true,
        description:
          "App platform. I plan the architecture and connect Firebase and Google Play data to its dashboards.",
        stack: ["Spring Boot", "Angular", "Firebase"],
      },
      {
        title: "AppDoctor",
        logo: "appdoctor",
        logoFill: true,
        description:
          "App health and crash reporting. I support the product architecture and data integrations.",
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
      body: "Spring Boot APIs, authentication, multi-tenancy, background jobs and integrations.",
    },
    {
      title: "Frontend applications",
      body: "Angular dashboards, onboarding flows, admin portals and responsive interfaces.",
    },
    {
      title: "DevOps and infrastructure",
      body: "Docker, CI/CD, cloud and VPS deployments, PostgreSQL, monitoring and troubleshooting.",
    },
    {
      title: "AI and automation",
      body: "LLM integrations, customer communication tools, agents and workflow automation.",
    },
    {
      title: "Business systems",
      body: "ERP workflows, approvals, inventory, reporting and RFID-enabled operations.",
    },
    {
      title: "Product thinking",
      body: "MVP planning, technical architecture and SaaS design, from idea to deployment.",
    },
  ],
} as const;

export interface Job {
  title: string;
  company: string;
  /** For example "2022 to present". Hidden until it is set. */
  period?: string;
  body: string;
}

export const experience = {
  heading: "Experience",
  jobs: [
    {
      title: "Founder and engineer",
      company: "Vulkan Technologies",
      body: "I set the product direction, design the architecture, and build and run Konvelo and IslandKit.",
    },
    {
      title: "DevOps Engineer",
      company: "Unipet",
      period: "Dec 2023 to present",
      body: "I design, build and roll out the company's software and hardware solutions, including its private Odoo modules, integrations and infrastructure.",
    },
    {
      title: "Junior Business Delivery Engineer",
      company: "Unipet",
      period: "Dec 2021 to 2023",
      body: "I built and maintained business applications, and Power BI dashboards for company data.",
    },
    {
      title: "Freelance project support",
      company: "Unipet",
      period: "Dec 2019 to Aug 2020",
      body: "I built the company's human resource and payroll solution.",
    },
  ] as Job[],
  areasHeading: "Systems I've worked on",
  areas: [
    {
      title: "ERP business systems",
      body: "Custom Odoo modules for purchase requests, approvals, budgets, fuel dispatch and retail analytics, with Dynamics 365 integration.",
    },
    {
      title: "Retail and loyalty",
      body: "RFID-enabled systems, customer accounts and loyalty platforms.",
    },
    {
      title: "Fuel operations",
      body: "Dispatch, delivery, invoicing, reconciliation and inventory.",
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
      name: "Backend",
      items: ["Java", "Spring Boot", "Python", "PostgreSQL", "Redis", "RabbitMQ"],
    },
    { name: "Frontend", items: ["TypeScript", "Angular", "HTML", "CSS"] },
    {
      name: "Infrastructure",
      items: ["Docker", "Linux", "Nginx", "Cloudflare", "Azure", "Azure DevOps"],
    },
    {
      name: "Platforms",
      items: ["WhatsApp Business", "Firebase", "Google Play", "Odoo", "Power BI", "LLM APIs"],
    },
  ],
} as const;

export const contact = {
  heading: "Have a business system to design, build, or fix?",
  body: "I'm open to conversations on custom software, internal platforms, SaaS products, AI-enabled workflows, DevOps support, and product engineering.",
  links: [
    // Links with a null href stay hidden until a URL is added.
    { label: "LinkedIn", href: null },
    { label: "GitHub", href: "https://github.com/pbernard-vkttt" },
    { label: "Instagram", href: null },
    // Built from resume/paul-bernard-resume.docx. Export it to PDF after edits.
    { label: "Download resume", href: "/paul-bernard-resume.pdf" },
  ] as { label: string; href: string | null }[],
} as const;
