import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Work from "./components/Work";
import { About, Journey, Skills, StackMarquee } from "./components/Sections";
import Contact from "./components/Contact";
import CommandMenu from "./components/CommandMenu";
import { getProfile, getProjects } from "@/lib/portfolio";
import { orderProjects } from "@/lib/content";

export const dynamic = "force-dynamic";

// The new portrait. Replace this file to change the photo everywhere.
const PHOTO = "/abin_profile.jpg";

export default async function Home() {
  const [profile, rawProjects] = await Promise.all([getProfile(), getProjects()]);
  const projects = orderProjects(rawProjects);

  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Navbar profile={profile} />
      <main>
        <Hero profile={profile} photo={PHOTO} />
        <StackMarquee />
        <Work projects={projects} />
        <About />
        <Skills />
        <Journey />
      </main>
      <Contact profile={profile} />
      <CommandMenu profile={profile} />
    </>
  );
}
