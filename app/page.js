import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Footer from "./components/Footer";
import { About, Journey, Stack, VelocityMarquee } from "./components/Sections";
import { Experience } from "./components/motion";
import { getProfile, getProjects } from "@/lib/portfolio";
import { orderProjects } from "@/lib/content";

export const dynamic = "force-dynamic";

// Portrait shown in the hero. Replace this file to change the photo.
const PHOTO = "/abin_profile.jpg";

export default async function Home() {
  const [profile, rawProjects] = await Promise.all([getProfile(), getProjects()]);
  const projects = orderProjects(rawProjects);

  return (
    <Experience>
      <Navbar profile={profile} />
      <main>
        <Hero profile={profile} photo={PHOTO} />
        <VelocityMarquee items={["React", "Next.js", "Node", "MongoDB", "Express", "Tailwind", "Three.js"]} />
        <Work projects={projects} />
        <About />
        <Stack />
        <Journey />
      </main>
      <Footer profile={profile} />
    </Experience>
  );
}
