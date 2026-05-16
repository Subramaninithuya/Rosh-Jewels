import React from "react";
// Images import
import img1 from "./image1.jpg";
import img2 from "./image2.jpg";
import img3 from "./image3.jpg";
import img4 from "./image4.jpg";
import img5 from "./image5.jpg";

function ProductSections() {
  const products = [
    { id: 1, name: "Golden Aura Ring", price: "4,500", oldPrice: "5,200", img: img1 },
    { id: 2, name: "Royal Emerald Set", price: "12,900", oldPrice: "15,000", img: img2 },
    { id: 3, name: "Pearl Grace Necklace", price: "8,200", oldPrice: "9,500", img: img3 },
    { id: 4, name: "Diamond Drop Earrings", price: "22,000", oldPrice: "25,000", img: img4 },
    { id: 5, name: "Classic Gold Bangle", price: "18,500", oldPrice: "20,000", img: img5 },
  ];

  // Product Card Component (Reusable for both sections)
  const ProductCard = ({ item }) => (
    <div className="min-w-[280px] md:min-w-0 snap-start group flex flex-col h-full bg-white p-2 md:p-0">
      <div className="relative overflow-hidden aspect-[3/4] bg-[#f7f7f7] rounded-sm">
        <img 
          src={item.img} 
          alt={item.name} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <span className="absolute bottom-3 left-3 bg-[#1b3022] text-[#d4af37] text-[10px] px-3 py-1 font-bold uppercase tracking-widest">
          Sale
        </span>
        <div className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm text-[9px] px-2 py-1 font-bold text-gray-600 uppercase">
          Immediate Dispatch
        </div>
      </div>
      
      <div className="mt-4 flex flex-col flex-grow">
        <h3 className="text-sm font-semibold text-[#1b3022] group-hover:text-[#c5a021] transition line-clamp-1 uppercase tracking-wider">
          {item.name}
        </h3>
        <div className="mt-2 flex flex-col">
          <span className="text-gray-400 line-through text-xs italic">Rs. {item.oldPrice}</span>
          <span className="text-[#1b3022] font-bold text-base">From Rs. {item.price}</span>
        </div>
        <button className="w-full mt-4 border border-[#1b3022] py-2.5 text-[10px] font-bold uppercase tracking-widest hover:bg-[#1b3022] hover:text-white transition-all duration-300">
          Choose Options
        </button>
      </div>
    </div>
  );

  return (
    <div className="bg-[#fdfdfb] font-sans selection:bg-[#c5a021] selection:text-white">
      
      {/* --- SECTION 1: NEW LAUNCHES --- */}
      <section className="max-w-[1400px] mx-auto py-16 md:pt-24 md:pb-12">
        <div className="px-6 md:px-10 mb-10 text-center md:text-left">
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-[#1b3022] uppercase tracking-tight">
              New Launches
            </h2>
            <div className="w-12 h-1 bg-[#c5a021] mt-3 mx-auto md:mx-0"></div>
        </div>

        <div className="flex overflow-x-auto md:grid md:grid-cols-5 gap-4 md:gap-8 px-6 md:px-10 pb-8 scrollbar-hide snap-x snap-mandatory">
          {products.map((item) => <ProductCard key={item.id} item={item} />)}
        </div>

        <div className="flex justify-center mt-6">
            <button className="bg-[#111] text-white px-12 py-3 text-[12px] font-bold uppercase tracking-[0.2em] hover:bg-[#c5a021] transition-all shadow-md">
                View all
            </button>
        </div>
      </section>

      {/* --- SECTION 2: EXCLUSIVE / BEST DEAL COLLECTIONS --- */}
      <section className="max-w-[1400px] mx-auto py-16 md:py-20 border-t border-gray-100">
        <div className="px-6 md:px-10 mb-10 text-center md:text-left">
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-[#1b3022] uppercase tracking-tight">
              Best Deal Collections
            </h2>
            <p className="text-gray-500 text-xs mt-2">Price dropped to your favourite outfit collections</p>
            <div className="w-12 h-1 bg-[#c5a021] mt-3 mx-auto md:mx-0"></div>
        </div>

        <div className="flex overflow-x-auto md:grid md:grid-cols-5 gap-4 md:gap-8 px-6 md:px-10 pb-8 scrollbar-hide snap-x snap-mandatory">
          {/* Using same products for demo, neenga exclusiveProducts array create panni mathikalam */}
          {products.map((item) => <ProductCard key={`exclusive-${item.id}`} item={item} />)}
        </div>

        <div className="flex justify-center mt-6">
            <button className="bg-[#111] text-white px-12 py-3 text-[12px] font-bold uppercase tracking-[0.2em] hover:bg-[#c5a021] transition-all shadow-md">
                View all
            </button>
        </div>
      </section>

      {/* --- SECTION 3: FASHION MOOD --- */}
      <section className="py-24 px-6 bg-[#f7f7f5]">
         <div className="text-center mb-16">
            <h2 className="text-[#1b3022] text-3xl md:text-5xl font-serif font-light tracking-tight">
               What's Your <span className="italic font-normal text-[#c5a021]">Fashion Mood?</span>
            </h2>
            <p className="text-gray-400 text-[10px] tracking-[0.3em] uppercase mt-4">Curated for your unique style</p>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
            <div className="group relative aspect-square overflow-hidden cursor-pointer shadow-lg">
                <img src={img2} className="w-full h-full object-cover transition duration-1000 group-hover:scale-110" alt="Mood"/>
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <h3 className="text-white font-serif text-2xl md:text-3xl italic border-b border-white/40 pb-2">Royal & Traditional</h3>
                </div>
            </div>
            
            <div className="group relative aspect-square overflow-hidden cursor-pointer shadow-lg">
                <img src={img3} className="w-full h-full object-cover transition duration-1000 group-hover:scale-110" alt="Mood"/>
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <h3 className="text-white font-serif text-2xl md:text-3xl italic border-b border-white/40 pb-2 font-bold text-[#d4af37]">Minimalist Chic</h3>
                </div>
            </div>
            
            <div className="group relative aspect-square overflow-hidden cursor-pointer shadow-lg">
                <img src={img5} className="w-full h-full object-cover transition duration-1000 group-hover:scale-110" alt="Mood"/>
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <h3 className="text-white font-serif text-2xl md:text-3xl italic border-b border-white/40 pb-2">Bold & Modern</h3>
                </div>
            </div>
         </div>
      </section>
      {/* --- SECTION 4: THE WALL OF LOVE (New Launches Style) --- */}
<section className="max-w-[1400px] mx-auto py-16 md:py-24 border-t border-gray-100">
  <div className="px-6 md:px-10 mb-12 text-center md:text-left">
    <h2 className="text-2xl md:text-4xl font-serif font-bold text-[#1b3022] uppercase tracking-tight">
      The Wall of Love !
    </h2>
    <div className="w-12 h-1 bg-[#c5a021] mt-3 mx-auto md:mx-0"></div>
  </div>

  {/* Feedback Grid: Same as Product Grid */}
  <div className="flex overflow-x-auto md:grid md:grid-cols-5 gap-4 md:gap-8 px-6 md:px-10 pb-8 scrollbar-hide snap-x snap-mandatory">
    
    {[
      { name: "Varshi", text: "Beautiful anti-tarnish jewelry from your label. Quality is super good.", img: img1 },
      { name: "Vaishu", text: "The shine is amazing even after weeks of regular usage. Loved it!", img: img2 },
      { name: "Monisha", text: "Great quality! Very comfortable and looks absolutely premium.", img: img3 },
      { name: "Ananya", text: "Perfect for daily wear. The gold finish looks very authentic.", img: img4 },
      { name: "Deepika", text: "Fast delivery and the packaging was so aesthetic. Five stars!", img: img5 }
    ].map((user, index) => (
      <div key={index} className="min-w-[280px] md:min-w-0 snap-start group flex flex-col h-full bg-white border border-gray-100 p-4">
        
        {/* Square Image Container - Exactly like your product grid */}
        <div className="relative overflow-hidden aspect-square bg-[#f7f7f7] rounded-sm">
          <img 
            src={user.img} 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
            alt={user.name}
          />
          {/* Rating Tag */}
          <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-[#c5a021] text-[10px] px-2 py-1 font-bold flex gap-0.5">
            <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
          </div>
        </div>

        {/* Feedback Info */}
        <div className="mt-5 flex flex-col flex-grow">
          <h3 className="text-sm font-semibold text-[#1b3022] uppercase tracking-widest">
            {user.name}
          </h3>
          <div className="w-6 h-[1px] bg-[#c5a021] my-2"></div>
          <p className="text-gray-500 text-[12px] leading-relaxed italic line-clamp-3 mt-1">
            "{user.text}"
          </p>
          
          <button className="w-full mt-auto pt-4 text-[10px] font-bold uppercase tracking-widest text-[#1b3022] text-left hover:text-[#c5a021] transition-colors">
            Shop the look →
          </button>
        </div>
      </div>
    ))}

  </div>
</section>
{/* --- SECTION 5: SHOP OUR INSTAGRAM (Rosh Jewels Aesthetic) --- */}
<section className="py-20 md:py-32 px-6 bg-[#fdfdfb] overflow-hidden">
  <div className="max-w-[1400px] mx-auto">
    
    {/* Heading */}
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-serif text-[#1b3022] tracking-tight">
        Shop our Instagram
      </h2>
      <p className="text-gray-400 text-[11px] tracking-[0.2em] uppercase mt-4">
        Follow @rosh_jewels for the latest anti-tarnish drops
      </p>
    </div>

    {/* Instagram Reel Grid */}
    <div className="relative group">
      <div className="flex overflow-x-auto md:grid md:grid-cols-5 gap-4 scrollbar-hide snap-x snap-mandatory">
        
        {[
          { name: "Golden Aura Ring", price: "4,500", views: "124K" },
          { name: "Emerald Grace Set", price: "12,900", views: "210K" },
          { name: "Classic Gold Bangle", price: "8,200", views: "95K" },
          { name: "Minimalist Studs", price: "2,400", views: "312K" },
          { name: "Vintage Pearl Drop", price: "6,800", views: "180K" }
        ].map((post, index) => (
          <div key={index} className="min-w-[280px] md:min-w-0 snap-start relative aspect-[9/16] overflow-hidden rounded-sm shadow-md">
            
            {/* Colorful Blur Background - Rosh Jewels Theme (Gold & Green Mix) */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#1b3022] via-[#c5a021]/30 to-[#fdfdfb] animate-pulse">
               {/* Aesthetic Colorful Blur Overlay */}
               <div className="w-full h-full backdrop-blur-[60px] bg-white/10 mix-blend-overlay"></div>
            </div>

            {/* Play/View Count (Bottom Left) */}
            <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white text-[10px] font-bold z-10 bg-black/20 px-2 py-1 rounded-full backdrop-blur-sm">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
                <path d="M8 5v14l11-7z" />
              </svg>
              <span className="tracking-widest">{post.views}</span>
            </div>

            {/* Product Tag - Premium Styling */}
            <div className="absolute bottom-4 right-4 left-4 z-20">
               <div className="bg-white/90 backdrop-blur-xl p-3 rounded-sm border border-[#c5a021]/20 flex items-center gap-3 transition-all duration-500 hover:bg-[#1b3022] group/card">
                  <div className="w-10 h-10 bg-[#f7f7f7] rounded-sm overflow-hidden flex-shrink-0 border border-gray-100">
                     {/* Your Jewelry Thumbnail */}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[#1b3022] group-hover/card:text-white text-[10px] font-bold uppercase tracking-tight truncate w-28 transition-colors">
                      {post.name}
                    </span>
                    <span className="text-[#c5a021] text-[10px] font-semibold transition-colors">
                      Rs. {post.price}
                    </span>
                  </div>
               </div>
            </div>

          </div>
        ))}

      </div>

      {/* Navigation Arrows */}
      <button className="hidden md:flex absolute top-1/2 -left-5 -translate-y-1/2 w-10 h-10 bg-white shadow-lg rounded-full items-center justify-center text-[#1b3022] hover:bg-[#1b3022] hover:text-white transition-all z-30">
        <span className="text-xl">‹</span>
      </button>
      <button className="hidden md:flex absolute top-1/2 -right-5 -translate-y-1/2 w-10 h-10 bg-white shadow-lg rounded-full items-center justify-center text-[#1b3022] hover:bg-[#1b3022] hover:text-white transition-all z-30">
        <span className="text-xl">›</span>
      </button>
    </div>

  </div>
</section>

    </div>
  );
}

export default ProductSections;