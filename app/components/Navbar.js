"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { EASE, useIntroDone } from "./motion";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({ profile }) {
  const introDone = useIntroDone();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 200 && !open);
  });

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 text-white mix-blend-difference"
        initial={{ y: -80 }}
        animate={{ y: !introDone || hidden ? -80 : 0 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <nav className="flex h-16 items-center justify-between px-5 md:px-8" aria-label="Main">
          <a href="#top" className="text-sm font-semibold tracking-tight">
            Abin KJ
          </a>
          <p className="hidden text-sm text-white/60 md:block">Full stack developer, Thrissur</p>
          <ul className="hidden items-center gap-6 text-sm md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link-line">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={profile.resumeUrl} target="_blank" rel="noopener" className="link-line">
                Résumé ↗
              </a>
            </li>
          </ul>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="text-sm md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? "Close" : "Menu"}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-end bg-fg px-5 pb-10 text-bg md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul>
              {[...links, { href: profile.resumeUrl, label: "Résumé", external: true }].map((l, i) => (
                <li key={l.label} className="overflow-hidden">
                  <motion.a
                    href={l.href}
                    {...(l.external ? { target: "_blank", rel: "noopener" } : {})}
                    onClick={() => setOpen(false)}
                    className="display block py-1 text-[17vw]"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.25 + i * 0.06 }}
                  >
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-bg/60">{profile.email}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
