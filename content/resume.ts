// Single source of truth for the /work page and the resume PDF.
// Edit here, then run `pnpm resume` to regenerate public/Tom_Renard_Resume.pdf.

export interface Bullet {
  /** Short bold lead-in, kept to two or three words. */
  label?: string;
  text: string;
  /** Set false to keep it on /work but off the one page resume. Defaults to true. */
  onResume?: boolean;
}

export interface Role {
  company: string;
  title: string;
  location: string;
  /** Human readable, e.g. "Jun 2026". */
  start: string;
  /** "now" renders as Present on the resume. */
  end: string;
  blurb?: string;
  tech?: string[];
  bullets?: Bullet[];
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export const profile = {
  name: "Tom Renard",
  title: "Senior Fullstack Product Engineer",
  email: "renard.tom35@gmail.com",
  site: "tomrenard.site",
  github: "github.com/tomrenard",
  linkedin: "linkedin.com/in/tom-renard-2021",
  location: "Berlin, Germany",
};

export const summary =
  "Senior fullstack product engineer with 6+ years building customer facing web products in TypeScript. I own features end to end, from the requirement with product and design to React, the Go and Ruby services behind it, and the read on the result. On my own time I built and run Deparly, an LLM product for travel agencies, checked by scored tests.";

export const skills: SkillGroup[] = [
  {
    name: "Backend",
    items: ["TypeScript", "Node.js", "Go", "Ruby", "SQL", "Postgres", "Drizzle", "GraphQL", "Stripe"],
  },
  {
    name: "Frontend",
    items: [
      "React 19",
      "Next.js (App Router, RSC)",
      "Astro",
      "Tailwind CSS",
      "WCAG 2.2",
    ],
  },
  {
    name: "AI and platform",
    items: [
      "LLM evals",
      "Vercel AI SDK",
      "MCP",
      "Claude Code",
      "Terraform",
      "CloudFront",
      "Docker",
      "GitHub Actions",
      "Datadog",
    ],
  },
];

export const roles: Role[] = [
  {
    company: "Aroundhome",
    title: "Senior Software Engineer",
    location: "Berlin, DE",
    start: "Jun 2026",
    end: "now",
    blurb:
      "Two-sided marketplace for home improvement: homeowners describe a project, Aroundhome matches them with vetted local trade companies, and the partner pays for the introduction. Thousands of requests a week.",
    tech: ["React", "TypeScript", "Astro", "Go", "Ruby", "Terraform"],
    bullets: [
      {
        label: "Product bets",
        text: "own product bets end to end: A/B experiments, a kitchen launch across React, Go and Ruby services, and an investigation into lower conversion that found and fixed the main cause.",
      },
      {
        label: "Cross-domain login",
        text: "OAuth with PKCE and single sign-out across the company's brand sites. Wrote the design, acted on a security review, launched with every check green.",
      },
      {
        label: "Performance",
        text: "cut p90 wait at a key funnel step by 17% in a 50/50 test, fully rolled out within three weeks.",
      },
      {
        label: "Beyond my team",
        text: "rebuilt shared components on Tailwind v4 and Base UI, and built the MCP server behind one of the company's Claude Code plugins.",
      },
    ],
  },
  {
    company: "Doodle",
    title: "Senior Frontend Engineer",
    location: "Berlin, DE",
    start: "Apr 2023",
    end: "May 2026",
    blurb: "Scheduling platform used by millions of people a month.",
    tech: ["Next.js", "TypeScript", "GraphQL", "Nx"],
    bullets: [
      {
        label: "Feature adoption",
        text: "launched the Sign-up Sheets product, which drove a 25% increase in active product usage.",
      },
      {
        label: "Growth experiments",
        text: "ran A/B tests from hypothesis to result on sign-up, upgrade and the participation flow, which lifted completed polls by 5%.",
      },
      {
        label: "Next.js migration",
        text: "led the move of three production applications to the App Router.",
      },
      {
        label: "Hiring and testing",
        text: "ran technical interviews, and cut CI time by 40% by moving tests to Vitest and Playwright.",
      },
      {
        label: "Accessibility",
        text: "took the UI to WCAG 2.1 AA ahead of the European Accessibility Act deadline.",
        onResume: false,
      },
    ],
  },
  {
    company: "Aklamio",
    title: "Frontend Engineer",
    location: "Berlin, DE",
    start: "Sep 2021",
    end: "Mar 2023",
    blurb: "Referral platform for enterprise clients, 100k+ monthly users.",
    tech: ["React", "TypeScript", "Redux"],
    bullets: [
      {
        label: "Enterprise scale",
        text: "built and maintained the React and TypeScript applications behind the platform.",
      },
      {
        label: "Internal tooling",
        text: "extended the core internal JavaScript libraries the other squads built on, with high test coverage and cross-browser support.",
        onResume: false,
      },
    ],
  },
  {
    company: "Freelance",
    title: "Full Stack Engineer",
    location: "Berlin, DE",
    start: "Sep 2020",
    end: "Sep 2021",
    blurb: "Client work for e-commerce sites and small agencies.",
    tech: ["Next.js", "Gatsby", "Sanity"],
    bullets: [
      {
        text: "Delivered production Next.js applications with optimised SEO and caching for e-commerce clients.",
        onResume: false,
      },
      {
        text: "Implemented CMS integrations and performant UI architectures, resulting in 90+ PageSpeed scores.",
        onResume: false,
      },
    ],
  },
  {
    company: "N26",
    title: "Web Content Specialist",
    location: "Berlin, DE",
    start: "Jan 2019",
    end: "Jun 2020",
    blurb:
      "Web content and user flows for the digital banking product. The conversion funnels, before I was the one building them.",
  },
];

/**
 * Resume only. The /projects page carries the longer prose version;
 * keep the facts here in step with it.
 */
export const projects = [
  {
    name: "Deparly",
    tech: "Next.js, Node.js, Postgres, Drizzle, Vercel AI SDK, Stripe",
    text: "Quote tool for travel agencies (deparly.com), built and run alone since Sep 2026: data model, auth, billing, and an AI assistant that drafts quotes from client emails, with scored tests.",
  },
  {
    name: "The factory",
    tech: "Docker, GitHub App, Claude Code",
    text: "A small server that runs coding agents on my side projects, tests their work in closed containers and merges only when I approve. New since December 2026.",
  },
];

export const languages = "French (native), English (full professional)";

export const education = [
  { what: "Full Stack Web Development", where: "Le Wagon, Berlin", year: "2020" },
  { what: "Master in Management, Programme Grande École", where: "EM Normandie", year: "2018" },
];
