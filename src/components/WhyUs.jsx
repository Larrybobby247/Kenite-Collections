import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { whyChooseUs } from "../data/config";

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-[#0a0a0a] py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* BG accent */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-[#FF5733]/[0.03] to-transparent pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-72 h-72 bg-[#FF5733]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — heading */}
          <div>
            <p className="text-[#FF5733] text-xs font-black uppercase tracking-[0.4em] mb-4">
              The Kenite Difference
            </p>
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase leading-[0.9] mb-6"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              Why Shop
              <br />
              With <span className="text-[#FF5733]">Us?</span>
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed max-w-md">
              We're more than a sneaker store — we're a community built on
              trust, quality, and the culture of footwear. Every pair is
              verified, every delivery is tracked.
            </p>

            {/* Divider line with accent */}
            <div className="flex items-center gap-4 mt-8">
              <div className="h-px bg-[#FF5733] w-12" />
              <span className="text-zinc-500 text-xs uppercase tracking-widest font-bold">
                Nairobi's #1 Sneaker Plug
              </span>
            </div>
          </div>

          {/* Right — feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {whyChooseUs.map((item, i) => (
              <div
                key={item.id}
                className="group relative bg-zinc-900/50 border border-zinc-800 hover:border-[#FF5733]/40 p-6 transition-all duration-300 overflow-hidden"
              >
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-0 h-0 border-t-[32px] border-r-[32px] border-t-transparent border-r-zinc-800 group-hover:border-r-[#FF5733]/30 transition-colors duration-300" />

                {/* Icon */}
                <div className="w-12 h-12 bg-[#FF5733]/10 border border-[#FF5733]/20 flex items-center justify-center mb-5 group-hover:bg-[#FF5733]/20 transition-colors duration-300">
                  <FontAwesomeIcon
                    icon={item.icon}
                    className="text-[#FF5733] text-lg"
                  />
                </div>

                {/* Number */}
                <span
                  className="absolute bottom-4 right-5 text-5xl font-black text-white/5 select-none"
                  style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <h3 className="text-white font-black text-base uppercase tracking-wide mb-2">
                  {item.title}
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
