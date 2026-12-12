import Intro from "@/components/intro";
import Education from "@/components/education";
import About from "@/components/about";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import Experience from "@/components/experience";
import Contact from "@/components/contact";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col px-5">
      <Intro />
      <Education />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
    </main>
  );
}
