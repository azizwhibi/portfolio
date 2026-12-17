import { Navigation } from "@/components/sections/Navigation";
import { Hero } from "@/components/sections/Hero";
import { Figures } from "@/components/sections/Figures";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Journey } from "@/components/sections/Journey";
import { CICD } from "@/components/sections/CICD";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Chatbot } from "@/components/chatbot/Chatbot";
import { loadProjects } from "@/lib/markdown-loader";

// Server-side markdown loading
export default async function Home() {
  const projects = loadProjects();

  return (
    <>
      <Navigation />
      <main id="main">
        <Hero />
        <Figures />
        <About />
        <Skills projects={projects} />
        <Projects initialProjects={projects} />
        <Journey />
        <CICD />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}
