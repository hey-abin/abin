import { highlights, journey, services, skillGroups } from "@/lib/content";
import { Reveal, SectionLabel } from "./ui";

const marqueeItems = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "Tailwind CSS",
  "Firebase",
  "MySQL",
  "Three.js",
  "Figma",
  "Git",
  "REST APIs",
];

export function StackMarquee() {
  const row = [...marqueeItems, ...marqueeItems];
  return (
    <div className="relative mt-24 overflow-hidden border-y border-line py-5 md:mt-32" aria-label="Technologies I use">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-paper to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-paper to-transparent" />
      <ul className="flex w-max animate-marquee items-center gap-10">
        {row.map((item, i) => (
          <li key={i} aria-hidden={i >= marqueeItems.length} className="flex items-center gap-10 whitespace-nowrap">
            <span className="text-2xl font-medium tracking-tight text-ink-2 md:text-3xl">{item}</span>
            <span className="font-serif text-2xl italic text-accent">✶</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="border-t border-line bg-paper-2/50">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionLabel index="02">About</SectionLabel>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-5xl">
              Hi, I&apos;m Abin. I like building things people{" "}
              <span className="font-serif font-normal italic text-accent">actually use.</span>
            </h2>
          </div>
          <Reveal className="space-y-5 text-lg leading-relaxed text-ink-2 md:col-span-6 md:col-start-7">
            <p>
              I&apos;m a full stack developer from Thrissur, Kerala, and a Computer Science graduate from the
              University of Calicut. My everyday stack is MongoDB, Express, React and Node.js, with Next.js for anything
              that needs to be fast and found on Google.
            </p>
            <p>
              I&apos;ve shipped a pet adoption platform, an e-commerce store, a browser game and a live website for a
              logistics company. I enjoy the whole path: sketching the UI in Figma, designing the schema, writing the
              API, and polishing the details until it feels right.
            </p>
            <p>
              I use AI tools every day to move faster, but I read and understand every line I ship. Right now I&apos;m
              looking for a team where I can grow as an engineer and own features end to end.
            </p>
          </Reveal>
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.label} className="bg-paper p-6 md:p-8">
              <dt className="sr-only">{h.label}</dt>
              <dd>
                <span className="block text-4xl font-semibold tracking-tight text-ink md:text-5xl">{h.value}</span>
                <span className="mt-2 block text-sm leading-snug text-muted">{h.label}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-20">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">What I bring to a team</p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06} className="rounded-2xl border border-line bg-paper p-7">
                <span className="font-serif text-3xl italic text-accent">0{i + 1}</span>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-2">{s.body}</p>
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{s.tags.join(" · ")}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionLabel index="03">Skills</SectionLabel>
          <h2 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-5xl">
            The <span className="font-serif font-normal italic text-accent">toolkit.</span>
          </h2>
          <p className="mt-5 max-w-xs text-ink-2">
            What I use to design, build and ship. Updated for {new Date().getFullYear()}.
          </p>
        </div>
        <div className="md:col-span-8">
          <dl className="divide-y divide-line border-y border-line">
            {skillGroups.map((g) => (
              <div key={g.name} className="grid gap-3 py-6 sm:grid-cols-[180px_1fr] sm:gap-6">
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted sm:pt-1.5">{g.name}</dt>
                <dd className="flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line px-3.5 py-1.5 text-sm text-ink transition hover:border-accent hover:text-accent"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section id="journey" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <SectionLabel index="04">Journey</SectionLabel>
        <h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-5xl">
          How I got <span className="font-serif font-normal italic text-accent">here.</span>
        </h2>
        <ol className="mt-14">
          {journey.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={i * 0.05}
              className="grid gap-2 border-t border-line py-8 last:border-b md:grid-cols-12 md:gap-8"
            >
              <p className="font-mono text-sm text-accent md:col-span-2">{item.period}</p>
              <div className="md:col-span-4">
                <h3 className="text-xl font-semibold tracking-tight text-ink">{item.title}</h3>
                <p className="mt-1 text-muted">{item.org}</p>
              </div>
              <p className="leading-relaxed text-ink-2 md:col-span-6">{item.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

