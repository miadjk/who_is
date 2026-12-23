export interface Project {
  id: string;
  number: string;
  name: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  accent: string;
  /** Omit when unknown — no year badge is shown. */
  year?: string;
  image: string;
  /** Public demo link. Omit for private projects — no link is rendered. */
  url?: string;
  /** Ready-made template that can be customized for a client. */
  customizable?: boolean;
}

export interface ExperienceItem {
  year: string;
  role: string;
  description: string;
  tools: string[];
}

export const contact = {
  email: "atibagos.camille10@gmail.com",
  emailHref: "mailto:atibagos.camille10@gmail.com",
  facebook: "https://www.facebook.com/caracho.violet0000",
  facebookLabel: "Facebook",
  indeed: "https://profile.indeed.com/?hl=en_PH&co=PH&from=gnav-homepage",
  indeedLabel: "Indeed",
  github: "https://github.com/miadjk",
  githubLabel: "GitHub",
} as const;

export const projects: Project[] = [
  {
    id: "sram",
    number: "01",
    name: "SRAM",
    title: "School Report Assignment, Submission & Monitoring",
    category: "School Reports PWA",
    description:
      "School heads assign and review. Teachers upload files, submit, and revise when unlocked — on Android, iOS, tablet, and laptop.",
    tags: ["Supabase", "PWA", "Reports"],
    accent: "#8866DE",
    year: "2026",
    image: "/images/projects/sram.webp",
  },
  {
    id: "itag-prop",
    number: "02",
    name: "iTAG-PROP",
    title: "Inventory Tracking & Property Management",
    category: "Inventory Tracking",
    description:
      "Encode school properties, generate QR labels and Excel files, then assign and transfer while keeping every custodian on record.",
    tags: ["QR", "Inventory", "PWA"],
    accent: "#DD68E3",
    year: "2026",
    image: "/images/projects/itag.webp",
  },
  {
    id: "dsr-hub",
    number: "03",
    name: "DSR HUB",
    title: "Supporting Student Mental Health",
    category: "Stress Relief & Wellness Hub",
    description:
      "A safe space for students to find resources, support, and tools to manage stress and improve mental well-being.",
    tags: ["Wellness", "Students", "Web App"],
    accent: "#7aa8ff",
    year: "2025",
    image: "/images/projects/dorsurhub.webp",
    url: "https://dorsusrhub.unaux.com/index",
  },
  {
    id: "rental",
    number: "04",
    name: "Rental",
    title: "Rental Management Prototype",
    category: "Rental Business Prototype",
    description:
      "A prototype for rental business owners to manage units, tenants, and payments — built to streamline daily rental operations.",
    tags: ["Rental", "Prototype", "Management"],
    accent: "#58B09C",
    year: "2026",
    image: "/images/projects/rental.webp",
  },
  {
    id: "paluwagan",
    number: "05",
    name: "Shaira's Paluwagan",
    title: "Paluwagan & Benta Slot Management",
    category: "Financial Management",
    description:
      "A commissioned business website for managing a paluwagan and benta slots. The admin signs in to keep everything organized, while members and buyers don't need an account.",
    tags: ["Finance", "Admin Dashboard", "Commissioned"],
    accent: "#2D6CB5",
    image: "/images/projects/paluwagan.webp",
  },
  {
    id: "botik",
    number: "06",
    name: "Aura Style Co.",
    title: "Boutique Catalog",
    category: "Online Catalog",
    description:
      "A catalog website for a boutique where shoppers can browse new arrivals, dresses, tops, collections, and a lookbook from their phone or laptop.",
    tags: ["Catalog", "Boutique", "Responsive"],
    accent: "#D9739A",
    image: "/images/projects/botik.webp",
    url: "https://botik-beta.vercel.app/",
    customizable: true,
  },
  {
    id: "halfmoon",
    number: "07",
    name: "Halfmoon Coffee Co.",
    title: "Coffee Shop Catalog",
    category: "Website Concept",
    description:
      "A website concept for a specialty coffee and bakery shop, with a browsable menu, a photo gallery, and a visit-us section.",
    tags: ["Catalog", "Coffee Shop", "Demo"],
    accent: "#A0703F",
    image: "/images/projects/halfmoon.webp",
    url: "https://halfmoon-coffee-demo.vercel.app/",
    customizable: true,
  },
];

export const experience: ExperienceItem[] = [
  {
    year: "2026",
    role: "Freelance website developer",
    description:
      "Built commission-based Progressive Web Apps for schools and clients, including SRAM (report assignment, submission & monitoring) and iTAG-PROP (QR-based inventory and property tracking).",
    tools: ["Next.js", "React", "Tailwind CSS", "Supabase", "PWA"],
  },
  {
    year: "2025",
    role: "Academic & research projects",
    description:
      "Built management and analytics systems for academic and research use.",
    tools: ["PHP", "MySQL", "HTML", "CSS"],
  },
  {
    year: "2025",
    role: "DSR HUB — DOrSU Stress Relief Hub",
    description:
      "Built a student wellness website: a safe space with resources and tools for managing stress.",
    tools: ["Next.js", "Tailwind CSS", "API"],
  },
];

