"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  Ear,
  Handshake,
  MessagesSquare,
  Puzzle,
  ScanSearch,
  ShieldCheck,
  Sparkle,
  Sprout,
} from "lucide-react";
import { SectionHeading, Accent } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { qualities, type Quality } from "@/data/portfolio";

const icons: Record<Quality["icon"], React.ReactNode> = {
  chat: <MessagesSquare size={19} strokeWidth={1.6} />,
  check: <ShieldCheck size={19} strokeWidth={1.6} />,
  clock: <CalendarCheck size={19} strokeWidth={1.6} />,
  ear: <Ear size={19} strokeWidth={1.6} />,
  puzzle: <Puzzle size={19} strokeWidth={1.6} />,
  handshake: <Handshake size={19} strokeWidth={1.6} />,
  search: <ScanSearch size={19} strokeWidth={1.6} />,
  sprout: <Sprout size={19} strokeWidth={1.6} />,
};

export function WhyWorkWithMe() {
  return (
    <section id="why-me" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* left: the short version (sticks while the cards scroll on desktop) */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            number="05"
            eyebrow="Why work with me?"
            title={
              <>
                What you can <Accent>expect from me.</Accent>
              </>
            }
          />
          <Reveal delay={0.15}>
            <blockquote className="mt-8 rounded-[1.5rem] bg-blush p-6 dark:bg-white/5 sm:p-7">
              <p className="font-serif text-[22px] italic leading-[1.45] text-ink dark:text-white">
                &ldquo;The short version: I talk to you, I show up, and I finish what I start.&rdquo;
              </p>
              <footer className="mt-4 text-[13px] text-[#6d6484] dark:text-[#b9abd8]">— Cho</footer>
            </blockquote>
            <a
              href="#contact"
              className="group mt-7 inline-flex items-center gap-2 text-[15px] font-semibold text-deeppurple dark:text-lavender"
            >
              <span className="link-underline">Tell me about your project</span>
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        {/* right: qualities */}
        <ol className="grid gap-4 sm:grid-cols-2">
          {qualities.map((q, i) => (
            <motion.li
              key={q.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-[1.4rem] border border-deeppurple/12 bg-white p-6 transition-colors duration-300 hover:border-lavender hover:bg-[#fff7fc] dark:bg-darkcard dark:hover:bg-[#261c40]"
            >
              <div className="flex items-start justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-blush text-deeppurple transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:rotate-[-6deg] dark:bg-white/10 dark:text-lavender">
                  {icons[q.icon]}
                </span>
                <span className="font-serif text-[15px] italic text-[#b6a9cf]">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.01em]">{q.title}</h3>
              <p className="mt-2 text-[14.5px] leading-[1.7] text-muted dark:text-[#c9bede]">{q.text}</p>
              {/* tiny sparkle that blooms on hover */}
              <Sparkle
                size={16}
                aria-hidden
                className="absolute bottom-5 right-5 scale-0 text-pinkpurple opacity-0 transition-all duration-500 group-hover:rotate-90 group-hover:scale-100 group-hover:opacity-100"
              />
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
