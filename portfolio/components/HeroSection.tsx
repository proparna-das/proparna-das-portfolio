"use client";

import { useRef } from "react";
import Image from "next/image";
import { Playfair_Display, Special_Elite } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const specialElite = Special_Elite({
  subsets: ["latin"],
  weight: "400",
});

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <section
      className="w-full min-h-[20vh] pt-8 pb-16 px-4 md:px-8 flex flex-col items-center justify-center font-sans overflow-hidden"
      style={{ backgroundColor: "#ffffffff" }}
    >
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-block;
          white-space: nowrap;
          animation: marquee 20s linear infinite;
        }
      `}</style>

      {/* Main Manga Panel Container */}
      <div
        className="group w-full max-w-7xl mx-auto bg-white flex flex-col md:flex-row items-stretch relative z-10 cursor-default"
        onMouseEnter={() => videoRef.current?.play()}
        onMouseLeave={() => {
          if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
          }
        }}
      >
        {/* ================= LEFT COLUMN ================= */}
        <div className="relative w-full md:flex-1 flex items-center justify-center bg-white">
          <img
            src="/manga-hero.png"
            alt="Proparna Manga Illustration"
            className="w-full h-full object-contain border-[4px] border-black transition-opacity duration-300 group-hover:opacity-0"
          />
          <video
            ref={videoRef}
            src="/videos/banner.mp4"
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover border-[4px] border-black opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </div>

        {/* ================= RIGHT COLUMN ================= */}
        <div className="w-full md:flex-1 p-6 md:p-10 flex flex-col justify-center relative bg-white border-[4px] border-black">
          <h2
            className={`text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-black uppercase leading-[0.85] tracking-tighter ${playfair.className}`}
          >
            Proparna Das
          </h2>

          {/* Subheading */}
          <h3 className="text-base md:text-xl font-black text-black mt-3 uppercase tracking-widest border-b-[4px] border-black pb-3">
            Full Stack Engineer &amp; CTO
          </h3>

          {/* Body Text */}
          <p
            className={`mt-4 text-black text-sm md:text-base leading-relaxed font-bold ${specialElite.className}`}
          >
            8+ years building production-grade systems across React, Next.js,
            Node.js, Laravel, Flutter and AWS. Now integrating AI into
            everything I build.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="#projects"
              className="bg-black text-white text-center font-black uppercase text-xs md:text-sm tracking-[0.15em] py-3 px-6 border-[3px] border-black rounded-none hover:bg-white hover:text-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="bg-white text-black text-center font-black uppercase text-xs md:text-sm tracking-[0.15em] py-3 px-6 border-[3px] border-black rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white transition-all hover:shadow-none"
            >
              Hire Me Now
            </a>
          </div>

          <div
            className={`absolute bottom-3 right-5 text-black font-bold text-xs tracking-widest uppercase ${specialElite.className}`}
          >
            Est. 2018
          </div>
        </div>
      </div>

      {/* Breaking News Ticker */}
      <div className="w-full max-w-7xl mx-auto mt-6 border-[4px] border-black bg-black text-white py-2 overflow-hidden relative">
        <div className="flex whitespace-nowrap animate-marquee">
          <p className="font-bold text-sm md:text-base tracking-widest uppercase inline-block font-sans px-4">
            BREAKING: Local Developer Ships Feature Without Breaking Production
            ★ React App Achieves 100% Lighthouse Score ★ Laravel API Survives
            Monday Morning Traffic ★
          </p>
          <p className="font-bold text-sm md:text-base tracking-widest uppercase inline-block font-sans px-4">
            BREAKING: Local Developer Ships Feature Without Breaking Production
            ★ React App Achieves 100% Lighthouse Score ★ Laravel API Survives
            Monday Morning Traffic ★
          </p>
        </div>
      </div>
    </section>
  );
}
