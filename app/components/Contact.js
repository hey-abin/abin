"use client";

import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { useState } from "react";
import { GithubIcon, LinkedinIcon, SectionLabel } from "./ui";

export default function Contact({ profile }) {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", message: "" });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  // Opens the visitor's mail app with the message pre-filled.
  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello Abin, from ${form.name || "your portfolio"}`);
    const body = encodeURIComponent(form.message);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const input =
    "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-[var(--accent)]";

  return (
    <footer id="contact" className="bg-[#141413] text-[#efede6]">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-24 md:px-8 md:pt-32">
        <div className="[&_*]:!text-inherit opacity-70">
          <SectionLabel index="05">Contact</SectionLabel>
        </div>

        <div className="mt-8 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(3rem,8vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.045em]">
              Let&apos;s build
              <br />
              something <span className="font-serif font-normal italic text-[var(--accent)]">good.</span>
            </h2>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-white/70">
              Hiring for a frontend or full stack role, or need a website built? I usually reply within a day.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-medium text-white transition hover:brightness-110"
              >
                {profile.email} <ArrowUpRight size={16} />
              </a>
              <button
                type="button"
                onClick={copy}
                aria-label="Copy email address"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-sm text-white/80 transition hover:border-white/40"
              >
                {copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="mt-6 flex gap-3">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener me"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm text-white/80 transition hover:border-white/40 hover:text-white"
              >
                <GithubIcon size={16} /> GitHub
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener me"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm text-white/80 transition hover:border-white/40 hover:text-white"
              >
                <LinkedinIcon size={16} /> LinkedIn
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm text-white/80 transition hover:border-white/40 hover:text-white"
              >
                Résumé
              </a>
            </div>
          </div>

          <form onSubmit={submit} className="space-y-3 rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/50">Quick message</p>
            <label className="sr-only" htmlFor="c-name">Your name</label>
            <input
              id="c-name"
              className={input}
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <label className="sr-only" htmlFor="c-msg">Message</label>
            <textarea
              id="c-msg"
              rows={5}
              required
              className={`${input} resize-none`}
              placeholder="Tell me about the role or project…"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <button
              type="submit"
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white text-sm font-medium text-[#141413] transition hover:bg-[var(--accent)] hover:text-white"
            >
              Open in my email app <Send size={15} />
            </button>
          </form>
        </div>

        <div className="mt-24 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/50 md:flex-row">
          <p>© {new Date().getFullYear()} Abin KJ · Full Stack Developer · Thrissur, Kerala</p>
          <p>
            Designed & built by Abin with Next.js. Press{" "}
            <kbd className="rounded border border-white/20 px-1.5 font-mono text-[11px]">⌘K</kbd> for shortcuts.
          </p>
        </div>
      </div>
    </footer>
  );
}
