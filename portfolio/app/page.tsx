import Masthead from "@/components/Masthead";
import HeroSection from "@/components/HeroSection";
import About from "@/components/About";
import SkillsAndProjects from "@/components/SkillsAndProjects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-[#ffffffff]">
      <Masthead />
      <HeroSection />
      <About />
      <SkillsAndProjects />
      <Experience />
      <Contact />
    </main>
  );
}
