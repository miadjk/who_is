"use client";

import { SectionHeading, Accent } from "./SectionHeading";
import { FileExplorer } from "./FileExplorer";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
          <SectionHeading
            number="01"
            eyebrow="About me"
            title={
              <>
                A developer with a <Accent>designer&apos;s eye.</Accent>
              </>
            }
            description="Part builder, part planner of pretty things. I like systems that work properly and interfaces that feel personal."
          />
          <Reveal delay={0.2} className="hidden lg:block">
            <p className="max-w-[24ch] border-l-2 border-lavender pl-5 font-serif text-[20px] italic leading-snug text-[#4a4160] dark:text-[#d9cdf2]">
              &ldquo;If it works but feels confusing, it isn&apos;t done yet.&rdquo;
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="mt-12">
          <FileExplorer />
        </Reveal>
      </div>
    </section>
  );
}
