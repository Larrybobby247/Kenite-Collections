import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark, faShoePrints } from "@fortawesome/free-solid-svg-icons";
import { faInstagram, faTiktok } from "@fortawesome/free-brands-svg-icons";
import { BRAND_CONFIG } from "../data/config";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Collection", href: "#collection" },
  { label: "Why Us", href: "#why-us" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#FF5733]/20 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group">
          <span className="text-[#FF5733] text-xl transition-transform group-hover:rotate-12 duration-300">
            <FontAwesomeIcon icon={faShoePrints} />
          </span>
          <span className="font-black text-white tracking-tight text-lg uppercase">
            Kenite<span className="text-[#FF5733]">.</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-zinc-400 hover:text-[#FF5733] transition-colors duration-200 tracking-widest uppercase"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Socials + CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={BRAND_CONFIG.socials.instagram}
            target="_blank"
            rel="noreferrer"
            className="text-zinc-500 hover:text-[#FF5733] transition-colors text-lg"
          >
            <FontAwesomeIcon icon={faInstagram} />
          </a>
          <a
            href={BRAND_CONFIG.socials.tiktok}
            target="_blank"
            rel="noreferrer"
            className="text-zinc-500 hover:text-[#FF5733] transition-colors text-lg"
          >
            <FontAwesomeIcon icon={faTiktok} />
          </a>
          <a
            href="#collection"
            className="ml-2 bg-[#FF5733] text-white text-xs font-black uppercase tracking-widest px-5 py-2.5 hover:bg-[#e04520] transition-colors duration-200"
          >
            Shop Now
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-xl p-2"
          aria-label="Toggle menu"
        >
          <FontAwesomeIcon icon={open ? faXmark : faBars} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-[#0a0a0a]/98 backdrop-blur-lg border-t border-zinc-800 transition-all duration-300 overflow-hidden ${
          open ? "max-h-screen py-6" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col gap-4 px-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-sm font-bold text-zinc-300 hover:text-[#FF5733] tracking-widest uppercase transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#collection"
            onClick={() => setOpen(false)}
            className="mt-2 bg-[#FF5733] text-white text-xs font-black uppercase tracking-widest px-5 py-3 text-center hover:bg-[#e04520] transition-colors"
          >
            Shop Now
          </a>
        </nav>
      </div>
    </header>
  );
}
