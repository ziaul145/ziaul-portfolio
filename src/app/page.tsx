import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Glance } from "@/components/sections/Glance";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <Glance />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Contact />
    </main>
  );
}
