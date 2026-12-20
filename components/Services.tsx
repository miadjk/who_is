"use client";

import { motion } from "framer-motion";
import { LayoutTemplate, MonitorSmartphone, Palette, PenLine } from "lucide-react";
import { SectionHeading, Accent } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { services, sideServices, toolbox } from "@/data/portfolio";

const icons: Record<string, React.ReactNode> = {
  websites: <LayoutTemplate size={20} strokeWidth={1.6} />,
  systems: <MonitorSmartphone size={20} strokeWidth={1.6} />,
  design: <Palette size={20} strokeWidth={1.6} />,
};

export function Services() {
  return (
    <section
      id="services"
      className="relative scroll-mt-20 border-y border-deeppurple/10 bg-offwhite/70 py-20 dark:bg-white/[0.02] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          number="02"
          eyebrow="What I can do"
          title={
            <>
              Things I can <Accent>help you with.</Accent>
            </>
          }
          description="Mostly websites and web systems. I also design the screens before I build them, and take on a few creative and academic tasks on the side."
        />

        {/* main offers */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.08} className="h-full">
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group flex h-full flex-col rounded-[1.6rem] border border-deeppurple/12 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-card dark:bg-darkcard sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-blush text-deeppurple transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 dark:bg-white/10 dark:text-lavender">
                    {icons[s.id]}
                  </span>
                  <span className="font-serif text-[15px] italic text-pinkpurple">{s.kicker}</span>
                </div>
                <h3 className="mt-6 text-[21px] font-semibold tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-2.5 text-[15px] leading-[1.7] text-muted dark:text-[#c9bede]">{s.description}</p>
                <ul className="mt-auto space-y-2 border-t border-deeppurple/10 pt-5 text-[14px]">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-pinkpurple" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            </Reveal>
          ))}
        </div>

        {/* toolbox + side services */}
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <Reveal className="h-full">
            <div className="h-full rounded-[1.6rem] border border-deeppurple/12 bg-white p-6 dark:bg-darkcard sm:p-7">
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.2em] text-deeppurple dark:text-lavender">
                Tools I work with
              </h3>
              <dl className="mt-5 space-y-4">
                {toolbox.map((g) => (
                  <div key={g.label} className="grid gap-2 sm:grid-cols-[130px_1fr] sm:items-baseline">
                    <dt className="font-serif text-[16px] italic text-[#6d6484] dark:text-[#b9abd8]">{g.label}</dt>
                    <dd className="flex flex-wrap gap-1.5">
                      {g.tools.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-deeppurple/15 px-3 py-1 text-[13px] transition-colors duration-200 hover:border-pinkpurple hover:bg-blush dark:hover:bg-white/10"
                        >
                          {t}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <div className="flex h-full flex-col rounded-[1.6rem] border border-dashed border-deeppurple/25 p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white text-pinkpurple dark:bg-white/10">
                  <PenLine size={18} strokeWidth={1.6} />
                </span>
                <div>
                  <p className="font-serif text-[14px] italic text-pinkpurple">On the side</p>
                  <h3 className="text-[18px] font-semibold tracking-[-0.01em]">{sideServices.title}</h3>
                </div>
              </div>
              <p className="mt-4 text-[14.5px] leading-[1.7] text-muted dark:text-[#c9bede]">{sideServices.description}</p>
              <p className="mt-auto pt-4 text-[13px] text-[#6d6484] dark:text-[#a99acb]">{sideServices.items.join(" · ")}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
