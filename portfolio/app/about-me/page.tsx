import Masthead from "@/components/Masthead";
import AboutMe from "@/components/AboutMe";
import Contact from "@/components/Contact";

export default function AboutMePage() {
  return (
    <main className="flex flex-col min-h-screen bg-[#ffffffff]">
      <Masthead />
      <AboutMe />
      <Contact />
    </main>
  );
}
