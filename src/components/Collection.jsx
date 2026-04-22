import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faTag, faRuler, faFire } from "@fortawesome/free-solid-svg-icons";
import { products, BRAND_CONFIG } from "../data/config";

const FILTERS = ["All", "Lifestyle", "Basketball", "Running", "Tennis"];

// Placeholder image colors per product id (since actual images aren't available in this demo)
const CARD_COLORS = [
  "#1a1a2e", "#16213e", "#0f3460", "#1b1b2f",
  "#162447", "#1f4068", "#1b262c", "#0d1b2a",
  "#1c1c1c", "#0a0a0a", "#111827", "#18181b",
];

export default function Collection() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? products
      : products.filter((p) => p.category === activeFilter);

  const handleWhatsApp = (product) => {
    const msg = encodeURIComponent(
      `Hi! I'm interested in the *${product.name}* (KES ${product.price}). Available sizes: ${product.sizes[0]}–${product.sizes[1]}. Please confirm stock.`
    );
    window.open(`${BRAND_CONFIG.contact.whatsapp}?text=${msg}`, "_blank");
  };

  return (
    <section id="collection" className="bg-[#0c0c0c] py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <p className="text-[#FF5733] text-xs font-black uppercase tracking-[0.4em] mb-3">
            Our Stock
          </p>
          <h2
            className="text-4xl sm:text-5xl font-black text-white uppercase leading-tight mb-6"
            style={{ fontFamily: "'Oswald', sans-serif" }}
          >
            Full Collection
          </h2>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`text-xs font-black uppercase tracking-widest px-5 py-2.5 transition-all duration-200 ${
                  activeFilter === f
                    ? "bg-[#FF5733] text-white"
                    : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-zinc-600 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {filtered.map((product, idx) => (
            <div
              key={product.id}
              className="group bg-zinc-900 border border-zinc-800 hover:border-zinc-600 transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Image placeholder */}
              <div
                className="relative aspect-square overflow-hidden flex items-center justify-center"
                style={{ backgroundColor: CARD_COLORS[idx % CARD_COLORS.length] }}
              >
                {/* If you have actual images, replace this with: <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /> */}
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

                {/* Top arrival badge */}
                {product.arrival === "top" && (
                  <div className="absolute top-3 left-3 bg-[#FF5733] text-white text-[10px] font-black uppercase tracking-widest px-2 py-1 flex items-center gap-1">
                    <FontAwesomeIcon icon={faFire} className="text-[8px]" />
                    Hot Pick
                  </div>
                )}

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#FF5733]/0 group-hover:bg-[#FF5733]/5 transition-colors duration-300" />
              </div>

              {/* Info */}
              <div className="p-4 flex flex-col gap-3 flex-1">
                <div>
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
                    {product.category}
                  </span>
                  <h3 className="text-white font-bold text-sm sm:text-base leading-tight mt-0.5 line-clamp-2">
                    {product.name}
                  </h3>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <FontAwesomeIcon icon={faTag} className="text-[#FF5733] text-xs" />
                    <span className="text-[#FF5733] font-black text-sm">
                      NGN {product.price}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-zinc-500">
                    <FontAwesomeIcon icon={faRuler} className="text-[10px]" />
                    <span className="text-[10px] font-semibold">
                      {product.sizes[0]}–{product.sizes[1]}
                    </span>
                  </div>
                </div>

                {/* WhatsApp button */}
                <button
                  onClick={() => handleWhatsApp(product)}
                  className="mt-auto w-full flex items-center justify-center gap-2 bg-zinc-800 hover:bg-[#25D366] text-zinc-300 hover:text-white text-xs font-black uppercase tracking-widest py-2.5 transition-all duration-200 group/btn"
                >
                  <FontAwesomeIcon
                    icon={faWhatsapp}
                    className="text-sm group-hover/btn:scale-110 transition-transform"
                  />
                  Order via WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-20 text-zinc-600">
            <p className="text-2xl font-black uppercase">No products found</p>
            <p className="text-sm mt-2">Try a different filter</p>
          </div>
        )}
      </div>
    </section>
  );
}