export interface ServiceGroup {
  id: string;
  title: string;
  kicker: string;
  description: string;
  items: string[];
}

/** What clients can hire me for — development first, creative work second. */
export const services: ServiceGroup[] = [
  {
    id: "websites",
    kicker: "Build",
    title: "Websites",
    description:
      "Portfolio, business, and school websites that load quickly, read well on phones, and are easy to keep up to date.",
    items: ["Portfolio websites", "Business websites", "School websites"],
  },
  {
    id: "systems",
    kicker: "Build",
    title: "Web systems & PWAs",
    description:
      "Tools that make day-to-day work easier: records, reports, and inventory, with proper logins and saved data. They can be installed like an app on phones and laptops.",
    items: ["Management systems", "Research systems", "Progressive Web Apps"],
  },
  {
    id: "design",
    kicker: "Design",
    title: "UI design & visuals",
    description:
      "I plan how a screen should look and feel before I build it. I also make visuals for presentations and social media.",
    items: ["UI/UX design", "Presentation design", "Social media graphics", "Basic video editing"],
  },
];

/** Smaller, non-development work I also take on. */
export const sideServices = {
  title: "Academic support",
  description: "Careful, original academic writing and basic editing — formatted, cited, and on time.",
  items: ["Academic writing", "Basic editing"],
};

export const toolbox: { label: string; tools: string[] }[] = [
  {
    label: "Frontend",
    tools: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  { label: "Backend & data", tools: ["Supabase", "PHP", "MySQL"] },
  { label: "Workflow", tools: ["Git & GitHub", "PWA", "Figma", "AI-assisted development"] },
];

/** Flat list (used for structured data). */
export const skills = toolbox.flatMap((g) => g.tools);

export interface Quality {
  title: string;
  text: string;
  icon: "chat" | "check" | "clock" | "ear" | "puzzle" | "handshake" | "search" | "sprout";
}

export const qualities: Quality[] = [
  {
    title: "Good communication",
    icon: "chat",
    text: "I'll keep you in the loop. Expectations, updates, and concerns get talked about early, so nothing turns into a surprise later.",
  },
  {
    title: "Reliable & accountable",
    icon: "check",
    text: "If I say I'll do something, I do it. And if something goes wrong on my end, I own it and fix it.",
  },
  {
    title: "Proactive, not a procrastinator",
    icon: "clock",
    text: "I plan my time and start early. Important tasks don't get left for the night before the deadline.",
  },
  {
    title: "Open to feedback",
    icon: "ear",
    text: "Tell me what isn't working. I'd rather listen, adjust, and get it right than defend a first draft.",
  },
  {
    title: "Problem solver",
    icon: "puzzle",
    text: "When something breaks, I don't give up on it. I read, research, test, and keep going until there's a practical fix.",
  },
  {
    title: "Negotiation & collaboration",
    icon: "handshake",
    text: "I'm comfortable talking through requirements, timelines, and what's realistic, so we land on an agreement that works for both of us.",
  },
  {
    title: "Detail-oriented",
    icon: "search",
    text: "I notice the small things: a button that's slightly off, a confusing form, a step that could be smoother.",
  },
  {
    title: "Willing to learn",
    icon: "sprout",
    text: "I'm always picking up something new — a framework, a tool, or simply a better way to do what I already do.",
  },
];

export interface LifePhoto {
  src: string;
  alt: string;
  caption: string;
  /** natural orientation, used for the polaroid shape */
  shape: "portrait" | "landscape";
}

export const lifePhotos: LifePhoto[] = [
  { src: "/images/life/life-01.jpg", alt: "Camille sitting on a rock by a forest river", caption: "by the river", shape: "landscape" },
  { src: "/images/life/life-02.jpg", alt: "Camille on stage in a long blue gown", caption: "on stage", shape: "portrait" },
  { src: "/images/life/life-03.jpg", alt: "Silhouette against a sunset over the sea", caption: "sunsets by the sea", shape: "landscape" },
  { src: "/images/life/life-04.jpg", alt: "Camille leaning on a wooden railing at night under string lights", caption: "night walks", shape: "portrait" },
  { src: "/images/life/life-05.jpg", alt: "Camille holding a cue beside a billiards table", caption: "a round of billiards", shape: "portrait" },
  { src: "/images/life/life-06.jpg", alt: "Camille stirring a drink at a café", caption: "coffee first", shape: "portrait" },
  { src: "/images/life/life-07.jpg", alt: "Smiling selfie of Camille at the beach", caption: "beach days", shape: "landscape" },
];
