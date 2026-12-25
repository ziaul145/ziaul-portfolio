import type { TechGlyphId } from "@/lib/tech-glyphs";

export const siteConfig = {
  brand: "DevZiaul",
  name: "MD Ziaul Haque Ansari",
  shortName: "Ziaul",
  role: "Frontend Developer",
  location: "Nepal",
  timezone: "UTC+5:45",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://devziaul.vercel.app",
  cvUrl: "/cv/Ziaul-Ansari-CV.pdf",
  description:
    "DevZiaul — MD Ziaul Ansari is a Frontend Developer from Nepal building fast, responsive and accessible websites and web apps with HTML, CSS, JavaScript, React and modern tooling.",
} as const;

export type NavItem = {
  id: string;
  label: string;
};

export const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Work" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export const sectionIds = ["home", ...navItems.map((item) => item.id)];

export type SocialId = "github" | "linkedin" | "youtube" | "instagram";

export type SocialLink = {
  id: SocialId;
  label: string;
  handle: string;
  href: string;
};

export const socialLinks: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@ziaul145",
    href: "https://github.com/ziaul145",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "mdziaul345",
    href: "https://www.linkedin.com/in/mdziaul345",
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "@Devziaul",
    href: "https://www.youtube.com/@Devziaul",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@devziaul",
    href: "https://www.instagram.com/devziaul/",
  },
];

export type Stat = {
  value: string;
  label: string;
  caption: string;
};

/** Every figure below is verifiable from the content on this page. */
export const stats: Stat[] = [
  {
    value: "03",
    label: "Featured projects",
    caption: "Real builds you can explore below",
  },
  {
    value: "12",
    label: "Core tools",
    caption: "Across frontend and backend",
  },
  {
    value: "100%",
    label: "Responsive-first",
    caption: "One interface, every screen size",
  },
  {
    value: "02",
    label: "Stack sides",
    caption: "Interface craft and backend logic",
  },
  {
    value: "React",
    label: "Frontend focus",
    caption: "Component-driven interfaces",
  },
  {
    value: "Nepal",
    label: "Based in",
    caption: "Working with teams remotely",
  },
];

export type Skill = {
  name: string;
  note: string;
  glyph: TechGlyphId | "webhook";
  tint: { from: string; to: string; ink: string };
};

export type SkillGroup = {
  id: "frontend" | "backend";
  title: string;
  blurb: string;
  icon: "code" | "server";
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    blurb: "Interfaces people see, click and remember.",
    icon: "code",
    skills: [
      {
        name: "HTML5",
        note: "Semantic markup",
        glyph: "SiHtml5",
        tint: { from: "#ffe7dd", to: "#fff6f1", ink: "#b23c0c" },
      },
      {
        name: "CSS3",
        note: "Modern layouts",
        glyph: "SiCss",
        tint: { from: "#dceeff", to: "#f2f9ff", ink: "#0d5c9e" },
      },
      {
        name: "JavaScript",
        note: "Interactivity",
        glyph: "SiJavascript",
        tint: { from: "#fff3b8", to: "#fffbe6", ink: "#6b5200" },
      },
      {
        name: "React",
        note: "Component UIs",
        glyph: "SiReact",
        tint: { from: "#d9f3fb", to: "#f0fbfe", ink: "#0a6e93" },
      },
      {
        name: "Vue.js",
        note: "Progressive apps",
        glyph: "SiVuedotjs",
        tint: { from: "#dff6eb", to: "#f1fcf7", ink: "#137a54" },
      },
      {
        name: "SASS",
        note: "Structured styles",
        glyph: "SiSass",
        tint: { from: "#fbdff0", to: "#fff2f9", ink: "#a3216a" },
      },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    blurb: "The logic and data behind the interface.",
    icon: "server",
    skills: [
      {
        name: "Node.js",
        note: "Server runtime",
        glyph: "SiNodedotjs",
        tint: { from: "#e1f3e4", to: "#f2faf4", ink: "#1e6a33" },
      },
      {
        name: "MongoDB",
        note: "Document database",
        glyph: "SiMongodb",
        tint: { from: "#dff3e7", to: "#f1faf5", ink: "#17633a" },
      },
      {
        name: "MySQL",
        note: "Relational database",
        glyph: "SiMysql",
        tint: { from: "#deecff", to: "#f1f7ff", ink: "#15539b" },
      },
      {
        name: "Python",
        note: "Scripting & logic",
        glyph: "SiPython",
        tint: { from: "#e2ebff", to: "#f2f6ff", ink: "#274f9e" },
      },
      {
        name: "Firebase",
        note: "Backend services",
        glyph: "SiFirebase",
        tint: { from: "#ffedd0", to: "#fff8ec", ink: "#9a4a06" },
      },
      {
        name: "REST APIs",
        note: "Data integration",
        glyph: "webhook",
        tint: { from: "#e9e5ff", to: "#f5f3ff", ink: "#5236d6" },
      },
    ],
  },
];

