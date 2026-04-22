import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faPhone,
  faLocationDot,
  faClock,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp, faInstagram, faTiktok } from "@fortawesome/free-brands-svg-icons";
import { BRAND_CONFIG } from "../data/config";

const contactItems = [
  {
    icon: faPhone,
    label: "Phone",
    value: BRAND_CONFIG.contact.phone,
    href: `tel:${BRAND_CONFIG.contact.phone}`,
  },
  {
    icon: faEnvelope,
    label: "Email",
    value: BRAND_CONFIG.contact.email,
    href: `mailto:${BRAND_CONFIG.contact.email}`,
  },
  {
    icon: faLocationDot,
    label: "Address",
    value: BRAND_CONFIG.contact.address,
    href: "https://maps.google.com",
  },
  {
    icon: faClock,
    label: "Hours",
    value: BRAND_CONFIG.contact.workingDays,
    href: null,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-[#0a0a0a] py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* BG glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[#FF5733]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <p className="text-[#FF5733] text-xs font-black uppercase tracking-[0.4em] mb-4">
              Get In Touch
            </p>
            <h2
              className="text-4xl sm:text-5xl font-black text-white uppercase leading-tight mb-4"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              Contact <span className="text-[#FF5733]">Us</span>
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed mb-10">
              {BRAND_CONFIG.contact.description}
            </p>

            {/* Contact items */}
            <div className="flex flex-col gap-5">
              {contactItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-11 h-11 bg-zinc-900 border border-zinc-800 flex items-center justify-center flex-shrink-0 group-hover:border-[#FF5733]/40 transition-colors duration-300">
                    <FontAwesomeIcon
                      icon={item.icon}
                      className="text-[#FF5733] text-sm"
                    />
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-0.5">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="text-white font-semibold text-sm hover:text-[#FF5733] transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-white font-semibold text-sm">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="mt-10 flex items-center gap-4">
              <span className="text-zinc-600 text-xs font-bold uppercase tracking-widest">
                Follow Us
              </span>
              <div className="flex gap-3">
                {[
                  {
                    icon: faWhatsapp,
                    href: BRAND_CONFIG.contact.whatsapp,
                    color: "#25D366",
                  },
                  {
                    icon: faInstagram,
                    href: BRAND_CONFIG.socials.instagram,
                    color: "#E1306C",
                  },
                  {
                    icon: faTiktok,
                    href: BRAND_CONFIG.socials.tiktok,
                    color: "#ffffff",
                  },
                ].map((s) => (
                  <a
                    key={s.href}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:border-zinc-600 transition-colors duration-200"
                    style={{ "--hover-color": s.color }}
                  >
                    <FontAwesomeIcon
                      icon={s.icon}
                      className="text-zinc-400 hover:text-white transition-colors"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — WhatsApp CTA card */}
          <div className="bg-zinc-900 border border-zinc-800 p-8 sm:p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#25D366]/10 border border-[#25D366]/30 flex items-center justify-center">
                <FontAwesomeIcon
                  icon={faWhatsapp}
                  className="text-[#25D366] text-xl"
                />
              </div>
              <div>
                <p className="text-white font-black text-lg">WhatsApp Orders</p>
                <p className="text-zinc-500 text-xs">Fastest way to order</p>
              </div>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Send us a message on WhatsApp for quick stock checks, size
              confirmations, and to place your order. We typically reply within
              minutes during business hours.
            </p>

            <div className="bg-zinc-800/50 border border-zinc-700 p-4 mb-6">
              <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2">
                Sample Message
              </p>
              <p className="text-zinc-300 text-sm italic">
                "Hi! I'm interested in the Nike Dunk Low Panda in size 42.
                Is it available?"
              </p>
            </div>

            <a
              href={`${BRAND_CONFIG.contact.whatsapp}?text=${encodeURIComponent("Hi Kenite Collections! I'd like to order some sneakers.")}`}
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1da851] text-white font-black uppercase tracking-widest text-sm py-4 transition-colors duration-200"
            >
              <FontAwesomeIcon icon={faWhatsapp} className="text-lg" />
              Open WhatsApp Chat
            </a>

            <p className="text-center text-zinc-600 text-xs mt-4">
              {BRAND_CONFIG.contact.workingDays}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
