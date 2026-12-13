"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { openCommandMenu } from "./CommandMenu";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({ profile }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-line bg-paper/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8" aria-label="Main">
        <a href="#top" className="group flex items-center gap-2 text-[15px] font-semibold tracking-tight text-ink">
          <span className="grid size-7 place-items-center rounded-md bg-ink font-serif text-base italic text-paper">a</span>
          <span>
            abin<span className="text-accent">.</span>kj
          </span>
        </a>

        <ul className="hidden items-center gap-7 text-sm text-ink-2 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition hover:text-accent">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandMenu}
            className="hidden h-9 items-center gap-2 rounded-full border border-line px-3 text-xs text-muted transition hover:border-ink hover:text-ink lg:flex"
            aria-label="Open command menu"
          >
            Quick actions
            <kbd className="rounded bg-paper-2 px-1.5 py-0.5 font-mono text-[10px]">⌘K</kbd>
          </button>
          <ThemeToggle />
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener"
            className="hidden h-9 items-center rounded-full bg-ink px-4 text-sm font-medium text-paper transition hover:bg-accent hover:text-accent-ink sm:flex"
          >
            Résumé
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid size-9 place-items-center rounded-full border border-line md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line px-5 pb-6 pt-2 md:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-line py-4 font-serif text-3xl text-ink"
                >
                  {l.label}
                  <span className="font-mono text-xs text-muted">→</span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener"
            className="mt-6 flex h-12 items-center justify-center rounded-full bg-ink text-sm font-medium text-paper"
          >
            Download résumé
          </a>
        </div>
      )}
    </header>
  );
}
