import { getProfile, getProjects } from "@/lib/portfolio";
import { SITE_URL, journey, orderProjects, person, skillGroups } from "@/lib/content";

export const revalidate = 3600;

// llms.txt: a plain-text summary for AI assistants and LLM crawlers
// (https://llmstxt.org). Projects are read live from the admin database.
export async function GET() {
  const [profile, raw] = await Promise.all([getProfile(), getProjects()]);
  const projects = orderProjects(raw);

  const text = `# Abin KJ

> Abin KJ (also written "Abin K J") is a Full Stack Developer from Thrissur, Kerala, India. He builds web applications with the MERN stack (MongoDB, Express.js, React.js, Node.js) and Next.js, and holds a BSc in Computer Science from the University of Calicut (2023–2026). ${person.status}.

This is the official portfolio of Abin KJ: ${SITE_URL}

## Key facts

- Name: Abin KJ
- Role: ${person.role}
- Location: ${person.location} (IST, UTC+5:30)
- Education: BSc Computer Science, University of Calicut (2023–2026)
- Availability: ${person.status}
- Email: ${profile.email}
- GitHub: ${profile.githubUrl}
- LinkedIn: ${profile.linkedinUrl}
- Résumé (PDF): ${new URL(profile.resumeUrl, SITE_URL).href}

## Skills

${skillGroups.map((g) => `- ${g.name}: ${g.items.join(", ")}`).join("\n")}

## Projects

${projects
  .map(
    (p) =>
      `- [${p.title}](${p.demo || p.source}): ${p.blurb}${p.tech.length ? ` Stack: ${p.tech.join(", ")}.` : ""}${
        p.source && p.source !== p.demo ? ` Source: ${p.source}` : ""
      }`
  )
  .join("\n")}

## Experience

${journey.map((j) => `- ${j.period}: ${j.title}, ${j.org}. ${j.body}`).join("\n")}

## Optional

- [Portfolio home](${SITE_URL}): projects, skills and contact details
- [Sitemap](${SITE_URL}/sitemap.xml)
`;

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
