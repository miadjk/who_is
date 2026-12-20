import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { WhyWorkWithMe } from "@/components/WhyWorkWithMe";
import { LifeOutsideCode } from "@/components/LifeOutsideCode";
import { Footer } from "@/components/Footer";
import { FlowerChatButton } from "@/components/FlowerChatButton";
import { CustomCursor } from "@/components/CustomCursor";

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-deeppurple focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Projects />
        <Experience />
        <WhyWorkWithMe />
        <LifeOutsideCode />
      </main>
      <Footer />
      <FlowerChatButton />
      <CustomCursor />
    </>
  );
}