export type ProjectCategory = "ecommerce" | "application";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  description: string;
  tags: string[];
  image: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
  layout: "wide" | "standard" | "full";
  live?: ProjectLink;
  code?: ProjectLink;
};

export const projects: Project[] = [
  {
    slug: "nepal-unique-collection",
    index: "01",
    title: "Nepal Unique Collection",
    category: "ecommerce",
    categoryLabel: "E-commerce",
    description:
      "A ReactJS-powered e-commerce platform for exclusive, authentic Nepali products — fast, modern and built to make shopping feel simple.",
    tags: ["React JS", "Node.js"],
    image: {
      src: "/images/projects/nepal-desktop.webp",
      width: 1440,
      height: 900,
      alt: "Nepal Unique Collection storefront with a pastel green hero banner featuring a bridal dupatta and product categories.",
    },
    layout: "wide",
    live: {
      label: "Live demo",
      href: "https://nepal-unique-collection.vercel.app/",
    },
  },
  {
    slug: "careye-optical",
    index: "02",
    title: "Careye Optical",
    category: "ecommerce",
    categoryLabel: "E-commerce",
    description:
      "A sleek, modern e-commerce site for eyewear, designed and built with HTML, CSS, JavaScript and Tailwind CSS.",
    tags: ["HTML CSS", "JavaScript", "Tailwind CSS"],
    image: {
      src: "/images/projects/careye-desktop.webp",
      width: 1440,
      height: 900,
      alt: "Careye Optical eyewear store homepage with a dark hero section reading “See Clearly, Look Stylish” above featured products.",
    },
    layout: "standard",
    live: {
      label: "Live demo",
      href: "https://ziaul145.github.io/Careye-Optical-Responsive-Eyewear-Store-Website/",
    },
  },
  {
    slug: "weather-dashboard",
    index: "03",
    title: "Weather Dashboard",
    category: "application",
    categoryLabel: "Web app",
    description:
      "A weather application that displays current conditions and forecasts using live weather API data.",
    tags: ["Angular JS", "SCSS", "API"],
    image: {
      src: "/images/projects/weather.webp",
      width: 476,
      height: 273,
      alt: "Weather Dashboard interface titled “Weather Forecast” with a city search field and a Get Weather button.",
    },
    layout: "full",
    code: {
      label: "View on GitHub",
      href: "https://github.com/ziaul145/weather-app",
    },
  },
];

export type ProjectFilter = "all" | ProjectCategory;

export const projectFilters: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "application", label: "Applications" },
];

export type Service = {
  index: string;
  title: string;
  description: string;
  link: ProjectLink;
  external: boolean;
};

export const services: Service[] = [
  {
    index: "01",
    title: "Storefronts & landing pages",
    description:
      "Clean, conversion-minded e-commerce and marketing pages that load fast and feel trustworthy on every device.",
    link: {
      label: "Visit Nepal Unique Collection",
      href: "https://nepal-unique-collection.vercel.app/",
    },
    external: true,
  },
  {
    index: "02",
    title: "Web apps & dashboards",
    description:
      "Interactive front ends that turn data and APIs into clear, usable interfaces people actually enjoy working in.",
    link: {
      label: "View Weather Dashboard on GitHub",
      href: "https://github.com/ziaul145/weather-app",
    },
    external: true,
  },
  {
    index: "03",
    title: "Responsive rebuilds",
    description:
      "Take an existing site from “works on desktop” to genuinely comfortable on phones, tablets and large screens.",
    link: {
      label: "Visit Careye Optical",
      href: "https://ziaul145.github.io/Careye-Optical-Responsive-Eyewear-Store-Website/",
    },
    external: true,
  },
  {
    index: "04",
    title: "Frontend from designs",
    description:
      "Careful, pixel-aware implementation of your designs in semantic HTML, modern CSS, JavaScript or React — built to be maintained.",
    link: {
      label: "Start a conversation",
      href: "#contact",
    },
    external: false,
  },
];
