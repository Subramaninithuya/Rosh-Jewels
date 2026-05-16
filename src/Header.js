import React, { useState } from "react";
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  User, 
  Truck, 
  Menu, 
  X,
  Home,
  LayoutGrid,
  Sparkles
} from "lucide-react";
import logo from "./logo.jpg";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#" },
    { name: "Collections", href: "#" },
    { name: "New Arrivals", href: "#" },
  ];

  return (
    <>
      <header className="w-full bg-[#fdfdfb] shadow-sm sticky top-0 z-50">
        {/* --- Top Bar (Quotes) --- */}
        <div className="bg-[#1b3022] text-[#d4af37] py-1.5 px-6 text-[11px] md:text-xs tracking-[0.2em] text-center uppercase font-medium">
          Crafting Your Dreams into Timeless Jewelry
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between py-3 lg:py-5">
            
            {/* 1. Logo Section */}
            <div className="flex items-center gap-2 md:gap-4 shrink-0">
              <img
                src={logo}
                alt="Rosh Jewels"
                className="w-10 h-10 md:w-14 md:h-14 rounded-full border border-[#c5a021]/30"
              />
              <div className="hidden sm:flex flex-col">
                <span className="text-xl font-serif font-bold text-[#1b3022] leading-none tracking-tight">ROSH</span>
                <span className="text-[10px] font-semibold text-[#c5a021] tracking-[0.3em] uppercase">Jewels</span>
              </div>
            </div>

            {/* 2. Search Box (Now Before Nav) */}
            <div className="flex-1 max-w-xs mx-4 lg:mx-8">
              <div className="flex items-center bg-gray-50 px-4 py-2 rounded-lg border border-gray-100 focus-within:border-[#c5a021] transition-all group">
                <Search size={16} className="text-gray-400 group-focus-within:text-[#c5a021]" />
                <input 
                  type="text" 
                  placeholder="Search designs..." 
                  className="bg-transparent border-none outline-none text-sm w-full px-3 text-[#1b3022] placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* 3. Desktop Navigation */}
            <nav className="hidden xl:block">
              <ul className="flex items-center gap-8">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-[#1b3022] font-semibold text-[13px] uppercase tracking-widest hover:text-[#c5a021] transition">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* 4. Action Icons */}
            <div className="flex items-center gap-3 md:gap-5 ml-4">
              <button className="hidden md:block hover:text-[#c5a021] text-[#1b3022] transition"><User size={20} /></button>
              <button className="hover:text-[#c5a021] text-[#1b3022] transition relative">
                <Heart size={20} />
                <span className="absolute -top-1.5 -right-1.5 bg-[#c5a021] text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center">0</span>
              </button>
              <button className="hover:text-[#c5a021] text-[#1b3022] transition relative">
                <ShoppingBag size={20} />
                <span className="absolute -top-1.5 -right-1.5 bg-[#1b3022] text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold">0</span>
              </button>
              {/* Track Order Icon Added Here */}
              <button title="Track Order" className="hover:text-[#c5a021] text-[#1b3022] transition">
                <Truck size={20} />
              </button>
              
              {/* Mobile Menu Toggle */}
              <button className="xl:hidden text-[#1b3022]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Side Menu */}
        {isMenuOpen && (
          <div className="xl:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-50" onClick={() => setIsMenuOpen(false)}>
            <div className="bg-white w-72 h-full p-6 animate-slide-in-right" onClick={e => e.stopPropagation()}>
              <div className="flex justify-between items-center mb-10">
                <span className="font-serif font-bold text-[#1b3022]">ROSH JEWELS</span>
                <X size={20} onClick={() => setIsMenuOpen(false)} />
              </div>
              <ul className="space-y-6">
                {navLinks.map(link => (
                  <li key={link.name}>
                    <a href={link.href} className="text-lg font-medium text-[#1b3022] block border-b border-gray-50 pb-2">{link.name}</a>
                  </li>
                ))}
                <li><a href="#" className="flex items-center gap-3 text-[#c5a021] font-bold"><User size={20}/> Login / Register</a></li>
              </ul>
            </div>
          </div>
        )}
      </header>

      {/* --- Professional Mobile Bottom Navigation --- */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <button className="flex flex-col items-center gap-1 text-[#c5a021]">
          <Home size={20} />
          <span className="text-[10px] font-bold uppercase">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400">
          <LayoutGrid size={20} />
          <span className="text-[10px] uppercase font-medium">Categories</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400">
          <Sparkles size={20} />
          <span className="text-[10px] uppercase font-medium">New</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400">
          <User size={20} />
          <span className="text-[10px] uppercase font-medium">Account</span>
        </button>
      </div>
    </>
  );
}

export default Header;