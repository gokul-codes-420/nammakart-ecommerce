import React from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";
import { useAppContext } from "@/context/AppContext";

const ProductCard = ({ product }) => {
  const { currency, router } = useAppContext();

  return (
    <div
      onClick={() => {
        router.push("/product/" + product._id);
        scrollTo(0, 0);
      }}
      className="flex flex-col items-start gap-1 w-full max-w-none cursor-pointer bg-white p-2 sm:p-2.5 rounded-xl border border-gray-100 hover:shadow-md transition-all duration-200"
    >
      <div className="cursor-pointer group relative bg-gray-50 rounded-lg w-full h-36 sm:h-44 md:h-52 flex items-center justify-center overflow-hidden">
        <Image
          src={product.image[0]}
          alt={product.name}
          className="group-hover:scale-105 transition duration-300 object-cover w-full h-full rounded-lg"
          width={800}
          height={800}
        />
        <button className="absolute top-1.5 right-1.5 bg-white/90 backdrop-blur-sm p-1.5 rounded-full shadow-sm hover:scale-110 transition">
          <Image className="h-3 w-3 sm:h-3.5 sm:w-3.5" src={assets.heart_icon} alt="heart_icon" />
        </button>
      </div>

      <p className="text-xs sm:text-sm md:text-base font-semibold text-gray-800 pt-1 w-full truncate">
        {product.name}
      </p>
      <p className="w-full text-[11px] sm:text-xs text-gray-500 truncate">
        {product.description}
      </p>

      <div className="flex items-center gap-1 sm:gap-1.5 mt-0.5">
        <span className="text-[10px] sm:text-xs bg-green-700 text-white font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
          4.5 ★
        </span>
        <span className="text-[10px] sm:text-xs text-gray-400 font-medium">
          (128)
        </span>
      </div>

      <div className="flex items-center justify-between w-full mt-1.5">
        <div>
          <p className="text-xs sm:text-sm md:text-base font-bold text-gray-900">
            {currency}
            {product.offerPrice}
          </p>
          {product.price > product.offerPrice && (
            <p className="text-[10px] sm:text-xs text-gray-400 line-through">
              {currency}{product.price}
            </p>
          )}
        </div>
        <button className="px-2.5 py-1 sm:px-3 sm:py-1.5 bg-[#2874f0] text-white rounded-md text-[10px] sm:text-xs font-semibold hover:bg-blue-700 transition shadow-sm">
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
