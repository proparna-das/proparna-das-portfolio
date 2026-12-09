"use client";

import { Playfair_Display, Special_Elite } from "next/font/google";
import { Github, Linkedin, Twitter, Mail, Phone } from "lucide-react";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const specialElite = Special_Elite({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "GitHub", url: "https://github.com/proparnadas", icon: Github },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/proparnadas",
      icon: Linkedin,
    },
    {
      name: "Twitter/X",
      url: "https://twitter.com/iamproparnadas",
      icon: Twitter,
    },
  ];

  return (
    <footer className="w-full bg-white relative mt-10 md:mt-16">
      {/* Halftone Top Border */}
      <div className="relative w-full">
        <div
          className="w-full h-[12px]"
          style={{
            background: "radial-gradient(circle, #000 1px, transparent 1px)",
            backgroundSize: "4px 4px",
          }}
        ></div>
        <div className="border-t-[4px] border-black w-full mt-[2px]"></div>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 py-8 md:py-12 flex flex-col items-center">
        {/* Email & Hire Me Header */}
        <div className="text-center mb-8">
          <h2
            className={`text-3xl md:text-5xl lg:text-6xl font-black text-black uppercase leading-none tracking-tighter ${playfair.className}`}
          >
            最終章
          </h2>
          <div className="mt-4 inline-block bg-black text-white px-6 py-2 border-[3px] border-black shadow-[4px_4px_0px_rgba(0,0,0,0.2)] hover:bg-white hover:text-black hover:shadow-[4px_4px_0px_black] transition-all">
            <a
              href="mailto:proparna.das@concepteurit.com"
              className={`text-lg md:text-xl font-bold uppercase tracking-widest flex items-center gap-2 ${specialElite.className}`}
            >
              <Mail size={20} />
              proparna.das@concepteurit.com
            </a>
          </div>
          <div className="mt-3">
            <a
              href="tel:+917365884957"
              className={`text-base md:text-lg font-bold text-black tracking-widest flex items-center justify-center gap-2 ${specialElite.className}`}
            >
              <Phone size={18} />
              India +91 7365884957
            </a>
          </div>
        </div>

        {/* Social Links Manga Grid */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-8 w-full max-w-3xl">
          {socialLinks.map((social, i) => {
            const Icon = social.icon;
            // Alternating slight rotations for manga sticker feel
            const rotateClass =
              i % 2 === 0 ? "rotate-[-2deg]" : "rotate-[2deg]";
            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`bg-white border-[3px] border-black p-3 md:p-4 flex items-center gap-3 shadow-[3px_3px_0px_black] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all ${rotateClass}`}
              >
                <Icon size={24} strokeWidth={2.5} className="text-black" />
                <span
                  className={`text-sm md:text-base font-black uppercase tracking-widest ${playfair.className}`}
                >
                  {social.name}
                </span>
              </a>
            );
          })}
        </div>

        <div className="w-full flex justify-center py-2 border-y-[2px] border-black mb-4">
          {/* "TO BE CONTINUED..." text */}
          <p
            className={`text-xl md:text-2xl font-black text-black italic uppercase tracking-widest ${specialElite.className}`}
          >
            つづく...
          </p>
        </div>

        {/* Copyright & Info */}
        <div className="text-center">
          <p
            className={`text-[10px] md:text-xs font-bold text-black uppercase tracking-widest ${specialElite.className}`}
          >
            © {currentYear} PROPARNA DAS. ALL RIGHTS RESERVED.
          </p>
          <p
            className={`text-[10px] md:text-xs font-bold text-black uppercase tracking-widest mt-1 ${specialElite.className}`}
          >
            BUILT WITH NEXT.JS, TAILWIND, FIGMA & GEMINI
          </p>
        </div>
      </div>
    </footer>
  );
}
