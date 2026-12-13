"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MaskText } from "./motion";

function ProjectCard({ project, index, total }) {
  const href = project.demo || project.source;
  const showSource = project.source && project.source !== project.demo;
  return (
    <article className="group w-full shrink-0 lg:w-[min(58vw,calc((100svh-330px)*1.6))]">
      <a href={href} target="_blank" rel="noopener" data-cursor="Visit" className="block" aria-label={`Open ${project.title}`}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-bg-2">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title}, ${project.kind.toLowerCase()} by Abin KJ`}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover object-top transition duration-[1.2s] [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.04]"
            />
          ) : (
            <div className="display grid size-full place-items-center text-[8vw] text-dim">{project.title}</div>
          )}
        </div>
      </a>
      <div className="mt-5 grid gap-4 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-mono text-xs text-dim">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} · {project.kind}
          </p>
          <h3 className="mt-2 text-3xl font-medium tracking-tight md:text-4xl">{project.title}</h3>
        </div>
        <div className="md:col-span-7">
          <p className="leading-relaxed text-fg-2">{project.blurb}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            {project.tech.length > 0 && <span className="text-dim">{project.tech.join(" · ")}</span>}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener" className="link-line text-fg">
                Live site ↗
              </a>
            )}
            {showSource && (
              <a href={project.source} target="_blank" rel="noopener" className="link-line text-fg">
                Code ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

// On large screens the section pins and the cards scroll sideways.
export default function Work({ projects }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const reduce = useReducedMotion();
  const [dims, setDims] = useState({ distance: 0, vh: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const measure = () => {
      if (!mq.matches || reduce || !trackRef.current) return setDims({ distance: 0, vh: 0 });
      const distance = trackRef.current.scrollWidth - window.innerWidth;
      setDims({ distance: Math.max(distance, 0), vh: window.innerHeight });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    mq.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      mq.removeEventListener("change", measure);
    };
  }, [reduce]);

  const horizontal = dims.distance > 0;
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dims.distance]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative"
      style={horizontal ? { height: dims.distance + dims.vh } : undefined}
    >
      <div className={horizontal ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-28"}>
        <div className="mb-10 flex items-end justify-between gap-6 px-5 md:px-8 lg:mb-8">
          <MaskText as="h2" text="Selected work" className="display block text-[13vw] lg:text-[5vw]" />
          <p className="hidden pb-2 text-sm text-dim md:block">
            {projects.length} projects, all live{horizontal ? " · keep scrolling →" : ""}
          </p>
        </div>

        <motion.div
          ref={trackRef}
          style={horizontal ? { x } : undefined}
          className="flex w-full flex-col gap-24 px-5 md:px-8 lg:w-max lg:flex-row lg:gap-16"
        >
          {projects.map((p, i) => (
            <ProjectCard key={p.id || p.title} project={p} index={i} total={projects.length} />
          ))}
        </motion.div>

        {horizontal && (
          <div className="mx-8 mt-8 h-px bg-line">
            <motion.div className="h-px bg-fg" style={{ width: bar }} />
          </div>
        )}
      </div>
    </section>
  );
}
