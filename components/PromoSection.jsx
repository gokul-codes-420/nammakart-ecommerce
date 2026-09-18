import React from 'react';
import { useAppContext } from "@/context/AppContext";

const PromoSection = () => {
  const { router } = useAppContext();

  const nearbyProducts = [
    {
      id: 1,
      name: "Grab Big Discounts!",
      offer: "Min. 40% Off",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Best Deal Ever",
      offer: "From ₹299",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "Comraded Tees & Casuals",
      offer: "Under ₹399",
      image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: 4,
      name: "Milton, Cello & Essentials",
      offer: "From ₹129",
      image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop",
    }
  ];

  return (
    <div className="w-full flex flex-col gap-6 py-4">
      {/* Top Professional Banner */}
      <div className="w-full bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 rounded-xl overflow-hidden relative flex flex-col md:flex-row items-center justify-between p-6 md:px-10 shadow-sm border border-blue-900/40 text-white">
        {/* Left Content */}
        <div className="flex flex-col items-center md:items-start z-10 space-y-2 relative max-w-md">
          <span className="bg-blue-500/30 text-blue-200 text-xs font-semibold px-3 py-1 rounded-full border border-blue-400/30">
            Limited Time Offers
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white text-center md:text-left">
            Mega Savings Event
          </h2>
          <p className="text-xs md:text-sm text-blue-100/90 text-center md:text-left font-medium">
            Unlock exclusive discounts on top brands across fashion, electronics, and daily home essentials.
          </p>
        </div>

        {/* Right Content - Action Button */}
        <div className="z-10 mt-4 md:mt-0 flex items-center gap-3">
          <button 
            onClick={() => router.push('/deals/1')}
            className="bg-white hover:bg-blue-50 text-blue-700 font-bold px-6 py-2.5 rounded-lg text-xs sm:text-sm transition shadow-md flex items-center gap-2"
          >
            <span>Explore All Deals</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Popular nearby Section */}
      <div className="w-full bg-slate-900 rounded-xl p-4 md:p-6 shadow-sm border border-slate-800">
        <div className="flex items-center justify-between mb-4 px-1">
          <h3 className="text-white text-lg md:text-xl font-bold tracking-tight">Popular Collections</h3>
          <span className="text-slate-400 text-xs font-normal">Select a collection to view 20+ products</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-stretch">
          {nearbyProducts.map((product) => (
            <div 
              key={product.id} 
              onClick={() => {
                router.push(`/deals/${product.id}`);
                window.scrollTo(0, 0);
              }}
              className="bg-white rounded-lg overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition cursor-pointer h-full group flex flex-col"
            >
              {/* Image Container */}
              <div className="w-full h-44 md:h-52 bg-gray-50 overflow-hidden relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 bg-slate-900/80 text-white text-[10px] font-medium px-2 py-0.5 rounded shadow">
                  20 Items
                </div>
              </div>

              {/* Product Info */}
              <div className="p-3 bg-white flex flex-col justify-between flex-grow">
                <div>
                  <p className="text-xs sm:text-sm text-gray-900 font-semibold line-clamp-1 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </p>
                  <p className="font-bold text-blue-600 text-xs sm:text-sm mt-0.5">
                    {product.offer}
                  </p>
                </div>
                <div className="mt-2 text-[11px] text-gray-500 font-medium flex items-center justify-between border-t border-gray-100 pt-2">
                  <span>Explore items</span>
                  <span className="text-blue-600 font-bold group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PromoSection;
