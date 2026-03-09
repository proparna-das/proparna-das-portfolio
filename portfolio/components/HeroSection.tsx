"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, Code, Image as ImageIcon } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        ".hero-text-elem",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, delay: 0.2 },
      ).fromTo(
        imageContainerRef.current,
        { x: 40, opacity: 0, scale: 0.95 },
        { x: 0, opacity: 1, scale: 1, duration: 1.2 },
        "-=0.8",
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white px-6 sm:px-12 pt-24"
    >
      {/* Background futuristic elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        {/* Glowing red accent */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-red-600/5 rounded-full blur-[120px] mix-blend-multiply pointer-events-none"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        {/* Left: Text Content */}
        <div
          ref={textContainerRef}
          className="flex flex-col items-start text-left order-2 lg:order-1"
        >
          <div className="hero-text-elem inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full glass border border-red-100 bg-white/50 text-red-600 font-medium text-sm tracking-wide shadow-sm">
            <Code className="w-4 h-4" />
            <span>AI-Driven Web Architecture</span>
          </div>

          <h1 className="hero-text-elem text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.05] text-gray-900">
            Engineering
            <span className="block text-transparent bg-clip-text bg-gradient-to-br from-red-600 to-red-400">
              The Future.
            </span>
          </h1>

          <p className="hero-text-elem mt-8 text-lg sm:text-xl text-gray-600 max-w-xl leading-relaxed text-balance">
            Specialized in building modern, high-performance web applications
            with precision. Crafting realistic, scalable digital experiences
            through modern tools and frameworks.
          </p>

          <div className="hero-text-elem mt-12 flex flex-col sm:flex-row gap-4 w-full sm:w-auto pb-10 lg:pb-0">
            <button className="group relative px-8 py-4 bg-red-600 text-white font-semibold rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(220,38,38,0.3)] flex justify-center items-center">
              <span className="relative z-10 flex items-center gap-2">
                View Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-red-700 transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out z-0"></div>
            </button>

            <button className="px-8 py-4 bg-white text-gray-900 border border-gray-200 font-semibold rounded-full hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm flex justify-center items-center">
              Contact Me
            </button>
          </div>
        </div>

        {/* Right: Image Space */}
        <div
          ref={imageContainerRef}
          className="order-1 lg:order-2 flex justify-center lg:justify-end relative"
        >
          <div className="relative w-full max-w-md aspect-[4/5] sm:aspect-square lg:aspect-[4/5] rounded-[2.5rem] overflow-hidden glass border border-gray-100 shadow-[0_20px_60px_-15px_rgba(220,38,38,0.15)] group bg-gray-50 flex flex-col items-center justify-center text-center p-8">
            {/* 
              USER INSTRUCTION:
              Replace this placeholder block with your Next.js <Image /> tag 
              once you have your portrait photo in the /public folder.
              Example:
              <Image 
                src="/your-photo.jpg" 
                alt="My Portrait" 
                fill 
                className="object-cover"
                priority 
              />
            */}

            <div className="w-20 h-20 bg-red-100 text-red-500 rounded-full flex items-center justify-center mb-6">
              <ImageIcon className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Your Photo Here
            </h3>
            <p className="text-sm text-gray-500">
              Upload a realistic profile picture to the <code>/public</code>{" "}
              directory and replace the placeholder in{" "}
              <code>components/HeroSection.tsx</code>.
            </p>

            {/* Decorative Corner Borders */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-red-500 rounded-tl-[2.5rem] opacity-50"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-red-500 rounded-br-[2.5rem] opacity-50"></div>
          </div>

          {/* Decorative floating element */}
          <div className="absolute -bottom-6 -left-6 z-20 hidden sm:block">
            <div className="glass px-6 py-4 rounded-2xl border border-white shadow-xl flex items-center gap-4 bg-white/60 backdrop-blur-xl">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <p className="text-sm font-semibold text-gray-800">
                Available for work
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
