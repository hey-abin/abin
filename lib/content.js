// Static content for the portfolio. Profile + projects still come from
// MongoDB (see lib/portfolio.js) so the /admin panel keeps working.

export const SITE_URL = "https://abinkj.vercel.app";

export const person = {
  name: "Abin KJ",
  alternateNames: ["Abin K J", "Abin K.J", "AbinKJ", "Abin"],
  role: "Full Stack Developer",
  location: "Thrissur, Kerala, India",
  timezone: "Asia/Kolkata",
  headline:
    "I build fast, clean web apps with React, Next.js and Node.js, from the database schema to the last pixel.",
  status: "Open to full-time roles & freelance work",
  instagramUrl: "https://www.instagram.com/abin_k__j",
};

export const highlights = [
  { value: "6+", label: "Projects shipped to production" },
  { value: "1", label: "Live client website for a logistics company" },
  { value: "MERN", label: "Plus Next.js, my everyday stack" },
  { value: "'26", label: "BSc Computer Science, University of Calicut" },
];

export const services = [
  {
    title: "Frontend that feels fast",
    body:
      "Responsive interfaces in React and Next.js with Tailwind CSS. I care about load time, accessibility and the small details users notice.",
    tags: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "APIs and backends",
    body:
      "REST APIs with Node.js and Express, auth and role-based access, MongoDB schemas and the CRUD flows that real products need.",
    tags: ["Node.js", "Express", "MongoDB"],
  },
  {
    title: "From idea to deployed",
    body:
      "I take a project from a Figma wireframe to a live URL: version control, environment setup, image uploads, and deployment on Vercel.",
    tags: ["Figma", "Git", "Vercel"],
  },
];

export const skillGroups = [
  {
    name: "Languages",
    items: ["JavaScript (ES6+)", "Python", "Java", "SQL", "HTML5", "CSS3"],
  },
  {
    name: "Frontend",
    items: ["React.js", "Next.js (App Router)", "Tailwind CSS", "Framer Motion", "Three.js", "Bootstrap", "Responsive design"],
  },
  {
    name: "Backend & APIs",
    items: ["Node.js", "Express.js", "REST APIs", "Auth & authorization", "Server Actions", "API integration"],
  },
  {
    name: "Data & cloud",
    items: ["MongoDB", "MySQL", "Firebase", "Cloudinary", "Vercel Blob", "Vercel"],
  },
  {
    name: "Tools",
    items: ["Git & GitHub", "VS Code", "Postman", "Chrome DevTools", "Figma", "Android Studio"],
  },
  {
    name: "AI-assisted development",
    items: ["Claude Code", "ChatGPT", "AI-assisted debugging & code review"],
  },
];

export const journey = [
  {
    period: "Now",
    title: "Full Stack Developer, open to work",
    org: "Thrissur, Kerala",
    body:
      "Graduated and building full-time. Looking for a team where I can ship product features end to end.",
  },
  {
    period: "Client work",
    title: "Freelance web developer",
    org: "SMS Speed Roadways",
    body:
      "Designed and built the public website for a logistics and transport company: service pages, contact integration and a fast, SEO-friendly build.",
  },
  {
    period: "Side projects",
    title: "Personal products",
    org: "PetLink, Verdant, myCoco",
    body:
      "Built full-stack apps with authentication, image uploads, e-commerce flows and a 3D browser game, and deployed every one of them.",
  },
  {
    period: "2023 – 2026",
    title: "BSc Computer Science",
    org: "University of Calicut",
    body:
      "Data structures, OOP, databases and software engineering, with most evenings spent turning that into real projects.",
  },
];

// Extra presentation data for projects, matched by the live URL's hostname.
// Lets the redesign show real screenshots instead of heavy live iframes,
// while the project list itself still comes from the admin/MongoDB.
export const projectExtras = {
  "petlinkk.vercel.app": {
    title: "PetLink",
    rank: 1,
    image: "/work/petlink.jpg",
    kind: "Full-stack web app",
    blurb:
      "A pet adoption and matchmaking platform: listings, user accounts, image uploads through Cloudinary and a clean responsive UI.",
  },
  "www.smsspeedroadways.com": {
    title: "SMS Speed Roadways",
    rank: 2,
    image: "/work/smsspeedroadways.jpg",
    kind: "Client website",
    blurb:
      "The live website for a logistics and transport company, with service showcases, enquiry flow and a fast, search-friendly build.",
  },
  "smsspeedroadways.com": { alias: "www.smsspeedroadways.com" },
  "verdant-commerce.vercel.app": {
    title: "Verdant",
    rank: 3,
    image: "/work/verdant.jpg",
    kind: "E-commerce",
    blurb:
      "A plant store with product catalogue, cart and admin-managed products stored in MongoDB with images on Vercel Blob.",
  },
  "abenzo.vercel.app": {
    title: "Abenzo",
    rank: 4,
    image: "/work/abenzo.jpg",
    kind: "Agency website",
    blurb: "A marketing site for a web development agency, with motion design and a touch of Three.js.",
  },
  "mycocopet.vercel.app": {
    title: "myCoco",
    rank: 5,
    image: "/work/mycoco.jpg",
    kind: "Browser game",
    blurb: "A virtual pet game that runs in the browser, built with Three.js and Next.js.",
  },
  "leafnut-landing-page.vercel.app": {
    title: "Leafnut",
    rank: 6,
    image: "/work/leafnut.jpg",
    kind: "Landing page",
    blurb: "A parallax landing page experiment focused on scroll-driven storytelling.",
  },
};

export function hostOf(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
}

const TECH_NAMES = {
  nextjs: "Next.js", "next.js": "Next.js", next: "Next.js",
  tailwindcss: "Tailwind CSS", "tailwind css": "Tailwind CSS", tailwind: "Tailwind CSS",
  threejs: "Three.js", "three.js": "Three.js",
  mongodb: "MongoDB", react: "React", reactjs: "React", "react.js": "React",
  nodejs: "Node.js", "node.js": "Node.js", firebase: "Firebase",
  cloudnary: "Cloudinary", cloudinary: "Cloudinary",
  "vercel blob": "Vercel Blob", api: "REST API", express: "Express",
  "react three fiber": "React Three Fiber",
};
const prettyTech = (t) => TECH_NAMES[t.toLowerCase()] || t;

export function enrichProject(project) {
  const host = hostOf(project.demo);
  let extra = projectExtras[host] || {};
  if (extra.alias) extra = projectExtras[extra.alias] || {};
  const legacyImages = ["/petlink_actual.png", "/mycoco_actual.png", "/momos_actual.png"];
  const image =
    extra.image || (project.image && !legacyImages.includes(project.image) ? project.image : project.image || "");
  const tech = Array.isArray(project.tech)
    ? project.tech
    : String(project.tech || "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
  const cleanTech = [...new Set(tech.map(prettyTech))];
  const title = String(project.title || "")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());

  return {
    ...project,
    title: extra.title || title,
    tech: cleanTech,
    host,
    image,
    rank: extra.rank ?? 100 + (Number(project.sortOrder) || 0),
    kind: extra.kind || "Web project",
    blurb: extra.blurb || project.description || "",
  };
}

// Strongest, most hire-relevant work first (client + full-stack apps).
export function orderProjects(projects) {
  return projects.map(enrichProject).sort((a, b) => a.rank - b.rank);
}
