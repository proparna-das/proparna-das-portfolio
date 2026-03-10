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

const panels = [
  {
    id: "panel-1-image",
    caption: "2018 : Discovers coding, thinks HTML is enough",
    image: "/image/panel-1.png",
    colSpan: "md:col-span-5",
  },
  {
    id: "panel-2-image",
    caption: "2018 : First Laravel project. 300 tabs open.",
    image: "/image/panel-2.png",
    colSpan: "md:col-span-7",
  },
  {
    id: "panel-3-image",
    caption: "2022 : Goes full stack. Sleeps with laptop.",
    image: "/image/panel-3.png",
    colSpan: "md:col-span-7",
  },
  {
    id: "panel-4-image",
    caption: "2025 : Becomes CTO. Still googles CSS flexbox.",
    image: "/image/panel-5.png",
    colSpan: "md:col-span-5",
  },
];

export default function About() {
  return (
    <section id="about" className="w-full bg-[#ffffff]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8 relative flex items-center pr-4">
          <h2
            className={`text-4xl md:text-5xl lg:text-6xl font-black text-black uppercase bg-white pr-4 relative z-10 ${playfair.className}`}
          >
            ABOUT
          </h2>
          <div 
            className="flex-1 h-[20px] md:h-[30px]" 
            style={{
              background: "radial-gradient(circle, #000 1.5px, transparent 1.5px)",
              backgroundSize: "6px 6px",
              maskImage: "linear-gradient(to right, transparent 0%, black 100%)",
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 100%)"
            }}
          ></div>
        </div>

        {/* Comic Panels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          {panels.map((panel, idx) => (
            <div
              key={idx}
              className={`flex flex-col bg-white relative border-[4px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] ${panel.colSpan}`}
            >
              {/* Caption Area */}
              <div className="p-3 border-b-[3px] border-black bg-white">
                <p
                  className={`text-base md:text-lg font-bold text-black leading-snug ${specialElite.className}`}
                >
                  {panel.caption}
                </p>
              </div>

              {/* Image Area */}
              <div
                id={panel.id}
                className="flex-1 w-full flex items-center justify-center min-h-[300px] md:min-h-[400px] lg:min-h-[450px] relative overflow-hidden bg-gray-100"
              >
                <Image
                  src={panel.image}
                  alt={panel.caption}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
