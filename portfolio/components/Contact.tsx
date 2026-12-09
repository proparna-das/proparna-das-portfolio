"use client";

import { Playfair_Display } from "next/font/google";
import Image from "next/image";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

export default function Contact() {
  return (
    <section id="contact" className="w-full bg-[#ffffff] ">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-4">
          <div className="flex items-center mb-2 pr-4">
            <h2
              className={`text-5xl md:text-6xl lg:text-7xl font-black text-black uppercase leading-none tracking-tight bg-white pr-4 relative z-10 ${playfair.className}`}
            >
              CONTACT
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
          <div className="border-b-[4px] border-black w-full mt-2"></div>
        </div>

        {/* Main Contact Panel — footer.png already contains the artwork, headline, and speech bubble */}
        <div className="relative  bg-white overflow-hidden">
          {/* Footer Image */}
          <Image
            src="/image/contact.png"
            alt="Final Chapter - Let's Connect"
            width={1400}
            height={800}
            className="w-full h-auto block"
          />

          {/* CTA Buttons — positioned below the "LET'S CONNECT!" text in the image */}
          <div className="absolute bottom-[22%] left-[6%] sm:bottom-[24%] sm:left-[7%] md:bottom-[24%] md:left-[8%] flex flex-row gap-2 sm:gap-3 md:gap-4 z-10">
            <a
              href="mailto:proparna.das@concepteurit.com"
              className={`bg-black text-white font-black uppercase 
              text-[10px] sm:text-xs md:text-sm lg:text-base 
              tracking-[0.1em] md:tracking-[0.14em] 
              py-2 px-4 sm:py-3 sm:px-6 md:py-4 md:px-8 lg:px-10
              border-2 border-white ring-2 ring-black
              hover:bg-white hover:text-black 
              transition-all ${playfair.className}`}
            >
              SEND MESSAGE
            </a>
            <a
              href="mailto:proparna.das@concepteurit.com"
              className={`bg-black text-white font-black uppercase 
              text-[10px] sm:text-xs md:text-sm lg:text-base 
              tracking-[0.1em] md:tracking-[0.14em] 
              py-2 px-4 sm:py-3 sm:px-6 md:py-4 md:px-8 lg:px-10
              border-2 border-white ring-2 ring-black
              hover:bg-white hover:text-black 
              transition-all ${playfair.className}`}
            >
              EMAIL ME
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
