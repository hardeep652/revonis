import type { ElementType } from "react";
import {
  Blocks,
  CloudCog,
  Code2,
  DatabaseZap,
  Globe2,
  Layers3,
  LifeBuoy,
  MessagesSquare,
  PenTool,
  Rocket,
  SearchCheck,
  ServerCog,
  ShieldCheck,
  ShoppingBag,
  TestTube2,
  Workflow,
} from "lucide-react";
import {
  SiCss,
  SiDjango,
  SiDocker,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiKubernetes,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { FaAws, FaJava } from "react-icons/fa";
import { AMBICA_LOGO } from "./ambica-logo";
import { NIRMAAN_LOGO } from "./nirmaan-logo";

export const CONTACT = {
  email: "hello@revonis.com",
  phones: ["+91 95581 76527", "+91 72659 24325"],
  addressLines: [
    "Block R/FF/4, Abhishek Apartments,",
    "Opp. Ganesh Vidhyalaya, New Wadaj Road,",
    "Ahmedabad – 380013, Gujarat, India",
  ],
  instagram: "https://instagram.com/revonis.in",
  linkedin: "https://linkedin.com/company/revonis",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/contact" },
];

export type Service = {
  icon: ElementType;
  title: string;
  description: string;
  tech: string[];
};

export const SERVICES: Service[] = [
  {
    icon: Globe2,
    title: "Web Development",
    description:
      "Fast, credible websites that explain what you do in seconds and turn visitors into enquiries — designed around your business, not a template.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    icon: Layers3,
    title: "Custom Software Development",
    description:
      "Full-stack web applications and internal tools shaped around your real workflow, so your team stops adapting to software that almost fits.",
    tech: ["React", "Node.js", "Java", "PostgreSQL"],
  },
  {
    icon: ServerCog,
    title: "Backend & API Engineering",
    description:
      "Secure APIs, authentication, and data layers built to stay reliable as usage grows — with clean structure your next developer can maintain.",
    tech: ["Spring Boot", "Node.js", "Django", "REST APIs"],
  },
  {
    icon: Blocks,
    title: "SaaS Development",
    description:
      "From first version to a product customers can rely on: dashboards, roles, billing-ready architecture, and room to grow feature by feature.",
    tech: ["Next.js", "PostgreSQL", "Redis", "Docker"],
  },
  {
    icon: ShoppingBag,
    title: "E-commerce Solutions",
    description:
      "Storefronts and booking flows with clear product presentation, smooth enquiry or checkout journeys, and an admin side your team can actually run.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Payments"],
  },
  {
    icon: Workflow,
    title: "Automation & Integrations",
    description:
      "We remove the repetitive manual steps — lead capture, notifications, follow-ups, and data sync between the tools you already use.",
    tech: ["Python", "APIs", "WhatsApp", "Email"],
  },
];

export type Project = {
  name: string;
  category: string;
  overview: string;
  logo: string;
  url: string;
};

export const PROJECTS: Project[] = [
  {
    name: "Nirmaan Academy",
    category: "Education · Digital Platform",
    overview:
      "A digital platform for an Ahmedabad engineering coaching institute — courses, results, study resources and admission enquiries in one place.",
    logo: NIRMAAN_LOGO,
    url: "https://www.nirmaanacademy.in/",
  },
  {
    name: "Ambica Travels",
    category: "Travel · Business Platform",
    overview:
      "A travel platform for an Ahmedabad company — holiday packages, rentals and enquiries, managed from one admin dashboard.",
    logo: AMBICA_LOGO,
    url: "https://www.ambicatravels.com/",
  },
];

export const PROCESS_STEPS = [
  {
    icon: SearchCheck,
    title: "Discovery",
    desc: "We talk through your goals, users, and what success looks like — before any design or code.",
  },
  {
    icon: DatabaseZap,
    title: "Research & Planning",
    desc: "Scope, architecture, and a clear timeline in writing, so there are no surprises later.",
  },
  {
    icon: PenTool,
    title: "UI/UX Design",
    desc: "You review real interfaces and give feedback before development begins.",
  },
  {
    icon: Code2,
    title: "Development",
    desc: "Clean, maintainable code with regular updates — you always know what is done and what is next.",
  },
  {
    icon: TestTube2,
    title: "Testing & QA",
    desc: "Checked across devices and real scenarios, so it works reliably for your customers.",
  },
  {
    icon: Rocket,
    title: "Deployment & Support",
    desc: "We launch, monitor, and stay available after go-live for fixes and improvements.",
  },
];

