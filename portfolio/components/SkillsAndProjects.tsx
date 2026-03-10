"use client";

import { Playfair_Display, Special_Elite } from "next/font/google";
import Image from "next/image";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const specialElite = Special_Elite({
  subsets: ["latin"],
  weight: ["400"],
});

export default function SkillsAndProjects() {
  return (
    <section id="skills" className="w-full bg-[#ffffff] py-8 md:py-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Main 2-column Layout container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-4 lg:gap-8">
          {/* ========================================= */}
          {/* LEFT COLUMN — SKILLS                      */}
          {/* ========================================= */}
          <div className="flex flex-col">
            {/* Skills Header */}
            <h2
              className={`text-4xl md:text-5xl font-black text-black uppercase leading-none pb-2 ${playfair.className}`}
            >
              SKILLS
            </h2>
            <div className="border-b-[1px] border-black w-full mb-1"></div>
            <div className="border-b-[4px] border-black w-full mb-2"></div>

            {/* Sub-Headline */}
            <h3
              className={`text-3xl md:text-4xl lg:text-[40px] font-black text-black uppercase leading-none tracking-tight py-2 ${playfair.className}`}
            >
              DEVELOPER ARSENAL EXPOSED
            </h3>
            <div className="border-b-[4px] border-black w-full mb-4"></div>

            {/* Inner Content Grid */}
            <div className="flex flex-row relative min-h-[400px]">
              {/* Left Side: 2 lists */}
              <div className="w-[50%] md:w-[55%] flex flex-row pr-2 lg:pr-4 pt-2">
                <ul
                  className={`flex-1 list-none space-y-3 text-xs md:text-sm font-bold text-black ${specialElite.className}`}
                >
                  <li>• React / Next.js</li>
                  <li>• Angular</li>
                  <li>• Vue.js</li>
                  <li>• Node.js / NestJS</li>
                  <li>• PHP / Laravel</li>
                  <li>• Symfony</li>
                  <li>• Flutter</li>
                </ul>
                <div className="border-l-[1px] border-black mx-2 lg:mx-4 shrink-0"></div>
                <ul
                  className={`flex-1 list-none space-y-3 text-xs md:text-sm font-bold text-black ${specialElite.className}`}
                >
                  <li>• TypeScript</li>
                  <li>• MySQL</li>
                  <li>• MongoDB</li>
                  <li>• AWS</li>
                  <li>• Azure</li>
                  <li>• Docker</li>
                  <li>• ...and more</li>
                </ul>
              </div>

              {/* Right Side: Manga Face */}
              <div className="w-[50%] md:w-[45%] border-[3px] border-black relative bg-white ml-2 rounded-[2px] z-10 flex flex-col pt-[100%] h-0 lg:h-auto lg:pt-0">
                <Image
                  src="/image/omg.png"
                  alt="Manga Face Surprised"
                  fill
                  className="object-cover object-top"
                />

                {/* Spiky Speech Bubble SVG */}
                <div className="absolute -bottom-8 -left-12 md:-bottom-12 md:-left-16 lg:-bottom-16 lg:-left-24 z-30 w-[200px] h-[140px] md:w-[260px] md:h-[180px] flex items-center justify-center pointer-events-none drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 200 130"
                    className="absolute inset-0 w-full h-full"
                  >
                    <polygon
                      points="80,10 100,25 130,5 140,25 170,10 165,35 190,40 175,60 195,80 170,95 180,110 150,105 130,125 110,110 80,125 70,105 40,120, 40,85 10,95 25,70 5,50 35,40 25,15 55,25"
                      fill="white"
                      stroke="black"
                      strokeWidth="5"
                      strokeLinejoin="miter"
                    />
                  </svg>
                  <p
                    className={`relative z-10 text-[17px] md:text-[22px] font-black italic text-black leading-tight text-center px-4 md:px-6 ${playfair.className}`}
                    style={{ transform: "rotate(-4deg)" }}
                  >
                    HE KNOWS
                    <br />
                    ALL THIS?!
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ========================================= */}
          {/* RIGHT COLUMN — PROJECTS                   */}
          {/* ========================================= */}
          <div className="flex flex-col">
            {/* Projects Header */}
            <h2
              className={`text-4xl md:text-5xl font-black text-black uppercase leading-none pb-2 ${playfair.className}`}
            >
              PROJECTS
            </h2>
            <div className="border-b-[1px] border-black w-full mb-1"></div>
            <div className="border-b-[4px] border-black w-full mb-4"></div>

            <div className="flex flex-col h-full border-[3px] border-black rounded-[2px] bg-white">
              {/* Article 1 */}
              <article className="p-4 md:p-5 lg:p-6 border-b-[2px] border-black relative">
                <h3
                  className={`text-xl md:text-[22px] lg:text-2xl font-black text-black uppercase leading-[1.1] mb-3 ${playfair.className}`}
                >
                  LOCAL DEVELOPER BUILDS AI TRAVEL
                  <br />
                  PLATFORM SOLO IN RECORD TIME
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 mt-3">
                  <p
                    className={`text-sm md:text-[13px] lg:text-sm leading-relaxed text-black font-bold ${specialElite.className}`}
                  >
                    NomadQuest is an AI travel companion that generates
                    personalized itineraries. Built solo with Next.js, OpenAI,
                    and deployed on AWS.
                  </p>
                  <p
                    className={`text-sm md:text-[13px] lg:text-sm leading-relaxed text-black font-bold ${specialElite.className}`}
                  >
                    Features real-time flight data, hotel recommendations, and
                    multi-city trip planning. Achieved 100% Lighthouse
                    performance score.
                  </p>
                </div>
              </article>

              {/* Article 2 */}
              <article className="p-4 md:p-5 lg:p-6 border-b-[2px] border-black relative">
                <h3
                  className={`text-lg md:text-xl lg:text-2xl font-black text-black uppercase leading-[1.1] mb-2 ${playfair.className}`}
                >
                  ENGINEER SHIPS AI TEACHING PLATFORM,
                  <br />
                  STUDENTS REJOICE
                </h3>
                <p
                  className={`text-sm md:text-[13px] lg:text-sm leading-relaxed text-black font-bold mt-2 ${specialElite.className}`}
                >
                  Adaptive learning platform using AI to personalize curriculum
                  for students worldwide.
                </p>
              </article>

              {/* Article 3 */}
              <article className="p-4 md:p-5 lg:p-6 flex flex-row gap-4 relative flex-1">
                <div className="flex-1 pr-2">
                  <h3
                    className={`text-lg md:text-xl lg:text-[22px] font-black text-black uppercase leading-[1.1] mb-2 ${playfair.className}`}
                  >
                    3D VIEWER STUNS CLIENTS, DEVELOPER STILL DEBUGGING
                  </h3>
                  <p
                    className={`text-sm md:text-[13px] lg:text-sm leading-relaxed text-black font-bold mt-2 ${specialElite.className}`}
                  >
                    Built a real-time 3D product visualization tool for
                    e-commerce using Three.js and WebGL.
                  </p>
                </div>

                {/* Right side Manga aspect */}
                <div className="w-[100px] md:w-[120px] lg:w-[140px] border-[3px] border-black bg-white relative overflow-hidden self-stretch shrink-0 rounded-[2px]">
                  <Image
                    src="/image/bug.png" // Fallback generic or we could just use a placeholder
                    alt="Engineer"
                    fill
                    className="object-cover object-top filter grayscale"
                  />
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
