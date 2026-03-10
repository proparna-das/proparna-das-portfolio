"use client";

import { Playfair_Display, Special_Elite } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"] });
const special = Special_Elite({ subsets: ["latin"], weight: "400" });

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] bg-white flex items-center justify-center overflow-hidden">
      {/* speed lines background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background:
            "repeating-linear-gradient(-70deg, black 0px, black 2px, transparent 2px, transparent 12px)",
        }}
      />

      {/* center text */}
      <div className="relative text-center">
        <h1
          className={`text-5xl md:text-7xl font-black tracking-tight ${playfair.className}`}
        >
          NEXT PANEL
        </h1>

        <p
          className={`mt-4 text-sm md:text-base tracking-widest uppercase ${special.className}`}
        >
          TURNING PAGE...
        </p>

        {/* animated bar */}
        <div className="mt-8 w-48 h-[4px] bg-black overflow-hidden mx-auto">
          <div className="h-full bg-white animate-[loader_1.2s_linear_infinite]" />
        </div>
      </div>

      <style jsx>{`
        @keyframes loader {
          0% {
            transform: translateX(-100%);
            width: 40%;
          }
          50% {
            transform: translateX(20%);
            width: 60%;
          }
          100% {
            transform: translateX(120%);
            width: 40%;
          }
        }
      `}</style>
    </div>
  );
}