export const WHY_REVONIS = [
  {
    icon: MessagesSquare,
    title: "Transparent Communication",
    desc: "Regular updates and honest timelines. You always know the current status of your project.",
  },
  {
    icon: Layers3,
    title: "Scalable Architecture",
    desc: "Systems designed to handle growth — more users, more data, more features — without a rebuild.",
  },
  {
    icon: Code2,
    title: "Clean & Maintainable Code",
    desc: "Structured, readable code that another developer can pick up. No shortcuts that cost you later.",
  },
  {
    icon: ShieldCheck,
    title: "Client Ownership",
    desc: "The code and the system belong to your business completely. No lock-in, no licensing traps.",
  },
  {
    icon: Rocket,
    title: "Reliable Delivery",
    desc: "A clear scope and price upfront, then steady delivery against the plan we agreed together.",
  },
  {
    icon: LifeBuoy,
    title: "Long-Term Technical Support",
    desc: "We are still here months after launch — for fixes, questions, and the next phase of your product.",
  },
];

export type TechItem = { name: string; icon: ElementType; color: string };
export type TechCategory = { label: string; items: TechItem[] };

export const TECH_CATEGORIES: TechCategory[] = [
  {
    label: "Frontend",
    items: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#E5E7EB" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
      { name: "HTML", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", icon: SiCss, color: "#5B9BD5" },
    ],
  },
  {
    label: "Backend",
    items: [
      { name: "Java", icon: FaJava, color: "#F89820" },
      { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F" },
      { name: "Node.js", icon: SiNodedotjs, color: "#5FAE4E" },
      { name: "Python", icon: SiPython, color: "#FFD43B" },
      { name: "Django", icon: SiDjango, color: "#44B78B" },
    ],
  },
  {
    label: "Database",
    items: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#6E9BD8" },
      { name: "MySQL", icon: SiMysql, color: "#5B9BD5" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Redis", icon: SiRedis, color: "#E8564A" },
    ],
  },
  {
    label: "Cloud & DevOps",
    items: [
      { name: "AWS", icon: FaAws, color: "#FF9900" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Kubernetes", icon: SiKubernetes, color: "#5B8DEF" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#E5E7EB" },
    ],
  },
  {
    label: "AI & Automation",
    items: [
      { name: "Python", icon: SiPython, color: "#FFD43B" },
      { name: "AI / ML", icon: CloudCog, color: "#A5B4FC" },
      { name: "APIs", icon: Blocks, color: "#7DD3FC" },
      { name: "Automation", icon: Workflow, color: "#6EE7B7" },
    ],
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Revonis transformed our vision into a modern, fast, and professional website. The entire process was smooth, communication was excellent, and every detail was handled with care. The final result exceeded our expectations and has significantly improved our online presence.",
    name: "Nirmaan Academy",
    role: "Educational Institute",
    logo: NIRMAAN_LOGO,
    url: "https://www.nirmaanacademy.in/",
  },
  {
    quote:
      "Excellent work by Revonis! They developed a modern and professional website for Ambica Travels exactly as we envisioned. The team was responsive, creative, and understood our requirements perfectly. Highly recommended!",
    name: "Ambica Travels",
    role: "Travel Agency",
    logo: AMBICA_LOGO,
    url: "https://www.ambicatravels.com/",
  },
];

export const FAQS = [
  {
    q: "How long does a project take?",
    a: "Most projects take between six and twelve weeks, depending on scope. You get a clear timeline in the proposal before any work starts, and regular updates while we build.",
  },
  {
    q: "What technologies do you work with?",
    a: "Our core stack is React and Next.js with TypeScript on the frontend, Java with Spring Boot, Node.js, and Python on the backend, and PostgreSQL, MySQL, MongoDB, or Redis for data — deployed with Docker on cloud infrastructure.",
  },
  {
    q: "Who owns the source code?",
    a: "You do — completely. The code and the system belong to your business, with no ongoing licensing or restrictions.",
  },
  {
    q: "Can you work with existing software?",
    a: "Yes. We often improve, extend, or replace parts of older systems while keeping your current operations running smoothly.",
  },
  {
    q: "Do you provide maintenance?",
    a: "Yes. Every project includes a support period after launch, and we can set up a longer-term maintenance arrangement if you need ongoing changes and monitoring.",
  },
  {
    q: "How can I start a project?",
    a: "Send us a short inquiry through the contact form or email hello@revonis.com. We will set up a discovery call, understand your goals, and share a clear proposal with scope, timeline, and price.",
  },
];
