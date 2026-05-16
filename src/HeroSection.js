import React from "react";
import heroVideo from "./hero.mp4";

function HeroSection() {
  return (
    <section className="relative w-full h-[80vh] md:h-[95vh] overflow-hidden bg-black flex items-center justify-center">
      
      {/* 1. Background Video with subtle zoom effect */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover scale-105 opacity-80"
      >
        <source src={heroVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* 2. Professional Gradient Overlay */}
      {/* Edhuva irundhalum text clear-ah theriya indha overlay help pannum */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/70"></div>

      {/* 3. Centralized Content Area */}
      <div className="relative z-10 text-center px-4 max-w-5xl">
        
        {/* Subtle Brand Tag */}
        <div className="flex items-center justify-center gap-3 mb-6 animate-fade-in">
          <div className="h-[1px] w-8 bg-[#c5a021]"></div>
          <span className="text-[#c5a021] text-[10px] md:text-xs tracking-[0.5em] uppercase font-bold">
            ESTD 2024 • ROSH JEWELS
          </span>
          <div className="h-[1px] w-8 bg-[#c5a021]"></div>
        </div>

        {/* Main Heading - Professional Serif Font */}
        <h1 className="text-white text-5xl md:text-8xl font-serif font-medium leading-[1.1] mb-8 tracking-tight">
          Where Every Detail <br />
          <span className="italic font-light text-gray-200">Tells a Story.</span>
        </h1>

        {/* Subtext - Clean & Spaced */}
        <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto mb-12 tracking-wide font-light leading-relaxed">
          Discover the perfect blend of tradition and modern elegance. <br className="hidden md:block" /> 
          Handcrafted jewelry designed to celebrate your most precious moments.
        </p>

        {/* Professional Buttons */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <button className="bg-[#c5a021] hover:bg-[#b08d1a] text-white px-12 py-4 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 shadow-2xl min-w-[200px]">
            Shop Now
          </button>
          
          <button className="group relative overflow-hidden border border-white/30 px-12 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-white min-w-[200px]">
            <span className="relative z-10">New Arrivals</span>
            <div className="absolute inset-0 bg-white translate-y-full transition-transform duration-300 group-hover:translate-y-0"></div>
            <span className="absolute inset-0 z-20 flex items-center justify-center text-black opacity-0 transition-opacity duration-300 group-hover:opacity-100">
               New Arrivals
            </span>
          </button>
        </div>
      </div>

      {/* 4. Bottom Decorative Element */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#c5a021] to-transparent"></div>
        <span className="text-white/40 text-[9px] tracking-[0.4em] uppercase">Explore</span>
      </div>

    </section>
  );
}

export default HeroSection;