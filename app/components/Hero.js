"use client";

import { ArrowDownRight, ArrowUpRight, Check, Copy, MapPin } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { person } from "@/lib/content";
import { Reveal } from "./ui";

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", {
      timeZone: person.timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{time || "--:--"} IST</span>;
}

export default function Hero({ profile, photo }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-12 md:gap-8 md:px-8">
        <div className="md:col-span-7 lg:col-span-8">
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-paper-2/60 py-1.5 pl-2.5 pr-3.5 text-xs font-medium text-ink-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full rounded-full bg-emerald-500 animate-ping-soft" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {person.status}
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-7 text-[clamp(3.6rem,11vw,9.5rem)] font-semibold leading-[0.88] tracking-[-0.045em] text-ink">
              Abin <span className="font-serif font-normal italic tracking-[-0.02em] text-accent">KJ</span>
            </h1>
            <p className="mt-4 font-mono text-sm uppercase tracking-[0.2em] text-muted">
              Full Stack Developer
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-2 md:text-xl">
              {person.headline}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-paper transition hover:bg-accent hover:text-accent-ink"
              >
                See my work
                <ArrowDownRight size={16} className="transition group-hover:rotate-[-45deg]" />
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-sm font-medium text-ink transition hover:border-ink"
              >
                Résumé <ArrowUpRight size={16} />
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex h-12 items-center gap-2 rounded-full px-4 text-sm text-muted transition hover:text-ink"
              >
                {copied ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />}
                {copied ? "Copied!" : profile.email}
              </button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="md:col-span-5 lg:col-span-4">
          <figure className="relative mx-auto max-w-sm md:mt-4">
            <div className="absolute -inset-3 -z-10 rotate-[-3deg] rounded-[28px] bg-accent/15" aria-hidden="true" />
            <div className="overflow-hidden rounded-[22px] border border-line bg-paper-2">
              <Image
                src={photo}
                alt="Portrait of Abin KJ, Full Stack Developer from Thrissur, Kerala"
                width={682}
                height={1024}
                priority
                sizes="(min-width: 768px) 380px, 90vw"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <figcaption className="absolute -bottom-5 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-line bg-paper/90 px-4 py-3 text-xs shadow-lg backdrop-blur">
              <span className="flex items-center gap-1.5 text-ink-2">
                <MapPin size={13} className="text-accent" /> Thrissur, Kerala
              </span>
              <span className="font-mono text-muted">
                <LocalTime />
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
