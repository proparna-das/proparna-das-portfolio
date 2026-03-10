"use client";
import { Playfair_Display, Special_Elite } from "next/font/google";
import Contact from "@/components/Contact";
import Masthead from "@/components/Masthead";
import Image from "next/image";
import Link from "next/link";

const playfair = Playfair_Display({ subsets: ["latin"] });
const specialElite = Special_Elite({ subsets: ["latin"], weight: ["400"] });

function MangaDivider() {
  return (
    <div className="relative w-full h-16 border-y-4 border-black overflow-hidden">
      {/* speed lines */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "repeating-linear-gradient(-75deg, black 0px, black 2px, transparent 2px, transparent 12px)",
          opacity: 0.15,
        }}
      />

      {/* center text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="bg-white px-6 py-1 text-sm font-black tracking-widest border-2 border-black shadow-[3px_3px_0px_black]">
          NEXT PANEL
        </span>
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <main className="flex flex-col min-h-screen bg-[#ffffffff]">
      <Masthead />
      <section className="w-full min-h-screen  py-10 px-4 md:px-10">
        <div className="max-w-7xl mx-auto">
          {/* Grid */}

          {/* Section Header */}
          <div className="mb-6">
            <div className="flex items-center mb-1">
              <h2
                className={`text-5xl md:text-7xl font-black text-black uppercase leading-none tracking-tight pr-4 ${playfair.className}`}
              >
                PROJECTS
              </h2>
              <div
                className="flex-1 h-[30px] md:h-[40px]"
                style={{
                  background:
                    "radial-gradient(circle, #000 1.5px, transparent 1.5px)",
                  backgroundSize: "6px 6px",
                  maskImage:
                    "linear-gradient(to right, transparent 0%, black 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, black 100%)",
                }}
              />
            </div>
            <p
              className={`text-sm md:text-base font-black uppercase tracking-widest text-black border-l-4 border-black pl-3 ${specialElite.className}`}
            >
              CHAPTER 2 — THE BUILDS THAT SURVIVED PRODUCTION
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ProjectCard
              image="/manga-hero.png"
              href="/projects/nomadquest"
              className="md:col-span-2 h-[580px]"
            />
          </div>

          <MangaDivider />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <ProjectCard
              image="/image/panel-1.png"
              href="/projects/aime"
              className="h-[380px]"
            />
            <ProjectCard
              image="/image/panel-1.png"
              href="/projects/twindesk"
              className="h-[260px]"
            />
          </div>

          <MangaDivider />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <ProjectCard
              image="/image/panel-1.png"
              href="/projects/toyosupport"
              className="md:col-span-2 h-[300px]"
            />
          </div>

          <MangaDivider />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <ProjectCard
              image="/image/panel-1.png"
              href="/projects/ekovis"
              className="h-[260px]"
            />
            <ProjectCard
              image="/image/panel-1.png"
              href="/projects/cybervault"
              className="h-[260px]"
            />
          </div>
        </div>
      </section>
      <Contact />
    </main>
  );
}

type Props = {
  image: string;
  href: string;
  className?: string;
};

function ProjectCard({ image, href, className }: Props) {
  return (
    <div
      className={`relative border-4 border-black overflow-hidden bg-white ${className}`}
    >
      <Image src={image} alt="" fill className="object-cover" />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

      {/* Button */}
      <Link
        href={href}
        className="absolute bottom-5 right-5 bg-white text-black px-5 py-2 
        text-sm font-bold tracking-wider uppercase
        border-[3px] border-black 
        shadow-[4px_4px_0px_black]
        hover:translate-x-[1px] hover:translate-y-[1px] 
        hover:shadow-[2px_2px_0px_black]
        transition-all"
      >
        VIEW PROJECT
      </Link>
    </div>
  );
}
