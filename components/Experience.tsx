"use client";

import { motion } from "framer-motion";
import { SectionHeading, Accent } from "./SectionHeading";
import { experience } from "@/data/portfolio";

function ToolPill({ label, index }: { label: string; index: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: 0.2 + index * 0.05 }}
      className="rounded-full border border-deeppurple/15 px-3 py-1 text-[12.5px] transition-colors duration-200 hover:border-pinkpurple hover:bg-blush dark:hover:bg-white/10"
    >
      {label}
    </motion.span>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 scroll-mt-20 bg-offwhite/70 dark:bg-white/[0.02] border-y border-deeppurple/10">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading
          number="04"
          eyebrow="Experience"
          title={
            <>
              Growing, <Accent>project by project.</Accent>
            </>
          }
          description="School, research, and client work. Each project taught me something the last one didn't."
        />

        <div className="relative mt-12 pl-8">
          {/* timeline line */}
          <motion.span
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top" }}
            className="absolute left-[11px] top-2 bottom-2 w-[2px] rounded-full bg-gradient-to-b from-lavender to-deeppurple/40"
            aria-hidden
          />

          <div className="space-y-8">
            {experience.map((item) => (
              <motion.article
                key={item.year + item.role}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55 }}
                className="relative rounded-[1.5rem] border border-deeppurple/12 bg-white dark:bg-darkcard p-6 sm:p-7 shadow-sm hover:shadow-card hover:-translate-y-0.5 transition-all duration-300"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15, type: "spring", stiffness: 300, damping: 18 }}
                  className="absolute -left-8 top-7 h-[22px] w-[22px] -translate-x-[1px] rounded-full border-[3px] border-white dark:border-[#140f22] bg-pinkpurple shadow"
                  aria-hidden
                />

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4 }}
                  className="font-serif text-[19px] italic text-pinkpurple"
                >
                  {item.year}
                </motion.p>

                <motion.h3
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: 0.08 }}
                  className="mt-1 text-[18px] font-semibold tracking-[-0.01em]"
                >
                  {item.role}
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: 0.16 }}
                  className="mt-2 text-[14.5px] leading-relaxed text-[#5b5170] dark:text-[#c9bede]"
                >
                  {item.description}
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: 0.24 }}
                  className="mt-4 text-[11px] font-semibold tracking-[0.2em] uppercase text-deeppurple/70 dark:text-lavender/70"
                >
                  Tools used
                </motion.p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {item.tools.map((t, ti) => (
                    <ToolPill key={t} label={t} index={ti} />
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
