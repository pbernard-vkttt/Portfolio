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
  email: "paulbernard73@hotmail.com",
} as const;

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  headline: "I build business software and keep it running.",
  copy: "Full-stack and DevOps engineer in Trinidad & Tobago. Founder of Vulkan Technologies, the company behind Konvelo and IslandKit.",
  primaryCta: { label: "See my work", href: "#work" },
  secondaryCta: { label: "Email me", href: `mailto:${site.email}` },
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

export const experience = {
  heading: "Experience",
  lead: "Alongside my own products, I work on the systems companies depend on every day.",
  items: [
    {
      title: "ERP and approvals",
      body: "Internal portals, approval flows and reporting.",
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
      items: ["Java", "Spring Boot", "PostgreSQL", "Redis", "RabbitMQ"],
    },
    { name: "Frontend", items: ["TypeScript", "Angular", "HTML", "CSS"] },
    {
      name: "Infrastructure",
      items: ["Docker", "Linux", "Nginx", "Cloudflare", "Azure", "Azure DevOps"],
    },
    {
      name: "Platforms",
      items: ["WhatsApp Business", "Firebase", "Google Play", "Odoo", "LLM APIs"],
    },
  ],
} as const;

export const contact = {
  heading: "Have a system to build or fix?",
  body: "Tell me what it needs to do and where it stands today.",
  links: [
    // Links with a null href stay hidden until a URL is added.
    { label: "LinkedIn", href: null },
    { label: "GitHub", href: null },
    { label: "Resume", href: null },
  ] as { label: string; href: string | null }[],
} as const;
