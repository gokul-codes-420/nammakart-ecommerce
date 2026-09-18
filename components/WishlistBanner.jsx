"use client";
import React from "react";
import { useAppContext } from "@/context/AppContext";

const WishlistBanner = ({ title = "Add to your wishlist", items = [] }) => {
  const { router } = useAppContext();

  // Default items if none passed (matching user's screenshot exactly!)
  const defaultItems = [
    {
      id: 1,
      name: "Shop now",
      offer: "From ₹299",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80",
      link: "/deals/1",
    },
    {
      id: 2,
      name: "DDecora",
      offer: "Starts at ₹85",
      image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=600&auto=format&fit=crop&q=80",
      link: "/category/Under%20%E2%82%B9500",
    },
    {
      id: 3,
      name: "Best Brands",
      offer: "Under ₹279",
      image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop&q=80",
      link: "/deals/3",
    },
    {
      id: 4,
      name: "Everything you need for pooja",
      offer: "From ₹15",
      image: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=600&auto=format&fit=crop&q=80",
      link: "/category/Under%20%E2%82%B9500",
    },
  ];

  const displayItems = items.length > 0 ? items : defaultItems;

  return (
    <div className="w-full my-6">
      {/* Outer Banner Box with Amber background */}
      <div className="w-full bg-[#ffcd38] rounded-2xl p-3 sm:p-5 shadow-sm relative overflow-hidden">
        {/* Top Header Row with title & sparkle */}
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-base sm:text-xl font-bold text-gray-900 tracking-tight">
            {title}
          </h2>
          <div className="text-white text-xl sm:text-2xl drop-shadow">✨</div>
        </div>

        {/* Inner Card Container - White Box with 4-column Grid */}
        <div className="w-full bg-white rounded-xl p-3 sm:p-4 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 border border-amber-200/50 shadow-inner">
          {displayItems.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                router.push(item.link);
                window.scrollTo(0, 0);
              }}
              className="flex flex-col cursor-pointer group hover:opacity-95 transition"
            >
              {/* Product Image Holder */}
              <div className="w-full h-40 sm:h-52 bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center p-2 border border-gray-100 relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 rounded-md"
                />
              </div>

              {/* Title & Offer Subtitle */}
              <div className="mt-2 text-left px-0.5">
                <p className="text-xs sm:text-sm font-medium text-gray-800 line-clamp-1">
                  {item.name}
                </p>
                <p className="text-xs sm:text-base font-bold text-black mt-0.5">
                  {item.offer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WishlistBanner;
