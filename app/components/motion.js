"use client";

import Lenis from "lenis";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore } from "react";

const finePointerQuery = "(pointer: fine)";
const subscribePointer = (cb) => {
  const mq = window.matchMedia(finePointerQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const useFinePointer = () =>
  useSyncExternalStore(subscribePointer, () => window.matchMedia(finePointerQuery).matches, () => false);

export const EASE = [0.16, 1, 0.3, 1];

/* ---------- intro state: page animations wait for the preloader ---------- */

const IntroContext = createContext(true);
export const useIntroDone = () => useContext(IntroContext);

let lenisInstance = null;
export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenisInstance) lenisInstance.scrollTo(el, { offset: 0, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export function Experience({ children }) {
  const reduce = useReducedMotion();
  const [introDone, setIntroDone] = useState(false);

  // Smooth scrolling (skipped for reduced motion).
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenisInstance = lenis;
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // In-page anchor links go through Lenis.
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href").slice(1);
      if (!id) return;
      e.preventDefault();
      scrollToId(id);
    };
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
      lenis.destroy();
      lenisInstance = null;
    };
  }, [reduce]);

  return (
    <IntroContext.Provider value={introDone}>
      <Preloader onDone={() => setIntroDone(true)} />
      <Cursor />
      {children}
    </IntroContext.Provider>
  );
}

/* ---------- preloader: a quick count-up, then the curtain lifts ---------- */

function Preloader({ onDone }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);
  const doneRef = useRef(onDone);

  useEffect(() => {
    const finish = () => {
      setVisible(false);
      doneRef.current();
    };
    const seen = sessionStorage.getItem("intro-seen");
    if (seen || reduce) {
      const id = setTimeout(finish, 50);
      return () => clearTimeout(id);
    }
    const start = performance.now();
    const total = 1300;
    let raf;
    let finished = false;
    const end = () => {
      if (finished) return;
      finished = true;
      sessionStorage.setItem("intro-seen", "1");
      setCount(100);
      setTimeout(finish, 180);
    };
    const tick = (now) => {
      const p = Math.min((now - start) / total, 1);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else end();
    };
    raf = requestAnimationFrame(tick);
    // Background tabs pause animation frames; never let the intro hang.
    const guard = setTimeout(end, total + 400);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(guard);
    };
  }, [reduce]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-fg p-5 text-bg md:p-8"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <div className="flex justify-between font-mono text-xs uppercase tracking-widest">
            <span>Abin KJ</span>
            <span>Portfolio</span>
          </div>
          <div className="flex items-end justify-between">
            <span className="display text-[22vw] leading-none md:text-[14vw]">{count}</span>
            <span className="mb-[2vw] font-mono text-xs uppercase tracking-widest">Loading</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- custom cursor (mouse/trackpad only) ---------- */

function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });
  const [label, setLabel] = useState("");
  const [hover, setHover] = useState(false);
  const enabled = useFinePointer();

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.add("has-cursor");
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e) => {
      const target = e.target.closest?.("[data-cursor], a, button");
      setLabel(target?.dataset?.cursor || "");
      setHover(Boolean(target));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      document.body.classList.remove("has-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  const size = label ? 88 : hover ? 44 : 12;
  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[90] grid place-items-center rounded-full bg-fg text-bg mix-blend-difference"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{ width: size, height: size }}
      transition={{ duration: 0.35, ease: EASE }}
      aria-hidden="true"
    >
      <AnimatePresence>
        {label && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="font-mono text-[11px] uppercase tracking-widest text-black"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ---------- small building blocks ---------- */

// Element drifts toward the pointer while hovered.
export function Magnetic({ children, strength = 0.35, className = "" }) {
  const ref = useRef(null);
  const x = useSpring(0, { stiffness: 200, damping: 15 });
  const y = useSpring(0, { stiffness: 200, damping: 15 });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={reset} style={{ x, y }} className={`inline-block ${className}`}>
      {children}
    </motion.div>
  );
}

// Lines/words slide up from behind a mask. The trigger sits on the outer
// element: the inner parts start clipped, so they can't be observed directly.
export function MaskText({ text, as = "span", className = "", delay = 0, stagger = 0.06, wait = false, by = "word" }) {
  const reduce = useReducedMotion();
  const introDone = useIntroDone();
  const parts = by === "char" ? Array.from(text) : text.split(" ");
  const Tag = motion[as] || motion.span;
  const trigger = wait
    ? { animate: introDone ? "show" : "hidden" }
    : { whileInView: "show", viewport: { once: true, margin: "-40px" } };
  const variants = {
    hidden: { y: "110%" },
    show: (i) => ({ y: "0%", transition: { duration: 0.9, ease: EASE, delay: delay + i * stagger } }),
  };

  return (
    <Tag className={className} aria-label={text} initial={reduce ? false : "hidden"} {...trigger}>
      {parts.map((part, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden="true">
          <motion.span className="inline-block" custom={i} variants={variants}>
            {part === " " ? "\u00A0" : part}
            {by === "word" && i < parts.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function FadeUp({ children, delay = 0, className = "", wait = false, as = "div" }) {
  const reduce = useReducedMotion();
  const introDone = useIntroDone();
  const Tag = motion[as] || motion.div;
  const ready = !wait || introDone;
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      {...(wait
        ? { animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 } }
        : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" } })}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}
