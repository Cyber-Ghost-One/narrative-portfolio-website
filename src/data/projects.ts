export interface Metric {
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  heroImage: string;
  accentColor: string;
  bgColor: string;
  textColor: string;
  pullQuote: string;
  description: string;
  challenge: string;
  solution: string;
  galleryImages: string[];
  metrics: Metric[];
  tags: string[];
}

export const projects: Project[] = [
  {
    id: "finpulse",
    title: "FinPulse",
    subtitle: "Reimagining personal finance for the next generation",
    category: "UX / Product Design",
    year: "2024",
    heroImage: "https://images.pexels.com/photos/6406691/pexels-photo-6406691.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    accentColor: "#6366f1",
    bgColor: "#0f0a1e",
    textColor: "#e0e7ff",
    pullQuote: "\"We didn't just redesign an app — we rewired how people feel about their money.\"",
    description:
      "FinPulse is a fintech product designed to demystify personal finance through intelligent data visualization and empathetic UX flows. The challenge was to make complex financial concepts feel approachable without sacrificing power-user depth.",
    challenge:
      "Users were abandoning the onboarding flow at a 73% rate. The existing design buried key features under five layers of navigation, and the visual language communicated anxiety rather than empowerment.",
    solution:
      "We redesigned the entire product from the ground up using a progressive disclosure model. The new onboarding takes under 90 seconds, and the dashboard surfaces the three most actionable insights each morning.",
    galleryImages: [
      "https://images.pexels.com/photos/6406691/pexels-photo-6406691.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/577210/pexels-photo-577210.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/7947659/pexels-photo-7947659.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/30479289/pexels-photo-30479289.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    metrics: [
      { label: "Onboarding Completion", value: 94, suffix: "%" },
      { label: "DAU Increase", value: 312, suffix: "%" },
      { label: "App Store Rating", value: 4.9, suffix: "★", prefix: "" },
      { label: "Users Onboarded", value: 850, suffix: "K+" },
    ],
    tags: ["Product Design", "UX Research", "Prototyping", "Fintech"],
  },
  {
    id: "novabrand",
    title: "Nova Brand System",
    subtitle: "A living design system for a Fortune 500 rebrand",
    category: "Brand Identity / Design Systems",
    year: "2023",
    heroImage: "https://images.pexels.com/photos/7661185/pexels-photo-7661185.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    accentColor: "#f59e0b",
    bgColor: "#1a1200",
    textColor: "#fef3c7",
    pullQuote: "\"A brand isn't a logo. It's a living, breathing system that evolves with every interaction.\"",
    description:
      "Nova is a comprehensive brand identity and design system built for a global enterprise pivoting from B2B to B2C. The project spanned 14 months and produced over 600 design tokens and 120 documented components.",
    challenge:
      "The client had 23 different product lines using inconsistent visual languages. Their existing brand was perceived as 'corporate and dated' in consumer research. They needed to unify everything while maintaining B2B credibility.",
    solution:
      "We developed a dual-mode brand system — professional for enterprise contexts, expressive for consumer touchpoints. A Figma-based living documentation site synced to production code gave teams a single source of truth.",
    galleryImages: [
      "https://images.pexels.com/photos/7661185/pexels-photo-7661185.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/7661590/pexels-photo-7661590.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/7661492/pexels-photo-7661492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/12802261/pexels-photo-12802261.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    metrics: [
      { label: "Brand Consistency Score", value: 97, suffix: "%" },
      { label: "Dev Handoff Time Saved", value: 60, suffix: "%" },
      { label: "Components Built", value: 120, suffix: "+" },
      { label: "Teams Adopted", value: 38, suffix: "" },
    ],
    tags: ["Brand Identity", "Design Systems", "Figma", "Enterprise"],
  },
  {
    id: "orbitcms",
    title: "Orbit CMS",
    subtitle: "Developer-first content infrastructure at scale",
    category: "Full-Stack / Developer Tools",
    year: "2024",
    heroImage: "https://images.pexels.com/photos/34212916/pexels-photo-34212916.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    accentColor: "#10b981",
    bgColor: "#001a0e",
    textColor: "#d1fae5",
    pullQuote: "\"The best infrastructure is the kind that disappears — letting creators focus entirely on their craft.\"",
    description:
      "Orbit is a headless CMS platform built for teams that ship fast. It combines the flexibility of a graph-based content model with the simplicity of a drag-and-drop visual editor, bridging the developer-editorial divide.",
    challenge:
      "Editorial teams at high-growth startups were blocked on engineering for every content update. Existing headless CMS solutions either required too much technical knowledge or were too rigid for complex content relationships.",
    solution:
      "Built a bi-directional schema system where developers define content models in TypeScript, which auto-generates a visual editing interface for non-technical users. Real-time previews and rollback eliminated publishing anxiety.",
    galleryImages: [
      "https://images.pexels.com/photos/34212916/pexels-photo-34212916.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/31862218/pexels-photo-31862218.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/7857560/pexels-photo-7857560.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/7947670/pexels-photo-7947670.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    metrics: [
      { label: "Content Deploy Time", value: 95, suffix: "% faster" },
      { label: "Editorial Autonomy", value: 80, suffix: "% more" },
      { label: "API Response Time", value: 12, suffix: "ms avg" },
      { label: "GitHub Stars", value: 6200, suffix: "+" },
    ],
    tags: ["React", "TypeScript", "Node.js", "GraphQL", "PostgreSQL"],
  },
];

export const sectionColors = {
  hero: "#080808",
  about: "#0d0d1a",
  work: "#080808",
  finpulse: "#0f0a1e",
  novabrand: "#1a1200",
  orbitcms: "#001a0e",
  contact: "#0a0a0a",
};
