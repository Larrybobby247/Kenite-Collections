import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faFire } from "@fortawesome/free-solid-svg-icons";
import { BRAND_CONFIG } from "../data/config";

const STATS = [
  { value: "2K+", label: "Happy Customers" },
  { value: "100+", label: "Styles Available" },
  { value: "48h", label: "Nationwide Delivery" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#0a0a0a] pt-24"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#FF5733 1px, transparent 1px), linear-gradient(90deg, #FF5733 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Large BG text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span
          className="text-[22vw] font-black uppercase text-white/[0.025] select-none tracking-tighter whitespace-nowrap"
          style={{ fontFamily: "'Oswald', sans-serif" }}
        >
          SNEAKERS
        </span>
      </div>

      {/* Orange glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF5733] rounded-full opacity-[0.05] blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="flex flex-col gap-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#FF5733]/10 border border-[#FF5733]/30 text-[#FF5733] text-xs font-bold uppercase tracking-widest px-4 py-2 w-fit">
              <FontAwesomeIcon icon={faFire} className="animate-pulse" />
              <span>New Drops Every Week</span>
            </div>

            {/* Heading */}
            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[0.95] tracking-tight uppercase"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              Step Into
              <br />
              <span className="text-[#FF5733]">Style.</span>
              <br />
              <span className="text-zinc-400 text-4xl sm:text-5xl lg:text-6xl">
                Your Ultimate
              </span>
              <br />
              <span>Sneaker Spot.</span>
            </h1>

            {/* Description */}
            <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-md font-light">
              {BRAND_CONFIG.hero.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#collection"
                className="flex items-center gap-3 bg-[#FF5733] text-white font-black uppercase tracking-widest text-sm px-8 py-4 hover:bg-[#e04520] transition-all duration-200 hover:gap-5 group"
              >
                Explore Collection
                <FontAwesomeIcon
                  icon={faArrowRight}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
              <a
                href={BRAND_CONFIG.contact.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 border border-zinc-700 text-white font-bold uppercase tracking-widest text-sm px-8 py-4 hover:border-[#FF5733] hover:text-[#FF5733] transition-all duration-200"
              >
                WhatsApp Us
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-4 pt-8 border-t border-zinc-800">
              {STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span
                    className="text-3xl font-black text-[#FF5733]"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-xs text-zinc-500 font-semibold uppercase tracking-widest mt-0.5">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right visual — abstract sneaker display */}
          <div className="relative hidden lg:flex items-center justify-center">
            <div className="relative w-[440px] h-[440px]">
              {/* Decorative rings */}
              <div className="absolute inset-0 border-2 border-[#FF5733]/10 rounded-full animate-spin" style={{ animationDuration: "20s" }} />
              <div className="absolute inset-8 border border-[#FF5733]/20 rounded-full animate-spin" style={{ animationDuration: "15s", animationDirection: "reverse" }} />
              <div className="absolute inset-16 border border-zinc-700/40 rounded-full" />

              {/* Center piece */}
              <div className="absolute inset-0 flex items-center justify-center flex-col gap-2">
                <span
                  className="text-8xl font-black text-white/10 select-none leading-none"
                  style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                  KC
                </span>
                <span className="text-[#FF5733] text-xs font-black uppercase tracking-[0.5em]">
                  Collections
                </span>
                <span className="text-zinc-600 text-[10px] uppercase tracking-widest">
                  Nairobi, Kenya
                </span>
              </div>

              {/* Floating category pills */}
              {[
                { label: "Nike Originals", top: "5%", left: "50%", delay: "0s" },
                { label: "Air Jordan", top: "30%", left: "0%", delay: "0.3s" },
                { label: "Tennis", top: "70%", left: "5%", delay: "0.6s" },
                { label: "Lifestyle", top: "80%", left: "55%", delay: "0.9s" },
                { label: "Running", top: "20%", left: "80%", delay: "1.2s" },
              ].map((pill) => (
                <div
                  key={pill.label}
                  className="absolute bg-zinc-900 border border-zinc-700 text-zinc-300 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap animate-float"
                  style={{
                    top: pill.top,
                    left: pill.left,
                    animationDelay: pill.delay,
                  }}
                >
                  {pill.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom ticker */}
      <div className="relative z-10 mt-16 border-t border-b border-zinc-800 bg-[#FF5733]/5 overflow-hidden py-3">
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {Array(6)
            .fill(["NIKE", "JORDAN", "AIR MAX", "DUNK LOW", "AIR FORCE 1", "VOMERO", "CORTEZ"])
            .flat()
            .map((item, i) => (
              <span
                key={i}
                className="text-xs font-black uppercase tracking-[0.4em] text-zinc-600"
              >
                {item} <span className="text-[#FF5733]">·</span>
              </span>
            ))}
        </div>
      </div>
    </section>
  );
}
