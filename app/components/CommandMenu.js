"use client";

import { ArrowRight, Copy, FileText, Mail, Moon, Search } from "lucide-react";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { GithubIcon, LinkedinIcon } from "./ui";

export function openCommandMenu() {
  window.dispatchEvent(new Event("open-command-menu"));
}

export default function CommandMenu({ profile }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef(null);
  const { resolvedTheme, setTheme } = useTheme();

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const commands = useMemo(() => {
    const go = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    const open = (url) => () => window.open(url, "_blank", "noopener,noreferrer");
    return [
      { group: "Go to", label: "Work", icon: ArrowRight, run: go("work") },
      { group: "Go to", label: "About", icon: ArrowRight, run: go("about") },
      { group: "Go to", label: "Skills", icon: ArrowRight, run: go("skills") },
      { group: "Go to", label: "Journey", icon: ArrowRight, run: go("journey") },
      { group: "Go to", label: "Contact", icon: ArrowRight, run: go("contact") },
      {
        group: "Actions",
        label: "Copy email address",
        icon: Copy,
        run: async () => {
          await navigator.clipboard?.writeText(profile.email);
          setToast("Email copied");
          setTimeout(() => setToast(""), 1800);
        },
      },
      { group: "Actions", label: "Send an email", icon: Mail, run: () => (window.location.href = `mailto:${profile.email}`) },
      { group: "Actions", label: "Download résumé", icon: FileText, run: open(profile.resumeUrl) },
      {
        group: "Actions",
        label: "Toggle dark mode",
        icon: Moon,
        run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
      { group: "Profiles", label: "GitHub", icon: GithubIcon, run: open(profile.githubUrl) },
      { group: "Profiles", label: "LinkedIn", icon: LinkedinIcon, run: open(profile.linkedinUrl) },
    ];
  }, [profile, resolvedTheme, setTheme]);

  const filtered = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        close();
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-menu", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-menu", onOpen);
    };
  }, [close]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 10);
  }, [open]);

  const run = (cmd) => {
    close();
    cmd?.run();
  };

  const onInputKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(filtered[active]);
    }
  };

  let lastGroup = "";
  return (
    <>
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-sm text-paper shadow-lg">
          {toast}
        </div>
      )}
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-black/30 px-4 pt-[15vh] backdrop-blur-sm"
          onMouseDown={close}
          role="dialog"
          aria-modal="true"
          aria-label="Command menu"
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-paper shadow-2xl"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search size={16} className="text-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onInputKey}
                placeholder="Type a command or search…"
                className="h-12 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
            </div>
            <ul className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No results</li>}
              {filtered.map((cmd, i) => {
                const header = cmd.group !== lastGroup ? cmd.group : null;
                lastGroup = cmd.group;
                const Icon = cmd.icon;
                return (
                  <li key={cmd.label}>
                    {header && (
                      <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{header}</p>
                    )}
                    <button
                      type="button"
                      onMouseEnter={() => setActive(i)}
                      onClick={() => run(cmd)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                        i === active ? "bg-paper-2 text-ink" : "text-ink-2"
                      }`}
                    >
                      <Icon size={15} />
                      {cmd.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
