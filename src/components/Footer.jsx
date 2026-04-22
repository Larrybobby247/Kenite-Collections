import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoePrints, faHeart } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp, faInstagram, faTiktok } from "@fortawesome/free-brands-svg-icons";
import { BRAND_CONFIG, categories } from "../data/config";

export default function Footer() {
  return (
    <footer className="bg-[#070707] border-t border-zinc-900">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <FontAwesomeIcon icon={faShoePrints} className="text-[#FF5733] text-lg" />
            <span
              className="text-white font-black text-xl uppercase tracking-tight"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              Kenite<span className="text-[#FF5733]">.</span>
            </span>
          </div>
          <p className="text-zinc-500 text-sm leading-relaxed max-w-sm mb-6">
            {BRAND_CONFIG.footer.shortDesc}
          </p>
          <div className="flex gap-3">
            {[
              { icon: faWhatsapp, href: BRAND_CONFIG.contact.whatsapp },
              { icon: faInstagram, href: BRAND_CONFIG.socials.instagram },
              { icon: faTiktok, href: BRAND_CONFIG.socials.tiktok },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 border border-zinc-800 hover:border-[#FF5733] flex items-center justify-center text-zinc-500 hover:text-[#FF5733] transition-all duration-200"
              >
                <FontAwesomeIcon icon={s.icon} className="text-sm" />
              </a>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div>
          <p className="text-white font-black text-xs uppercase tracking-widest mb-5">
            Categories
          </p>
          <ul className="flex flex-col gap-3">
            {categories.map((cat) => (
              <li key={cat.id}>
                <a
                  href="#collection"
                  className="text-zinc-500 text-sm hover:text-[#FF5733] transition-colors"
                >
                  {cat.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick links */}
        <div>
          <p className="text-white font-black text-xs uppercase tracking-widest mb-5">
            Quick Links
          </p>
          <ul className="flex flex-col gap-3">
            {[
              { label: "Home", href: "#home" },
              { label: "Collection", href: "#collection" },
              { label: "Why Us", href: "#why-us" },
              { label: "Reviews", href: "#reviews" },
              { label: "Contact", href: "#contact" },
            ].map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-zinc-500 text-sm hover:text-[#FF5733] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-zinc-900 px-4 sm:px-6 lg:px-8 py-5 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-zinc-600 text-xs">
          © {new Date().getFullYear()} Kenite Collections. All rights reserved.
        </p>
        <p className="text-zinc-700 text-xs flex items-center gap-1.5">
          Made with <FontAwesomeIcon icon={faHeart} className="text-[#FF5733] text-[10px]" /> by Larry Web Solutions
        </p>
      </div>
    </footer>
  );
}
