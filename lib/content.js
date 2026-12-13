// Static content for the portfolio. Profile + projects still come from
// MongoDB (see lib/portfolio.js) so the /admin panel keeps working.

export const SITE_URL = "https://abinkj.vercel.app";

export const person = {
  name: "Abin KJ",
  alternateNames: ["Abin K J", "Abin K.J", "AbinKJ", "Abin"],
  role: "Full Stack Developer",
  location: "Thrissur, Kerala, India",
  timezone: "Asia/Kolkata",
  intro:
    "I make websites and web apps, mostly with React, Next.js, Node and MongoDB. Right now I'm looking for my first full-time role.",
  status: "Available for work",
};

// Read word by word as you scroll the About section.
export const aboutText =
  "I got into web development in college because I wanted to see my ideas running on a real URL. Since then I've built a pet adoption app, an online store, a small 3D game and the website for a transport company here in Kerala. I like owning the whole thing, from the layout in Figma to the API and database behind it.";

export const facts = [
  ["Based in", "Thrissur, Kerala"],
  ["Studied", "BSc Computer Science, University of Calicut (2023–26)"],
  ["Looking for", "Full-time roles and freelance projects"],
];

export const skillGroups = [
  { name: "Frontend", items: ["React", "Next.js", "JavaScript", "HTML & CSS", "Tailwind CSS", "Framer Motion", "Three.js", "Bootstrap"] },
  { name: "Backend", items: ["Node.js", "Express", "REST APIs", "Auth & sessions", "Server Actions"] },
  { name: "Data", items: ["MongoDB", "MySQL", "Firebase", "Cloudinary", "Vercel Blob"] },
  { name: "Languages", items: ["JavaScript", "Python", "Java", "SQL"] },
  { name: "Tools", items: ["Git & GitHub", "VS Code", "Postman", "Figma", "Vercel", "Android Studio", "Claude Code", "ChatGPT"] },
];

export const journey = [
  {
    period: "Now",
    title: "Looking for a full-time role",
    org: "Thrissur, Kerala",
    body: "Finished my degree and building every day. Open to frontend and full stack positions.",
  },
  {
    period: "Freelance",
    title: "Web developer",
    org: "SMS Speed Roadways",
    body: "Built the company website, including a 3D truck scene on the home page made with Three.js.",
  },
  {
    period: "Projects",
    title: "Personal builds",
    org: "PetLink, Verdant, myCoco",
    body: "Apps with logins, image uploads, a shopping cart, an admin panel and a browser game. All deployed.",
  },
  {
    period: "2023–26",
    title: "BSc Computer Science",
    org: "University of Calicut",
    body: "Data structures, OOP, databases and software engineering.",
  },
];

// Extra presentation data for projects, matched by the live URL's hostname.
export const projectExtras = {
  "petlinkk.vercel.app": {
    rank: 1,
    title: "PetLink",
    image: "/work/petlink.jpg",
    kind: "Web app",
    blurb:
      "Pet adoption and matchmaking. Filter pets by type, breed and distance, post in the community feed, or ask the built-in AI pet assistant.",
  },
  "www.smsspeedroadways.com": {
    rank: 2,
    title: "SMS Speed Roadways",
    image: "/work/smsspeedroadways.jpg",
    kind: "Client website",
    blurb: "Website for a transport company in Kerala. The home page has a 3D truck driving down the road, built with Three.js.",
  },
  "smsspeedroadways.com": { alias: "www.smsspeedroadways.com" },
  "verdant-commerce.vercel.app": {
    rank: 3,
    title: "Verdant",
    image: "/work/verdant.jpg",
    kind: "E-commerce",
    blurb: "An online store with product pages, a cart and an admin panel. Products live in MongoDB, images on Vercel Blob.",
  },
  "abenzo.vercel.app": {
    rank: 4,
    title: "Abenzo",
    image: "/work/abenzo.jpg",
    kind: "Agency website",
    blurb: "Website for a small web development agency.",
  },
  "mycocopet.vercel.app": {
    rank: 5,
    title: "myCoco",
    image: "/work/mycoco.jpg",
    kind: "Browser game",
    blurb: "You play as Coco the dog, running around a low-poly park. Made with Three.js, works in the browser.",
  },
  "leafnut-landing-page.vercel.app": {
    rank: 6,
    title: "Leafnut",
    image: "/work/leafnut.jpg",
    kind: "Landing page",
    blurb: "Landing page for a coconut products brand, with parallax scrolling.",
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
  tailwindcss: "Tailwind", "tailwind css": "Tailwind", tailwind: "Tailwind",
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
  const legacyImages = ["/petlink_actual.png", "/momos_actual.png"];
  const image = extra.image || (legacyImages.includes(project.image) ? "" : project.image || "");
  const tech = Array.isArray(project.tech)
    ? project.tech
    : String(project.tech || "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
  const title = String(project.title || "")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());

  return {
    ...project,
    title: extra.title || title,
    tech: [...new Set(tech.map(prettyTech))],
    host,
    image,
    rank: extra.rank ?? 100 + (Number(project.sortOrder) || 0),
    kind: extra.kind || "Website",
    blurb: extra.blurb || project.description || "",
  };
}

export function orderProjects(projects) {
  return projects.map(enrichProject).sort((a, b) => a.rank - b.rank);
}
