import { Playfair_Display, Special_Elite } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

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
    <section id="about" className="w-full bg-[#ffffff] pb-12 md:pb-20">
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
              background:
                "radial-gradient(circle, #000 1.5px, transparent 1.5px)",
              backgroundSize: "6px 6px",
              maskImage:
                "linear-gradient(to right, transparent 0%, black 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 100%)",
            }}
          ></div>

          {/* Boom Popup CTA */}
          <Link
            href="/about-me"
            className="relative z-20 ml-2 md:ml-4 flex-shrink-0 w-[140px] h-[140px] md:w-[180px] md:h-[180px] hover:scale-110 transition-transform overflow-visible"
          >
            <svg
              viewBox="0 0 220 220"
              className="absolute inset-0 w-full h-full"
              style={{ filter: "drop-shadow(3px 3px 0px black)" }}
            >
              <polygon
                points="
                  110,10
                  130,45
                  170,25
                  155,60
                  205,60
                  170,90
                  210,110
                  165,110
                  185,155
                  140,135
                  110,200
                  80,135
                  35,155
                  55,110
                  10,110
                  50,90
                  15,60
                  65,60
                  50,25
                  90,45
                "
                fill="white"
                stroke="black"
                strokeWidth="5"
                strokeLinejoin="miter"
              />
            </svg>

            <span
              className={`absolute inset-0 flex items-center justify-center px-5 text-xs sm:text-sm md:text-base font-black uppercase leading-tight text-center text-black ${playfair.className}`}
              style={{ transform: "rotate(-6deg)" }}
            >
              KNOW
              <br />
              ME
            </span>
          </Link>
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
