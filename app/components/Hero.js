"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { person } from "@/lib/content";
import { EASE, FadeUp, Magnetic, MaskText, useIntroDone } from "./motion";

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: person.timezone,
      hour: "numeric",
      minute: "2-digit",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{time}</span>;
}

export default function Hero({ profile, photo }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const introDone = useIntroDone();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-35%"]);
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);

  return (
    <section id="top" ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden px-5 pt-20 md:px-8">
      <motion.div style={{ opacity: fade }} className="grid flex-1 gap-10 md:grid-cols-12 md:gap-6">
        <div className="flex flex-col justify-between gap-10 md:col-span-6 md:py-6 lg:col-span-5">
          <FadeUp wait delay={0.5} className="flex items-center gap-2 text-sm text-fg-2">
            <span className="size-2 rounded-full bg-live animate-blink" />
            {person.status} · <LocalTime /> in Kerala
          </FadeUp>

          <div>
            <MaskText
              wait
              delay={0.35}
              stagger={0.035}
              as="p"
              text={person.intro}
              className="block max-w-md text-xl leading-snug text-fg md:text-2xl"
            />
            <FadeUp wait delay={0.9} className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#work"
                  className="inline-flex h-12 items-center rounded-full bg-fg px-6 text-sm font-medium text-bg transition-colors hover:bg-white"
                >
                  See my work
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex h-12 items-center rounded-full border border-line px-6 text-sm text-fg transition-colors hover:border-fg"
                >
                  Résumé ↗
                </a>
              </Magnetic>
            </FadeUp>
          </div>
        </div>

        <div className="relative md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9">
          <motion.div
            className="relative h-[34svh] overflow-hidden rounded-sm md:h-full md:min-h-[420px]"
            initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }}
            animate={introDone ? { clipPath: "inset(0% 0 0 0)" } : undefined}
            transition={{ duration: 1.3, ease: EASE, delay: 0.15 }}
          >
            <motion.div className="absolute inset-0" style={{ y: photoY, scale: photoScale }}>
              <Image
                src={photo}
                alt="Abin KJ, full stack developer from Thrissur, Kerala"
                fill
                priority
                sizes="(min-width: 768px) 35vw, 100vw"
                className="object-cover object-[center_20%]"
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <motion.h1 style={{ y: nameY }} className="relative mt-6 select-none pb-6 md:mt-8 md:pb-8" aria-label="Abin KJ, Full Stack Developer">
        <MaskText
          wait
          by="char"
          delay={0.05}
          stagger={0.05}
          text="ABIN KJ"
          className="display block whitespace-nowrap -ml-[0.04em] text-[18.2vw] md:text-[19.1vw]"
        />
        <span className="sr-only">Full Stack Developer</span>
      </motion.h1>
    </section>
  );
}
