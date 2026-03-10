"use client";

import { useEffect, useState } from "react";
import { Playfair_Display, Special_Elite } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const specialElite = Special_Elite({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Prevent scrolling while loading
    document.body.style.overflow = "hidden";

    // Simulate loading progress
    const duration = 1; // 2 seconds minimum loading time
    const intervalTime = 50;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const newProgress = Math.min(Math.floor((currentStep / steps) * 100), 100);
      setProgress(newProgress);

      if (currentStep >= steps) {
        clearInterval(interval);
        setTimeout(() => {
          setLoading(false);
          document.body.style.overflow = ""; // Restore scrolling
        }, 300); // small delay at 100%
      }
    }, intervalTime);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, []);

  if (!loading) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center overflow-hidden transition-opacity duration-500"
      style={{ opacity: loading ? 1 : 0 }}
    >
      {/* CSS Manga Speed Lines Effect */}
      <style jsx>{`
        .speed-lines {
          position: absolute;
          /* Make it huge so we can rotate without clipping corners */
          inset: -100%;
          background-image: repeating-conic-gradient(
            black 0 1.5deg,
            transparent 1.5deg 4deg,
            black 4deg 6deg,
            transparent 6deg 9deg,
            black 9deg 10.5deg,
            transparent 10.5deg 14deg,
            black 14deg 17deg,
            transparent 17deg 22deg,
            black 22deg 23deg,
            transparent 23deg 26deg,
            black 26deg 29deg,
            transparent 29deg 34deg,
            black 34deg 35.5deg,
            transparent 35.5deg 40deg
          );
          animation: spin-intense 25s linear infinite;
          /* Create a large clean hole in the center */
          mask-image: radial-gradient(
            circle,
            transparent 0%,
            transparent 25%,
            black 55%
          );
          -webkit-mask-image: radial-gradient(
            circle,
            transparent 0%,
            transparent 25%,
            black 55%
          );
          opacity: 0.9;
        }

        @keyframes spin-intense {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .pulse-text {
          animation: pulse 0.8s infinite alternate cubic-bezier(0.4, 0, 0.6, 1);
        }

        @keyframes pulse {
          0% {
            transform: scale(1);
          }
          100% {
            transform: scale(1.05);
          }
        }
      `}</style>

      {/* Rotating Speed Lines Background */}
      <div className="speed-lines pointer-events-none"></div>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center p-8 bg-white border-[4px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-w-[90vw] md:max-w-[400px] text-center transform -rotate-2">
        <h1
          className={`text-4xl md:text-5xl font-black text-black uppercase leading-none tracking-tight pulse-text ${playfair.className}`}
        >
          LOADING...
        </h1>
        
        <div className="w-full h-[10px] border-[2px] border-black mt-6 mb-2 bg-white relative overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-black transition-all duration-75"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <p
          className={`text-xl font-bold text-black uppercase ${specialElite.className}`}
        >
          {progress}%
        </p>

        <p
          className={`mt-4 text-xs font-bold text-black uppercase tracking-widest ${specialElite.className}`}
        >
          PREPARING THE SYSTEM
        </p>
      </div>
    </div>
  );
}
