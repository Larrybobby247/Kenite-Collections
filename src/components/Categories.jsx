import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { categories } from "../data/config";

const CATEGORY_META = {
  nike: { bg: "from-orange-950/60 to-zinc-900", accent: "#FF5733", tag: "Most Popular" },
  tennis: { bg: "from-blue-950/60 to-zinc-900", accent: "#3B82F6", tag: "Performance" },
  lifestyle: { bg: "from-emerald-950/60 to-zinc-900", accent: "#10B981", tag: "Street Ready" },
  "new-arrivals": { bg: "from-purple-950/60 to-zinc-900", accent: "#A855F7", tag: "Just Dropped" },
};

export default function Categories() {
  return (
    <section className="bg-[#0a0a0a] py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-[#FF5733] text-xs font-black uppercase tracking-[0.4em] mb-3">
              Browse By
            </p>
            <h2
              className="text-4xl sm:text-5xl font-black text-white uppercase leading-tight"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              Categories
            </h2>
          </div>
          <a
            href="#collection"
            className="text-zinc-400 text-sm font-semibold uppercase tracking-widest hover:text-[#FF5733] transition-colors flex items-center gap-2 group"
          >
            View All
            <FontAwesomeIcon
              icon={faArrowRight}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat, i) => {
            const meta = CATEGORY_META[cat.slug] || CATEGORY_META.nike;
            return (
              <a
                key={cat.id}
                href="#collection"
                className={`group relative bg-gradient-to-br ${meta.bg} border border-zinc-800 hover:border-zinc-600 p-6 sm:p-8 flex flex-col justify-between min-h-[180px] sm:min-h-[220px] transition-all duration-300 overflow-hidden`}
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                  style={{ backgroundColor: meta.accent }}
                />

                {/* Number */}
                <span
                  className="text-5xl sm:text-7xl font-black opacity-10 group-hover:opacity-20 transition-opacity select-none leading-none"
                  style={{ color: meta.accent, fontFamily: "'Oswald', sans-serif" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="relative z-10">
                  {/* Tag */}
                  <span
                    className="text-[10px] font-black uppercase tracking-widest px-2 py-1 mb-3 inline-block"
                    style={{ color: meta.accent, backgroundColor: `${meta.accent}18` }}
                  >
                    {meta.tag}
                  </span>

                  {/* Title */}
                  <h3 className="text-white font-black text-lg sm:text-xl uppercase leading-tight group-hover:text-white transition-colors">
                    {cat.title}
                  </h3>

                  {/* Arrow */}
                  <div
                    className="mt-3 w-8 h-8 flex items-center justify-center border opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
                    style={{ borderColor: meta.accent, color: meta.accent }}
                  >
                    <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
