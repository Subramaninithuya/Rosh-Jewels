import React from "react";
import logo from "./logo.jpg";

function Footer() {
  return (
    <footer className="bg-[#1b3022] text-[#fdfdfb] pt-10 pb-5 px-6 sm:px-10 mt-10 border-t border-white/5 font-[Poppins]">
      <div className="max-w-7xl mx-auto">

        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 pb-8 border-b border-white/10">

          {/* Logo Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              
              <img
                src={logo}
                alt="Rosh Jewels"
                className="w-14 h-14 rounded-full border border-[#c5a021]/30 object-cover shadow-lg"
              />

              <div>
                <h2 className="text-[28px] leading-none font-serif font-semibold tracking-tight text-white">
                  ROSH
                </h2>

                <p className="text-[10px] uppercase tracking-[0.45em] text-[#d4af37] font-medium mt-1">
                  Jewels
                </p>
              </div>
            </div>

            <p className="text-[12px] leading-6 text-white/60 max-w-sm font-light">
              Elegant handcrafted jewelry with timeless luxury,
              premium finishing, and modern sophistication.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-[11px] uppercase tracking-[0.35em] text-[#d4af37] font-semibold">
              Quick Links
            </h4>

            <ul className="space-y-3">
              {[
                "Home",
                "Collections",
                "New Arrivals",
                "Contact"
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-[13px] text-white/75 hover:text-[#d4af37] transition-all duration-300 font-light tracking-wide"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Subscribe */}
          <div className="space-y-4">
            <h4 className="text-[11px] uppercase tracking-[0.35em] text-[#d4af37] font-semibold">
              Stay Updated
            </h4>

            <p className="text-[12px] text-white/55 leading-5 font-light">
              Receive exclusive offers and luxury collection updates.
            </p>

            <div className="relative mt-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-5 pr-14 text-[12px] text-white outline-none placeholder:text-white/30 focus:border-[#d4af37] transition-all"
              />

              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#d4af37] text-[#1b3022] w-9 h-9 rounded-full text-lg hover:scale-105 transition-all">
                →
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 pt-6">

          {/* Social */}
          <div className="flex items-center gap-6">
            {[
              "Instagram",
              "Youtube",
              "Facebook"
            ].map((social) => (
              <a
                key={social}
                href="#"
                className="text-[11px] tracking-[0.18em] uppercase text-white/55 hover:text-[#d4af37] transition-all duration-300"
              >
                {social}
              </a>
            ))}
          </div>

          {/* Payment Badge */}
          <div className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <span className="text-[9px] tracking-[0.25em] uppercase text-white/45 font-semibold">
              Secure Payment
            </span>
          </div>

          {/* Copyright */}
          <p className="text-[9px] tracking-[0.18em] uppercase text-white/35 text-center">
            © {new Date().getFullYear()} Rosh Jewels · All Rights Reserved
          </p>
        </div>
      </div>

      {/* Mobile Space */}
      <div className="h-14 lg:hidden"></div>
    </footer>
  );
}

export default Footer;