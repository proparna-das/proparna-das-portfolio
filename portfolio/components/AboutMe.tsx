import { playfair, specialElite } from "@/lib/fonts";
import Image from "next/image";
import { Github, Linkedin, Twitter, Youtube, MonitorDot } from "lucide-react";
export default function AboutMe() {
  return (
    <section id="about-me" className="w-full bg-white py-8 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className=" bg-white">
          {/* ===== 1. HERO PANEL ===== */}
          <div className="relative w-full aspect-[4/3] md:aspect-[16/9] bg-gray-300 border-[3px] border-black overflow-hidden">
            <Image
              src="/image/about-me.png"
              alt="About Me Hero"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* ===== 2. STAT SHEET ===== */}
          <div className="w-[90%] mx-auto border-b-[3px] border-black mt-20 border-[3px] border-black">
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Left Column */}
              <div className="md:border-r-[3px] md:border-black">
                <div className="px-4 py-2 border-b-[1px] border-black flex">
                  <span
                    className={`font-black text-black mr-2 ${specialElite.className}`}
                  >
                    Name:
                  </span>
                  <span className={specialElite.className}>Proparna Das</span>
                </div>
                <div className="px-4 py-2 border-b-[1px] border-black flex">
                  <span
                    className={`font-black text-black mr-2 ${specialElite.className}`}
                  >
                    Class:
                  </span>
                  <span className={specialElite.className}>
                    Full Stack Engineer
                  </span>
                </div>
                <div className="px-4 py-2 border-b-[1px] md:border-b-0 border-black flex">
                  <span
                    className={`font-black text-black mr-2 ${specialElite.className}`}
                  >
                    Level:
                  </span>
                  <span className={specialElite.className}>8 Years</span>
                </div>
              </div>
              {/* Right Column */}
              <div>
                <div className="px-4 py-2 border-b-[1px] border-black flex">
                  <span
                    className={`font-black text-black mr-2 whitespace-nowrap ${specialElite.className}`}
                  >
                    Current Guild:
                  </span>
                  <span className={specialElite.className}>
                    Concepteur Technologies
                  </span>
                </div>
                <div className="px-4 py-2 border-b-[1px] border-black flex">
                  <span
                    className={`font-black text-black mr-2 whitespace-nowrap ${specialElite.className}`}
                  >
                    Special Ability:
                  </span>
                  <span className={specialElite.className}>
                    Ships before deadline
                  </span>
                </div>
                <div className="px-4 py-2 border-b-[1px] border-black flex">
                  <span
                    className={`font-black text-black mr-2 ${specialElite.className}`}
                  >
                    Weakness:
                  </span>
                  <span className={specialElite.className}>CSS animations</span>
                </div>
                <div className="px-4 py-2 flex">
                  <span
                    className={`font-black text-black mr-2 whitespace-nowrap ${specialElite.className}`}
                  >
                    Final Form:
                  </span>
                  <span className={specialElite.className}>AI Integration</span>
                </div>
              </div>
            </div>
          </div>

          {/* ===== 3. THREE MANGA PANELS ===== */}
          <div className="w-full border-b-[3px] border-black mt-20">
            <div className="grid grid-cols-3 border-[3px] border-black">
              {[
                { title: "THE BUILDER", src: "/image/builder.png" },
                { title: "THE ARCHITECT", src: "/image/architect.png" },
                { title: "THE SHIPPER", src: "/image/shipper.png" },
              ].map((panel, idx) => (
                <div
                  key={idx}
                  className={`relative aspect-square bg-gray-200 ${
                    idx < 2 ? "border-r-[3px] border-black" : ""
                  }`}
                >
                  {/* Title Badge — overlaps top edge */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-20 bg-white border-[2px] border-black px-2 md:px-18 py-[1px] md:py-[10px] whitespace-nowrap">
                    <h3
                      className={`text-[9px] sm:text-xs md:text-base lg:text-lg font-black italic uppercase ${playfair.className}`}
                    >
                      {panel.title}
                    </h3>
                  </div>
                  {/* Image */}
                  <div className="w-full h-full relative">
                    <Image
                      src={panel.src}
                      alt={panel.title}
                      fill
                      className="object-cover grayscale"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ===== 4. FIND THE DEVELOPER + WANTED POSTERS ===== */}
          <div className="w-full bg-white py-6 md:py-10 px-4 md:px-8">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black italic uppercase tracking-wider text-center mb-6 md:mb-10 ${playfair.className}`}
            >
              FIND THE DEVELOPER
            </h2>

            <div className="flex flex-row flex-wrap justify-center gap-3 md:gap-5 lg:gap-6">
              {[
                { name: "GitHub", icon: Github },
                { name: "LinkedIn", icon: Linkedin },
                { name: "Twitter/X", icon: Twitter },
                { name: "YouTube", icon: Youtube },
                { name: "Dev.to", icon: MonitorDot },
              ].map((platform, i) => {
                const Icon = platform.icon;
                return (
                  <div
                    key={platform.name}
                    className={`relative flex items-center justify-center w-[100px] sm:w-[130px] md:w-[160px] lg:w-[180px] aspect-[3/4] cursor-pointer transition-all duration-500 ease-out hover:scale-[1.4] hover:rotate-[720deg] z-10 hover:z-50 ${
                      i % 2 === 0 ? "-rotate-[3deg]" : "rotate-[3deg]"
                    }`}
                  >
                    <div className="absolute inset-0 w-full h-full">
                      <Image
                        src="/image/poster.png"
                        alt={`${platform.name} poster`}
                        fill
                        className="object-contain grayscale"
                      />
                      <div className="absolute inset-0 flex items-center justify-center pb-2 md:pb-4">
                        <Icon size={40} strokeWidth={2.5} className="text-black" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
