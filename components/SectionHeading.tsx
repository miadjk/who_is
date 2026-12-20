"use client";

import { motion } from "framer-motion";

/** Serif italic accent used inside headings, e.g. <Accent>eye.</Accent> */
export function Accent({ children }: { children: React.ReactNode }) {
  return <em className="font-serif font-normal italic text-deeppurple dark:text-lavender">{children}</em>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  number,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  /** small editorial index, e.g. "02" */
  number?: string;
}) {
  const centered = align === "center";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}
    >
      <p
        className={`flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.24em] text-deeppurple dark:text-lavender ${
          centered ? "justify-center" : ""
        }`}
      >
        {number && <span className="font-serif text-[15px] normal-case italic tracking-normal text-pinkpurple">{number}</span>}
        <span className="h-px w-8 bg-current opacity-50" aria-hidden />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-[clamp(2rem,4.6vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-ink dark:text-[#fbf7ff]">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-[16px] leading-[1.7] text-muted dark:text-[#c9bede] sm:text-[17px]">{description}</p>
      ) : null}
    </motion.div>
  );
}
