import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { GithubIcon, Reveal, SectionLabel } from "./ui";

function BrowserFrame({ project, priority }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-paper-2 transition duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
        </span>
        <span className="mx-auto truncate rounded-md bg-paper px-3 py-1 font-mono text-[11px] text-muted">
          {project.host || "localhost"}
        </span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        {project.image ? (
          <Image
            src={project.image}
            alt={`Screenshot of ${project.title}, a ${project.kind.toLowerCase()} built by Abin KJ`}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover object-top transition duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="grid size-full place-items-center font-serif text-5xl italic text-muted">{project.title}</div>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const number = String(index + 1).padStart(2, "0");
  const href = project.demo || project.source;
  const showSource = project.source && project.source !== project.demo;

  return (
    <Reveal as="article" delay={(index % 2) * 0.08} className="group">
      <a href={href} target="_blank" rel="noopener" aria-label={`Open ${project.title} live`}>
        <BrowserFrame project={project} priority={index < 2} />
      </a>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
            <span className="text-accent">{number}</span> · {project.kind}
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink">{project.title}</h3>
        </div>
        <div className="flex shrink-0 items-center gap-2 pt-1">
          {showSource && (
            <a
              href={project.source}
              target="_blank"
              rel="noopener"
              aria-label={`${project.title} source code on GitHub`}
              className="grid size-9 place-items-center rounded-full border border-line text-ink-2 transition hover:border-ink hover:text-ink"
            >
              <GithubIcon size={15} />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3.5 text-sm text-ink transition hover:border-accent hover:bg-accent hover:text-accent-ink"
            >
              Live <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
      <p className="mt-3 max-w-lg leading-relaxed text-ink-2">{project.blurb}</p>
      {project.tech.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
          {project.tech.map((t) => (
            <li key={t} className="rounded-full bg-paper-2 px-3 py-1 font-mono text-[11px] text-ink-2">
              {t}
            </li>
          ))}
        </ul>
      )}
    </Reveal>
  );
}

export default function Work({ projects }) {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <SectionLabel index="01">Selected work</SectionLabel>
          <h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.02] tracking-[-0.03em] text-ink md:text-6xl">
            Real products, <span className="font-serif font-normal italic text-accent">live</span> on the web.
          </h2>
        </div>
        <p className="max-w-sm text-ink-2">
          Every project below is deployed. Click through to use it, or read the code on GitHub.
        </p>
      </div>

      <div className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.id || project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
