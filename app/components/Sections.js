"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useRef } from "react";
import { aboutText, facts, journey, skillGroups } from "@/lib/content";
import { FadeUp, MaskText } from "./motion";

/* ---------- marquee whose speed and direction follow your scrolling ---------- */

const wrap = (min, max, v) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

export function VelocityMarquee({ items }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(-1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = dir.current * 2 * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = 1;
    else if (f > 0) dir.current = -1;
    move += dir.current * move * f;
    baseX.set(baseX.get() + move);
  });

  const row = (hidden) => (
    <span className="flex shrink-0 items-center" aria-hidden={hidden}>
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="display px-6 text-[11vw] text-fg md:text-[7vw]">{item}</span>
          <span className="size-[1.6vw] rounded-full bg-dim" />
        </span>
      ))}
    </span>
  );

  return (
    <div className="overflow-hidden border-y border-line py-6 md:py-8" aria-label={`Technologies: ${items.join(", ")}`}>
      <motion.div className="flex w-max" style={{ x }}>
        {row(false)}
        {row(true)}
      </motion.div>
    </div>
  );
}

/* ---------- About: each word brightens as it scrolls into place ---------- */

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
}

export function About() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = aboutText.split(" ");

  return (
    <section id="about" className="px-5 py-28 md:px-8 md:py-40">
      <p className="mb-10 text-sm text-dim">About</p>
      <p ref={ref} className="max-w-5xl text-3xl font-medium leading-[1.15] tracking-tight md:text-5xl lg:text-6xl">
        {reduce
          ? aboutText
          : words.map((w, i) => (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                {w}
              </Word>
            ))}
      </p>

      <dl className="mt-20 grid gap-8 border-t border-line pt-8 md:grid-cols-3">
        {facts.map(([k, v], i) => (
          <FadeUp key={k} delay={i * 0.08}>
            <dt className="text-sm text-dim">{k}</dt>
            <dd className="mt-2 text-lg text-fg">{v}</dd>
          </FadeUp>
        ))}
      </dl>
    </section>
  );
}

/* ---------- Stack: big rows, the list slides in on hover ---------- */

export function Stack() {
  return (
    <section id="stack" className="px-5 py-28 md:px-8 md:py-40">
      <div className="mb-14 flex items-end justify-between gap-6">
        <MaskText as="h2" text="What I use" className="display block text-[13vw] md:text-[8vw]" />
        <p className="hidden max-w-xs text-right text-sm text-dim md:block">
          The tools I reach for on most projects. Hover a row to see the list.
        </p>
      </div>

      <ul className="border-t border-line">
        {skillGroups.map((g, i) => (
          <FadeUp as="li" key={g.name} delay={i * 0.05} className="group border-b border-line">
            <div className="relative grid gap-4 py-6 md:grid-cols-12 md:items-center md:py-8">
              <span className="font-mono text-xs text-dim md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-3xl font-medium tracking-tight transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-3 md:col-span-4 md:text-5xl">
                {g.name}
              </h3>
              <ul className="flex flex-wrap gap-x-5 gap-y-1 text-fg-2 md:col-span-7 md:justify-end">
                {g.items.map((item, j) => (
                  <li
                    key={item}
                    className="transition-all duration-500 [transition-timing-function:var(--ease-out-expo)] md:translate-y-2 md:opacity-40 md:group-hover:translate-y-0 md:group-hover:text-fg md:group-hover:opacity-100"
                    style={{ transitionDelay: `${j * 30}ms` }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Journey: a line that draws itself as you scroll ---------- */

export function Journey() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="journey" className="px-5 py-28 md:px-8 md:py-40">
      <MaskText as="h2" text="So far" className="display mb-16 block text-[13vw] md:text-[8vw]" />
      <div ref={ref} className="relative">
        <div className="absolute bottom-0 left-[7px] top-0 w-px bg-line md:left-[calc(25%+7px)]" />
        <motion.div
          className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-fg md:left-[calc(25%+7px)]"
          style={{ scaleY }}
        />
        <ol className="space-y-16">
          {journey.map((item) => (
            <li key={item.title} className="relative grid gap-3 pl-10 md:grid-cols-4 md:gap-0 md:pl-0">
              <p className="font-mono text-sm text-dim md:pr-10 md:text-right">{item.period}</p>
              <span className="absolute left-0 top-1.5 size-[15px] rounded-full border border-fg bg-bg md:left-1/4" />
              <FadeUp className="md:col-span-3 md:pl-14">
                <h3 className="text-2xl font-medium tracking-tight md:text-3xl">{item.title}</h3>
                <p className="mt-1 text-dim">{item.org}</p>
                <p className="mt-4 max-w-xl leading-relaxed text-fg-2">{item.body}</p>
              </FadeUp>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

