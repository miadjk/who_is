"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Lock, Sparkles } from "lucide-react";
import { SectionHeading, Accent } from "./SectionHeading";
import { projects, type Project } from "@/data/portfolio";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  // an image already in cache can finish loading before hydration attaches onLoad
  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true);
  }, []);

  return (
    <motion.article
      data-cursor="view"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: (index % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group flex w-full flex-col overflow-hidden rounded-[1.75rem] border border-deeppurple/12 bg-white shadow-sm transition-[box-shadow,transform] duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(136,102,222,0.45)] dark:bg-darkcard"
    >
      {/* screenshot on a soft tinted mat */}
      <div className="relative overflow-hidden px-4 pb-4 pt-12 sm:px-5 sm:pb-5" style={{ backgroundColor: `${project.accent}1f` }}>
        <div className="overflow-hidden rounded-xl shadow-card ring-1 ring-black/5">
          <img
            ref={imgRef}
            src={project.image}
            alt={`${project.name} — ${project.title}`}
            loading="lazy"
            draggable={false}
            onLoad={() => setLoaded(true)}
            className={`block aspect-[23/10] w-full object-cover object-left-top transition-[transform,opacity] duration-700 ease-out group-hover:scale-[1.04] ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
        <span className="absolute left-4 top-4 font-serif text-[17px] italic text-ink/70 dark:text-white/70 sm:left-5">
          {project.number}
        </span>
        {project.year && (
          <span className="absolute right-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold dark:bg-black/50 sm:right-5">
            {project.year}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: project.accent }}>
          {project.category}
        </p>
        <h3 className="mt-2 text-[24px] font-semibold leading-tight tracking-[-0.02em] text-ink dark:text-[#fbf7ff]">
          {project.name}
        </h3>
        <p className="mt-1 font-serif text-[17px] italic text-[#5b5170] dark:text-[#c9bede]">{project.title}</p>
        <p className="mt-4 text-[15px] leading-[1.7] text-muted dark:text-[#c9bede]">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tags">
          {project.tags.map((t) => (
            <li key={t} className="rounded-full border border-deeppurple/15 px-2.5 py-0.5 text-[12px]">
              {t}
            </li>
          ))}
        </ul>
        {project.customizable && (
          <p className="mt-5 flex items-start gap-2 rounded-2xl bg-blush px-4 py-3 text-[13.5px] leading-relaxed text-[#4a4160] dark:bg-white/5 dark:text-[#d9cdf2]">
            <Sparkles size={15} className="mt-0.5 shrink-0 text-pinkpurple" />
            <span>
              <strong className="font-semibold text-ink dark:text-white">Available to customize.</strong> I can adapt this
              design for your own business: your name, products, and colors.
            </span>
          </p>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 pt-6">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} live (opens in a new tab)`}
              className="group/link inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-white transition-colors duration-300 hover:bg-deeppurple dark:bg-lavender dark:text-ink dark:hover:bg-white"
            >
              Visit live site
              <ArrowUpRight size={14} className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
            </a>
          ) : (
            <p className="inline-flex items-center gap-1.5 text-[13px] text-[#6d6484] dark:text-[#a99acb]">
              <Lock size={13} /> Private — happy to show a demo
            </p>
          )}
          {project.customizable && (
            <a
              href="#contact"
              className="text-[13px] font-semibold text-deeppurple underline-offset-4 hover:underline dark:text-lavender"
            >
              Ask about customizing
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          number="03"
          eyebrow="Selected work"
          title={
            <>
              Work with <Accent>heart.</Accent>
            </>
          }
          description="A few things I've built for schools, clients, and myself. Most are private, so you'll see screenshots instead of live links, but I'm happy to walk you through a demo."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((p, i) => {
            // an odd last card sits centered instead of hanging on the left
            const lone = i === projects.length - 1 && projects.length % 2 === 1;
            return (
              <div key={p.id} className={`flex ${lone ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)]" : ""}`}>
                <ProjectCard project={p} index={i} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
