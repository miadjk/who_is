"use client";

import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Briefcase, Facebook, Github, Mail } from "lucide-react";
import { contact } from "@/data/portfolio";
import { Butterfly } from "./Butterfly";

const socials = [
  { label: contact.githubLabel, href: contact.github, icon: <Github size={16} /> },
  { label: contact.facebookLabel, href: contact.facebook, icon: <Facebook size={16} /> },
  { label: contact.indeedLabel, href: contact.indeed, icon: <Briefcase size={16} /> },
];

export function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer id="contact" className="relative scroll-mt-20 overflow-hidden pt-20 sm:pt-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-center text-white dark:bg-darkcard sm:px-14 sm:py-20"
        >
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute -top-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-deeppurple/40 blur-[90px]" />
          </div>
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-[10%] top-10 hidden sm:block"
            animate={{ y: [0, -10, 0], rotate: [-10, 0, -10] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Butterfly flap className="h-9 w-9" />
          </motion.div>

          <p className="relative font-serif text-[20px] italic text-lavender">Got a project in mind?</p>
          <h2 className="relative mx-auto mt-3 max-w-[16ch] text-[clamp(2.2rem,6vw,4.2rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Let&apos;s build something <em className="font-serif font-normal italic text-lavender">together.</em>
          </h2>
          <p className="relative mx-auto mt-5 max-w-[46ch] text-[16px] leading-[1.7] text-white/75">
            A website, a system, or just an idea you&apos;re not sure about yet. Send me a message and
            I&apos;ll get back to you, usually within a day.
          </p>

          <motion.a
            href={contact.emailHref}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="group relative mt-9 inline-flex max-w-full items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-ink transition-colors duration-300 hover:bg-lavender"
          >
            <Mail size={17} />
            <span className="truncate">{contact.email}</span>
            <ArrowUpRight size={16} className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </motion.a>

          <ul className="relative mt-8 flex flex-wrap justify-center gap-2.5">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[13.5px] font-medium text-white/85 transition-colors duration-300 hover:border-lavender hover:text-lavender"
                >
                  {s.icon}
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="flex flex-col items-center justify-between gap-4 py-8 text-[13.5px] text-[#6d6484] dark:text-[#a99acb] sm:flex-row">
          <p>© 2026 Camille B. Atibagos</p>
          <p>
            Designed &amp; built by Cho, <span className="font-serif italic text-pinkpurple">with a lot of coffee.</span>
          </p>
          <button
            onClick={toTop}
            className="group inline-flex items-center gap-2 rounded-full border border-deeppurple/20 px-4 py-2 transition-colors hover:border-ink hover:bg-ink hover:text-white dark:hover:border-lavender dark:hover:bg-lavender dark:hover:text-ink"
            aria-label="Back to top"
          >
            Back to top
            <ArrowUp size={15} className="transition-transform duration-300 group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  );
}
