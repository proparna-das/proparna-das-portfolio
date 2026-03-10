"use client";

import { Playfair_Display, Special_Elite } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const specialElite = Special_Elite({
  subsets: ["latin"],
  weight: ["400"],
});

const experiences = [
  {
    year: "2018",
    title: "FULL STACK DEVELOPER\nCONCEPTEUR TECHNOLOGIES",
    description:
      "Started career building production web applications with Laravel, React, PHP and WordPress. Delivered real client projects from day one.",
  },
  {
    year: "2023",
    title: "SENIOR FULL STACK\nCONCEPTEUR TECHNOLOGIES",
    description:
      "Led development of 10+ production systems including Thinkerslane, Filmmyrush, CoachHire4u and Wrubens. Architected solutions across React, Next.js, Laravel and Node.js.",
  },
  {
    year: "2023",
    title: "REACT NATIVE DEVELOPER\nRETAILBOX SWEDEN AB",
    description:
      "Remote role for a Swedish retail tech company. Built cross-platform mobile applications using React Native.",
  },
  {
    year: "2025",
    title: "CTO & FREELANCER\nCONCEPTEUR + BRAINIUM",
    description:
      "Promoted to CTO at Concepteur. Simultaneously freelancing at Brainium — built NomadQuest, AIME, Twindesk and ToyoSupport with AI integration using Ollama, OpenRouter and AWS.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="w-full bg-[#ffffff] py-8 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="mb-2">
          <div className="flex items-center mb-1 pr-4">
            <h2
              className={`text-5xl md:text-6xl lg:text-7xl font-black text-black uppercase leading-none tracking-tight bg-white pr-4 relative z-10 ${playfair.className}`}
            >
              EXPERIENCE
            </h2>
            <div 
              className="flex-1 h-[30px] md:h-[40px]" 
              style={{
                background: "radial-gradient(circle, #000 1.5px, transparent 1.5px)",
                backgroundSize: "6px 6px",
                maskImage: "linear-gradient(to right, transparent 0%, black 100%)",
                WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 100%)"
              }}
            ></div>
          </div>
          <p
            className={`text-2xl md:text-3xl font-black text-black uppercase leading-none tracking-tight ${playfair.className}`}
          >
            ARCHIVE
          </p>
        </div>

        {/* Halftone-style top border */}
        <div className="relative mb-6">
          <div className="border-b-[4px] border-black w-full"></div>
          <div
            className="w-full h-[12px] mt-[2px]"
            style={{
              background:
                "radial-gradient(circle, #000 1px, transparent 1px)",
              backgroundSize: "4px 4px",
            }}
          ></div>
        </div>

        {/* Experience Timeline Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-[3px] border-black">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className={`p-4 md:p-5 ${
                idx < experiences.length - 1
                  ? "border-b-[2px] sm:border-b-0 sm:border-r-[2px] border-black"
                  : ""
              }`}
            >
              {/* Year Badge */}
              <h3
                className={`text-2xl md:text-3xl font-black text-black leading-none mb-2 ${playfair.className}`}
              >
                {exp.year}
              </h3>

              {/* Title */}
              <h4
                className={`text-sm md:text-[15px] font-black text-black uppercase leading-tight mb-3 whitespace-pre-line ${playfair.className}`}
              >
                {exp.title}
              </h4>

              {/* Description */}
              <p
                className={`text-[11px] md:text-xs leading-relaxed text-black font-bold ${specialElite.className}`}
              >
                {exp.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom halftone border */}
        <div className="relative mt-0">
          <div
            className="w-full h-[12px]"
            style={{
              background:
                "radial-gradient(circle, #000 1px, transparent 1px)",
              backgroundSize: "4px 4px",
            }}
          ></div>
          <div className="border-b-[4px] border-black w-full mt-[2px]"></div>
        </div>

        {/* "TO BE CONTINUED..." text */}
        <div className="flex justify-end mt-3">
          <p
            className={`text-base md:text-lg font-black text-black italic uppercase tracking-wide ${specialElite.className}`}
          >
            TO BE CONTINUED...
          </p>
        </div>
      </div>
    </section>
  );
}
