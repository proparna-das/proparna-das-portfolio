import { Playfair_Display, Special_Elite } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const specialElite = Special_Elite({
  subsets: ["latin"],
  weight: ["400"],
});

export default function AboutMe() {
  return (
    <section id="about-me" className="w-full bg-white py-8 md:py-16">
      <div className="max-w-5xl mx-auto px-4">
        <div className="border-[3px] border-black bg-white">
          {/* ===== 1. HERO PANEL ===== */}
          <div className="relative w-full aspect-[4/3] md:aspect-[16/9] bg-gray-300 border-b-[3px] border-black overflow-hidden"></div>

          {/* ===== 2. STAT SHEET ===== */}
          <div className="w-full border-b-[3px] border-black">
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
          <div className="w-full border-b-[3px] border-black">
            <div className="grid grid-cols-3">
              {["THE BUILDER", "THE ARCHITECT", "THE SHIPPER"].map(
                (title, idx) => (
                  <div
                    key={idx}
                    className={`relative aspect-square bg-gray-200 ${
                      idx < 2 ? "border-r-[3px] border-black" : ""
                    }`}
                  >
                    {/* Title Badge — overlaps top edge */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 bg-white border-[2px] border-black px-2 md:px-4 py-[1px] md:py-[3px] whitespace-nowrap">
                      <h3
                        className={`text-[9px] sm:text-xs md:text-base lg:text-lg font-black italic uppercase ${playfair.className}`}
                      >
                        {title}
                      </h3>
                    </div>
                    {/* Placeholder */}
                    <div className="w-full h-full flex items-center justify-center">
                      <span
                        className={`text-[8px] md:text-xs text-gray-400 uppercase tracking-widest ${specialElite.className}`}
                      >
                        PANEL {idx + 1}
                      </span>
                    </div>
                  </div>
                ),
              )}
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
              {["GitHub", "LinkedIn", "Twitter/X", "YouTube", "Dev.to"].map(
                (platform, i) => (
                  <div
                    key={platform}
                    className={`bg-white border-[2px] border-black flex flex-col items-center w-[70px] sm:w-[90px] md:w-[120px] lg:w-[130px] aspect-[3/4] cursor-pointer hover:-translate-y-1 transition-transform ${
                      i % 2 === 0 ? "-rotate-[3deg]" : "rotate-[3deg]"
                    }`}
                  >
                    <div className="w-full h-full border-[1px] border-black m-[2px] flex flex-col items-center py-1 md:py-2">
                      <h4
                        className={`text-[8px] sm:text-[10px] md:text-sm font-black uppercase ${playfair.className}`}
                      >
                        WANTED
                      </h4>
                      {/* Icon placeholder */}
                      <div className="flex-1 flex items-center justify-center w-[60%] my-1 md:my-2">
                        <div className="w-full aspect-square border-[2px] border-black bg-gray-100 flex items-center justify-center">
                          <span className="text-[7px] md:text-[10px] text-gray-400">
                            ICON
                          </span>
                        </div>
                      </div>
                      <p
                        className={`text-[7px] sm:text-[9px] md:text-xs font-bold text-center leading-tight ${specialElite.className}`}
                      >
                        {platform}
                      </p>
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
