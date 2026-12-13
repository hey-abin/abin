import "server-only";
import { ObjectId } from "mongodb";
import { getDb } from "./mongodb";

export const fallbackProfile = {
  key: "main",
  name: "ABIN KJ",
  role: "Full Stack Developer",
  eyebrow: "Engineering Digital Excellence",
  summary:
    "Full Stack Developer specializing in architecting high-performance ecosystems with React, Next.js, and robust cloud infrastructures.",
  aboutTitle: "I Build Premium Digital Products",
  aboutIntro:
    "Hello! I'm Abin KJ, a passionate Full Stack Developer with a deep eye for detail and design. I specialize in creating interactive, 3D, and high-performance web applications that provide a seamless user experience.",
  aboutBody:
    "My expertise spans across the entire stack, from building responsive frontends with React and Next.js, to architecting backend systems with MongoDB, SQL, and various cloud platforms.",
  photoUrl: "/abin_profile.jpg",
  resumeUrl: "/dev-abin.pdf",
  email: "abinkich132@gmail.com",
  githubUrl: "https://github.com/hey-abin",
  linkedinUrl: "https://www.linkedin.com/in/abinkj2005",
  projectsCompleted: "32+",
  yearsExperience: "4+",
};

export const fallbackProjects = [
  {
    id: "petlink",
    title: "PetLink",
    description: "Pet matrimony and adoption platform.",
    tech: ["Next.js", "Tailwind CSS", "MongoDB", "Cloudinary", "API"],
    image: "",
    demo: "https://petlinkk.vercel.app/",
    source: "",
    active: true,
    sortOrder: 1,
  },
  {
    id: "sms-speed-roadways",
    title: "SMS Speed Roadways",
    description: "Website for a logistics and transport company.",
    tech: ["Next.js", "Tailwind CSS", "Three.js"],
    image: "",
    demo: "https://www.smsspeedroadways.com/",
    source: "",
    active: true,
    sortOrder: 2,
  },
  {
    id: "verdant",
    title: "Verdant",
    description: "E-commerce website.",
    tech: ["Next.js", "Tailwind CSS", "MongoDB", "Vercel Blob"],
    image: "",
    demo: "https://verdant-commerce.vercel.app/",
    source: "https://github.com/hey-abin/verdant-commerce",
    active: true,
    sortOrder: 3,
  },
  {
    id: "abenzo",
    title: "Abenzo",
    description: "Web dev agency website.",
    tech: ["Next.js", "Tailwind CSS", "Three.js"],
    image: "",
    demo: "https://abenzo.vercel.app/",
    source: "https://github.com/hey-abin/abenzo",
    active: true,
    sortOrder: 4,
  },
  {
    id: "mycoco",
    title: "My Coco",
    description: "3D pet game in the browser.",
    tech: ["Next.js", "Three.js"],
    image: "",
    demo: "https://mycocopet.vercel.app/",
    source: "https://github.com/hey-abin/myCoco",
    active: true,
    sortOrder: 5,
  },
  {
    id: "leafnut",
    title: "Leafnut",
    description: "Parallax landing page.",
    tech: ["Next.js", "Tailwind CSS"],
    image: "",
    demo: "https://leafnut-landing-page.vercel.app/",
    source: "https://github.com/hey-abin/leafnut-landing-page",
    active: true,
    sortOrder: 6,
  },
];

function serializeProject(project) {
  return {
    ...project,
    id: project._id?.toString() || project.id,
    _id: undefined,
  };
}

export async function getProfile() {
  try {
    const db = await getDb();
    const profile = await db.collection("profile").findOne({ key: "main" });
    return { ...fallbackProfile, ...profile, _id: undefined };
  } catch (error) {
    console.warn("Using fallback profile:", error.message);
    return fallbackProfile;
  }
}

export async function getProjects({ includeInactive = false } = {}) {
  try {
    const db = await getDb();
    const query = includeInactive ? {} : { active: { $ne: false } };
    const projects = await db
      .collection("projects")
      .find(query)
      .sort({ sortOrder: 1, createdAt: -1 })
      .toArray();

    if (!projects.length && !includeInactive) {
      return fallbackProjects;
    }

    return projects.map(serializeProject);
  } catch (error) {
    console.warn("Using fallback projects:", error.message);
    return includeInactive ? [] : fallbackProjects;
  }
}

export async function upsertProfile(profile) {
  const db = await getDb();
  const nextProfile = {
    ...profile,
    key: "main",
    updatedAt: new Date(),
  };

  await db
    .collection("profile")
    .updateOne({ key: "main" }, { $set: nextProfile }, { upsert: true });
}

export async function createProject(project) {
  const db = await getDb();
  await db.collection("projects").insertOne({
    ...project,
    active: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
}

export async function deleteProject(id) {
  const db = await getDb();
  await db.collection("projects").deleteOne({ _id: new ObjectId(id) });
}
