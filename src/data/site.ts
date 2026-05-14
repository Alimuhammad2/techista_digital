import {
  Code2, Smartphone, Palette, Search, Megaphone, Sparkles, PenTool,
  type LucideIcon,
} from "lucide-react";

export const brand = {
  name: "Techista Digital",
  tagline: "Transforming Ideas into Digital Success",
  email: "hello@techistadigital.com",
  phone: "+1 (415) 555-0142",
  address: "548 Market Street, Suite 240, San Francisco, CA",
};

export type Service = {
  slug: string;
  title: string;
  blurb: string;
  description: string;
  icon: LucideIcon;
  features: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    blurb: "Performant, scalable web platforms.",
    description:
      "Custom web applications engineered with modern frameworks for speed, accessibility, and conversions.",
    icon: Code2,
    features: ["Headless CMS", "Edge-rendered SSR", "Lighthouse 95+", "Type-safe APIs"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    blurb: "Native-quality iOS & Android apps.",
    description:
      "Cross-platform mobile experiences with native performance, polished motion, and offline-first architecture.",
    icon: Smartphone,
    features: ["React Native", "Push & deep links", "App Store launch", "Crash-free release"],
  },
  {
    slug: "ui-ux-design",
    title: "UI / UX Design",
    blurb: "Interfaces people remember.",
    description:
      "Research-driven product design that turns ambiguity into elegant, validated user journeys.",
    icon: Palette,
    features: ["Design systems", "User research", "Prototyping", "Accessibility audits"],
  },
  {
    slug: "seo",
    title: "Search Engine Optimization",
    blurb: "Rank, convert, repeat.",
    description:
      "Technical and content SEO programs that compound — built on real data and editorial craft.",
    icon: Search,
    features: ["Technical audits", "Content strategy", "Link velocity", "Schema & Core Web Vitals"],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    blurb: "Channels that actually move metrics.",
    description:
      "Paid + organic social programs with creative testing pipelines and weekly performance reviews.",
    icon: Megaphone,
    features: ["Paid social", "Creator partnerships", "Editorial calendar", "Analytics dashboards"],
  },
  {
    slug: "branding",
    title: "Branding",
    blurb: "Identity systems with longevity.",
    description:
      "Naming, positioning, visual identity and verbal tone — crafted to scale across every touchpoint.",
    icon: Sparkles,
    features: ["Brand strategy", "Logo systems", "Typography", "Brand guidelines"],
  },
  {
    slug: "content-creation",
    title: "Content Creation",
    blurb: "Story-led content at production scale.",
    description:
      "Editorial, video, and motion content built for the algorithms — and the audiences behind them.",
    icon: PenTool,
    features: ["Editorial writing", "Short-form video", "Motion design", "Photography"],
  },
];

export const stats = [
  { value: 180, suffix: "+", label: "Projects shipped" },
  { value: 64, suffix: "", label: "Active partners" },
  { value: 12, suffix: "", label: "Industry awards" },
  { value: 98, suffix: "%", label: "Client retention" },
];

export const testimonials = [
  {
    quote:
      "Techista rebuilt our digital presence from the ground up. Conversion is up 240% and the team feels like an extension of our own.",
    name: "Amelia Hart",
    role: "VP Marketing, Northwind Labs",
  },
  {
    quote:
      "The craftsmanship is unreal. Every interaction is considered. Our investors literally pulled out their phones to scroll through the site.",
    name: "Daniel Okafor",
    role: "Founder, Stratus AI",
  },
  {
    quote:
      "From brand to product to launch, it was the smoothest cross-functional engagement we've ever had.",
    name: "Priya Raman",
    role: "Chief Product Officer, Lumen Health",
  },
  {
    quote:
      "They understood our category in a week and out-shipped our internal team within a month. Rare combination.",
    name: "Marcus Lee",
    role: "CEO, Foundry Commerce",
  },
];

export const faqs = [
  {
    q: "What kinds of companies do you work with?",
    a: "We partner with funded startups and established brands across SaaS, fintech, health, commerce, and culture — typically Seed through Series C, plus enterprise innovation teams.",
  },
  {
    q: "How long does a typical engagement take?",
    a: "A focused brand or product sprint runs 4–6 weeks. Full website builds take 8–12 weeks. Ongoing growth and platform retainers run quarter to quarter.",
  },
  {
    q: "Do you work with in-house teams?",
    a: "Yes — most of our engagements are embedded. We pair with your design, product, and engineering leads and ship in your tooling and rituals.",
  },
  {
    q: "What is the investment range?",
    a: "Project work generally starts at $35K. Quarterly retainers range from $25K to $120K depending on scope, velocity, and the disciplines involved.",
  },
  {
    q: "Where is your team based?",
    a: "We are a distributed studio with hubs in San Francisco, London, and Singapore — covering every major time zone for our global clients.",
  },
  {
    q: "Do you offer ongoing support after launch?",
    a: "Always. Launch is the start. Most partners continue with us on growth, iteration, and platform retainers post-launch.",
  },
];

export const caseStudies = [
  {
    client: "Northwind Labs",
    sector: "B2B SaaS",
    title: "Rebuilding the developer brand for the AI era",
    metric: "+240% qualified pipeline",
    image:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1200&q=80&auto=format&fit=crop",
  },
  {
    client: "Stratus AI",
    sector: "Artificial Intelligence",
    title: "From stealth to Series A in a single quarter",
    metric: "$28M raised post-launch",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=80&auto=format&fit=crop",
  },
  {
    client: "Lumen Health",
    sector: "Digital Health",
    title: "A care platform people actually want to open",
    metric: "4.9★ App Store rating",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&q=80&auto=format&fit=crop",
  },
  {
    client: "Foundry Commerce",
    sector: "Retail & Commerce",
    title: "A storefront engineered for global scale",
    metric: "3.1s → 0.6s page load",
    image:
      "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=1200&q=80&auto=format&fit=crop",
  },
];

export const clientLogos = [
  "Northwind", "Stratus", "Lumen", "Foundry", "Helix", "Orbital",
  "Forma", "Kindred", "Vellum", "Atlas", "Meridian", "Cobalt",
];

export const team = [
  { name: "Elena Vossberg", role: "Founder & Creative Director", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80&auto=format&fit=crop" },
  { name: "Idris Bakare", role: "Head of Engineering", img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&q=80&auto=format&fit=crop" },
  { name: "Sora Tanaka", role: "Design Principal", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80&auto=format&fit=crop" },
  { name: "Marco Albrecht", role: "Strategy Director", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80&auto=format&fit=crop" },
];

export const timeline = [
  { year: "2018", title: "Studio founded", body: "Three founders, one obsession: craft at startup speed." },
  { year: "2020", title: "First Series A client", body: "Helped Northwind Labs go from prototype to category leader." },
  { year: "2022", title: "Global expansion", body: "Opened London and Singapore hubs to support 24-hour delivery." },
  { year: "2024", title: "Awwwards Site of the Year", body: "Recognized for craft across motion, type, and engineering." },
  { year: "2026", title: "Techista today", body: "A 40-person studio working with category-defining brands worldwide." },
];

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/company", label: "Company" },
  { to: "/services", label: "Services" },
  { to: "/clients", label: "Clients" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;
