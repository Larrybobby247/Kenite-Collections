import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faQuoteLeft } from "@fortawesome/free-solid-svg-icons";
import { testimonials } from "../data/config";

const AVATAR_COLORS = ["#FF5733", "#3B82F6", "#10B981", "#A855F7"];

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-[#0c0c0c] py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* BG pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle, #FF5733 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#FF5733] text-xs font-black uppercase tracking-[0.4em] mb-3">
            Social Proof
          </p>
          <h2
            className="text-4xl sm:text-5xl font-black text-white uppercase"
            style={{ fontFamily: "'Oswald', sans-serif" }}
          >
            What They're <span className="text-[#FF5733]">Saying</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className="group bg-zinc-900 border border-zinc-800 hover:border-zinc-600 p-6 flex flex-col gap-4 transition-all duration-300 relative"
            >
              {/* Quote icon */}
              <FontAwesomeIcon
                icon={faQuoteLeft}
                className="text-[#FF5733]/20 text-3xl absolute top-4 right-4"
              />

              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, si) => (
                  <FontAwesomeIcon
                    key={si}
                    icon={faStar}
                    className={`text-xs ${si < t.rating ? "text-[#FF5733]" : "text-zinc-700"}`}
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-zinc-300 text-sm leading-relaxed flex-1 italic">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-zinc-800">
                <div
                  className="w-9 h-9 rounded-none flex items-center justify-center text-white text-sm font-black flex-shrink-0"
                  style={{ backgroundColor: AVATAR_COLORS[i % AVATAR_COLORS.length] }}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{t.name}</p>
                  <p className="text-zinc-500 text-xs">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA strip */}
        <div className="mt-14 bg-gradient-to-r from-[#FF5733]/10 via-[#FF5733]/5 to-transparent border border-[#FF5733]/20 p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-white font-black text-xl uppercase" style={{ fontFamily: "'Oswald', sans-serif" }}>
              Join thousands of satisfied customers
            </p>
            <p className="text-zinc-400 text-sm mt-1">
              Nationwide delivery. Quality guaranteed. No excuses.
            </p>
          </div>
          <a
            href="#collection"
            className="bg-[#FF5733] text-white font-black uppercase tracking-widest text-sm px-8 py-4 hover:bg-[#e04520] transition-colors whitespace-nowrap flex-shrink-0"
          >
            Shop Now
          </a>
        </div>
      </div>
    </section>
  );
}
