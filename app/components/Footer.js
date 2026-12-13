"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Magnetic, MaskText, scrollToId } from "./motion";

export default function Footer({ profile }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -120, 0]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  return (
    <footer id="contact" ref={ref} className="relative overflow-hidden bg-fg text-bg">
      <motion.div style={{ y }} className="px-5 pb-8 pt-28 md:px-8 md:pt-40">
        <p className="text-sm text-bg/60">Contact</p>
        <MaskText
          as="h2"
          text="Say hi"
          by="char"
          stagger={0.04}
          className="display mt-4 block text-[30vw] leading-[0.8] md:whitespace-nowrap md:text-[21vw]"
        />

        <div className="mt-14 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="max-w-md text-lg leading-snug">
              Hiring for a frontend or full stack role, or need a website? Email is the fastest way to reach me.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href={`mailto:${profile.email}`}
                  data-cursor="Write"
                  className="inline-flex h-14 items-center rounded-full bg-bg px-7 text-base text-fg"
                >
                  {profile.email}
                </a>
              </Magnetic>
              <button
                type="button"
                onClick={copy}
                className="h-14 rounded-full border border-bg/20 px-6 text-sm transition-colors hover:border-bg"
              >
                {copied ? "Copied" : "Copy email"}
              </button>
            </div>
          </div>

          <ul className="space-y-2 text-lg md:col-span-3 md:col-start-10">
            <li>
              <a href={profile.linkedinUrl} target="_blank" rel="noopener me" className="link-line">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={profile.githubUrl} target="_blank" rel="noopener me" className="link-line">
                GitHub ↗
              </a>
            </li>
            <li>
              <a href={profile.resumeUrl} target="_blank" rel="noopener" className="link-line">
                Résumé ↗
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-24 flex flex-col justify-between gap-3 border-t border-bg/15 pt-6 text-sm text-bg/60 md:flex-row">
          <p>© {new Date().getFullYear()} Abin KJ, Thrissur</p>
          <button type="button" onClick={() => scrollToId("top")} className="link-line self-start text-bg">
            Back to top ↑
          </button>
        </div>
      </motion.div>
    </footer>
  );
}
