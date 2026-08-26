import React from 'react';

const PromoSection = () => {
  const nearbyProducts = [
    {
      id: 1,
      name: "Grab Big Discounts!",
      offer: "Min.40% Off",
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
      name: "Comraded Tee, Round Neck...",
      offer: "Under ₹399",
      image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: 4,
      name: "Milton, Cello & more",
      offer: "From ₹129",
      image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop",
    }
  ];

  return (
    <div className="w-full flex flex-col gap-6 py-4">
      {/* Top Banner */}
      <div className="w-full bg-gradient-to-r from-blue-700 via-blue-600 to-blue-800 rounded-xl overflow-hidden relative flex flex-col md:flex-row items-center justify-between p-6 md:px-12 shadow-md">
        {/* Background decorative elements */}
        <div className="absolute top-4 left-10 w-16 h-16 bg-yellow-400 rounded-full blur-xl opacity-60"></div>
        <div className="absolute bottom-4 right-1/4 text-pink-300 text-3xl">✨</div>
        <div className="absolute top-6 left-1/4 text-pink-300 text-2xl">✨</div>

        {/* Left Content */}
        <div className="flex flex-col items-center md:items-start z-10 space-y-3 relative">
          <div className="bg-yellow-400 p-2 border-2 border-black font-black text-black text-3xl md:text-5xl leading-none text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform -rotate-2">
            <div className="tracking-tighter">SASA</div>
            <div className="tracking-tighter">LELE</div>
          </div>
          <div className="flex flex-col items-center md:items-start mt-2">
            <div className="bg-white text-black font-bold px-4 py-1 rounded-t-md text-sm shadow-md border border-gray-200">
              Starts on 9<sup className="text-[10px]">TH</sup> MAY
            </div>
            <div className="bg-black text-white font-bold px-4 py-1.5 rounded-b-md text-sm shadow-md border border-black">
              Early Access: 8<sup className="text-[10px]">TH</sup> May
            </div>
          </div>
        </div>

        {/* Middle Content */}
        <div className="flex flex-col items-center justify-center z-10 my-6 md:my-0">
          <h2 className="text-white font-black text-3xl md:text-5xl italic tracking-wide text-center">
            CHEATSHEET
          </h2>
          <h2 className="text-yellow-400 font-black text-4xl md:text-6xl italic tracking-wider text-center drop-shadow-md">
            REVEALED
          </h2>
          <button className="mt-4 bg-white text-blue-700 p-3 rounded-full hover:bg-gray-100 transition shadow-lg flex items-center justify-center w-14 h-14">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Right Content - 3D Character Placeholder */}
        <div className="hidden md:flex flex-col items-center justify-end h-full z-10 relative">
          <img
            src="https://raw.githubusercontent.com/avinashdm/gs-images/main/quickcart/boy_with_laptop_image.png"
            alt="Character"
            className="h-48 md:h-56 object-contain"
          />
        </div>
      </div>

      {/* Bottom Section - Popular nearby */}
      <div className="w-full bg-[#1e61f0] rounded-xl p-4 md:p-6 shadow-md relative">
        {/* Peeking character */}
        <div className="absolute -top-6 right-8 md:right-16 w-20 h-20 overflow-hidden hidden md:block">
          <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center border-4 border-yellow-400 transform translate-y-8 shadow-inner">
            <div className="w-12 h-4 bg-black rounded-full flex items-center justify-between px-1 mb-4">
              <div className="w-4 h-4 bg-white rounded-full"></div>
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>
        </div>

        <h3 className="text-white text-xl md:text-2xl font-bold mb-4 ml-2">Popular nearby</h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-stretch">
          {nearbyProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow flex flex-col hover:shadow-lg transition cursor-pointer h-full">
              {/* Image Container with fixed uniform height & width */}
              <div className="w-full h-48 md:h-56 bg-gray-100 overflow-hidden relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transform hover:scale-105 transition duration-300"
                />
              </div>
              {/* Product Info */}
              <div className="p-3 md:p-4 bg-white flex flex-col justify-between flex-grow">
                <p className="text-sm text-gray-800 font-medium line-clamp-1 mb-1">{product.name}</p>
                <p className="font-bold text-black text-sm md:text-base">{product.offer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PromoSection;
