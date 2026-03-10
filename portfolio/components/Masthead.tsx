"use client";

const navLinks = [
  { name: "FRONT PAGE", href: "#hero" },
  { name: "ABOUT ME", href: "#about" },
  { name: "TECH STACK", href: "#skills" },
  { name: "PROJECTS", href: "#projects" },
  { name: "CONTACT", href: "#contact" },
];

export default function Masthead() {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="w-full bg-white text-black mt-6">
      {/* ── Top Masthead ── */}
      <div className="flex flex-col items-center justify-center pt-4 pb-2 px-4 text-center">
        <h1
          className="font-serif text-[10vw] sm:text-[8vw] md:text-7xl lg:text-[90px] font-black uppercase leading-[0.8] tracking-widest sm:tracking-normal w-full"
          style={{ transform: "scaleY(1.3)", display: "inline-block" }}
        >
          The Proparna Times
        </h1>

        {/* Subtitle with top and bottom borders */}
        <div className="w-full max-w-6xl mx-auto mt-5 sm:mt-6 border-y border-black py-2">
          <p
            className="italic text-xs sm:text-sm tracking-wide text-black text-center"
            style={{ fontFamily: '"Special Elite", monospace' }}
          >
            Est. 2018 <span className="mx-1 not-italic font-normal">|</span> The
            World&apos;s Most Dangerous Full Stack Engineer
          </p>
        </div>
      </div>

      {/* ── Sticky Navigation Bar ── */}
      <div className="sticky top-0 z-50 mt-4">
        {/* Nav Container (Edge-to-Edge, solid black, no other borders or shadows) */}
        <div className="w-full bg-black py-3 overflow-x-auto no-scrollbar">
          <nav className="min-w-max w-full flex items-center justify-center gap-4 sm:gap-6 px-4">
            {navLinks.map((link, index) => (
              <div key={link.name} className="flex items-center gap-3 sm:gap-5">
                <a
                  href={link.href}
                  onClick={(e) => scrollTo(e, link.href)}
                  className="text-white text-[10px] sm:text-xs md:text-sm font-bold font-sans uppercase tracking-[0.1em] sm:tracking-[0.15em] whitespace-nowrap hover:text-gray-300 transition-colors"
                  style={{
                    transform: "scaleY(1.1)",
                    display: "inline-block",
                  }}
                >
                  {link.name}
                </a>
                {/* Divider */}
                {index < navLinks.length - 1 && (
                  <span className="text-white font-bold text-[10px] sm:text-xs md:text-sm select-none">
                    |
                  </span>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
