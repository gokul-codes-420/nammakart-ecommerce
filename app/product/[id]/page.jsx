"use client";
import { useEffect, useState } from "react";
import { assets } from "@/assets/assets";
import ProductCard from "@/components/ProductCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import Image from "next/image";
import { useParams } from "next/navigation";
import Loading from "@/components/Loading";
import { useAppContext } from "@/context/AppContext";
import React from "react";

const Product = () => {
  const { id } = useParams();

  const { products, router, addToCart, currency } = useAppContext();

  const [mainImage, setMainImage] = useState(null);
  const [productData, setProductData] = useState(null);

  const fetchProductData = async () => {
    const product = products.find((product) => product._id === id);
    setProductData(product);
  };

  useEffect(() => {
    fetchProductData();
  }, [id, products.length]);

  return productData ? (
    <>
      <Navbar />
      <div className="px-3 sm:px-6 md:px-16 lg:px-32 pt-6 md:pt-14 space-y-8 pb-28 md:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16">
          <div className="px-0 sm:px-5 lg:px-16 xl:px-20">
            <div className="rounded-xl overflow-hidden bg-gray-50 mb-3 border border-gray-200">
              <Image
                src={mainImage || productData.image[0]}
                alt={productData.name}
                className="w-full h-auto max-h-[380px] sm:max-h-[480px] object-contain p-2"
                width={1280}
                height={720}
              />
            </div>

            <div className="grid grid-cols-4 gap-2 sm:gap-4">
              {productData.image.map((image, index) => (
                <div
                  key={index}
                  onClick={() => setMainImage(image)}
                  className={`cursor-pointer rounded-lg overflow-hidden bg-gray-50 border transition ${
                    (mainImage || productData.image[0]) === image ? "border-[#2874f0] ring-2 ring-blue-100" : "border-gray-200"
                  }`}
                >
                  <Image
                    src={image}
                    alt="thumbnail"
                    className="w-full h-16 sm:h-20 object-cover"
                    width={200}
                    height={200}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <h1 className="text-base sm:text-lg md:text-[20px] font-bold text-[#212121] mb-3">
              {productData.name}
            </h1>
            
            <div className="flex flex-col gap-1.5 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-[#878787] font-medium text-xs sm:text-sm w-20 sm:w-24">Deal Price</span>
                <span className="text-xl sm:text-[26px] font-black text-[#212121]">
                  {currency}{productData.offerPrice.toLocaleString('en-IN', {minimumFractionDigits: 2})}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-[#878787] font-medium text-xs sm:text-sm w-20 sm:w-24">Offer Price</span>
                <span className="text-xs sm:text-sm text-[#878787] font-medium line-through decoration-[#878787]">
                  {currency}{(productData.offerPrice + 1000).toLocaleString('en-IN', {minimumFractionDigits: 2})}
                </span>
              </div>
              
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-[#878787] font-medium w-16 sm:w-20 md:w-24 text-[12px] md:text-base">MRP</span>
                <span className="text-[#878787] font-medium line-through decoration-[#878787] text-[12px] md:text-base">
                  {currency}{productData.price.toLocaleString('en-IN', {minimumFractionDigits: 2})}
                </span>
                <span className="text-[#878787] text-[10px] md:text-[13px]">(Inclusive of all taxes)</span>
                <span className="text-[#008c00] font-bold text-[11px] md:text-[14px] ml-1">
                  {Math.round(((productData.price - productData.offerPrice) / productData.price) * 100)}% OFF
                </span>
              </div>
            </div>
            
            <div className="bg-[#fcf1fa] border border-[#f5e6f3] rounded-t-md p-2.5 sm:p-3 flex items-center justify-between mt-4">
              <div className="flex flex-wrap items-center gap-2 md:gap-3">
                <div className="relative">
                  <div className="absolute inset-0 bg-[#d7218d] rounded-full blur-[2px] opacity-20"></div>
                  <div className="relative font-black italic leading-[0.85] text-center transform -rotate-[8deg] px-1 py-0.5" style={{ textShadow: "1px 1px 0px white, -1px -1px 0px white" }}>
                    <span className="text-[#d7218d] text-[8px] md:text-[10px] block">BEST</span>
                    <span className="text-[#d7218d] text-[9px] md:text-[12px] block tracking-tighter">PRICE</span>
                  </div>
                </div>
                <span className="text-[#008c00] font-extrabold text-[15px] sm:text-[18px]">
                  {currency}{(productData.offerPrice - 2025).toLocaleString('en-IN', {minimumFractionDigits: 2})}
                </span>
                <span className="text-[#212121] font-medium text-[11px] sm:text-[14px]">
                  with applicable <span className="text-blue-600 font-bold cursor-pointer">Offers</span>
                </span>
              </div>
            </div>
            
            <div className="border border-[#e0e0e0] rounded-b-md p-3 sm:p-4 bg-white mb-4">
              <div className="flex items-center gap-2 mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#ff7a00" stroke="#ff7a00" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                <h3 className="font-bold text-[14px] text-[#212121]">Payment Offers</h3>
              </div>
              
              <div className="mb-3">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-[12px] sm:text-[13px] font-medium text-[#666]">EMI Offers</span>
                  <span className="text-[12px] sm:text-[13px] font-bold text-blue-600 cursor-pointer">View All</span>
                </div>
                <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-hide">
                  <div className="min-w-[190px] border border-[#e0e0e0] rounded bg-white flex flex-col p-2 text-xs">
                    <p className="font-bold text-[#212121]">
                      {currency}{Math.round(productData.offerPrice / 6).toLocaleString('en-IN')}/6m
                    </p>
                    <p className="text-[10px] text-[#666] mt-1">IDFC BANK CREDIT CARD</p>
                  </div>
                  <div className="min-w-[190px] border border-[#e0e0e0] rounded bg-white flex flex-col p-2 text-xs">
                    <p className="font-bold text-[#212121]">
                      {currency}{Math.round(productData.offerPrice / 3).toLocaleString('en-IN')}/3m
                    </p>
                    <p className="text-[10px] text-[#666] mt-1">AXIS BANK CREDIT CARD</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="table-auto border-collapse w-full max-w-72 text-xs sm:text-sm">
                <tbody>
                  <tr>
                    <td className="text-gray-600 font-medium py-1">Brand</td>
                    <td className="text-gray-800 py-1">Generic</td>
                  </tr>
                  <tr>
                    <td className="text-gray-600 font-medium py-1">Category</td>
                    <td className="text-gray-800 py-1">{productData.category}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Desktop CTAs */}
            <div className="hidden md:flex flex-row items-center mt-8 gap-4">
              <button
                onClick={() => addToCart(productData._id)}
                className="w-full py-3.5 bg-gray-100 font-semibold text-gray-800 rounded-lg hover:bg-gray-200 transition"
              >
                Add to Cart
              </button>
              <button
                onClick={() => {
                  addToCart(productData._id);
                  router.push("/cart");
                }}
                className="w-full py-3.5 bg-orange-500 font-semibold text-white rounded-lg hover:bg-orange-600 transition"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>

        {/* Featured Products */}
        <div className="flex flex-col items-center pt-8">
          <div className="flex flex-col items-center mb-4 mt-8">
            <p className="text-xl sm:text-3xl font-bold">
              Featured <span className="text-orange-600">Products</span>
            </p>
            <div className="w-20 h-0.5 bg-orange-600 mt-2"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6 mt-4 pb-10 w-full">
            {products.slice(0, 5).map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
          </div>
          <button 
            onClick={() => router.push("/all-products")}
            className="px-6 py-2 border rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition"
          >
            See More
          </button>
        </div>
      </div>

      {/* Sticky Mobile CTA Bottom Bar */}
      <div className="md:hidden fixed bottom-12 left-0 right-0 z-40 bg-white border-t border-gray-200 p-2.5 flex items-center gap-2 shadow-lg">
        <button
          onClick={() => addToCart(productData._id)}
          className="flex-1 py-2.5 bg-gray-100 font-bold text-gray-800 text-xs rounded-lg active:scale-95 transition"
        >
          Add to Cart
        </button>
        <button
          onClick={() => {
            addToCart(productData._id);
            router.push("/cart");
          }}
          className="flex-1 py-2.5 bg-orange-500 font-bold text-white text-xs rounded-lg active:scale-95 transition shadow-sm"
        >
          Buy Now
        </button>
      </div>

      <Footer />
      <MobileBottomNav />
    </>
  ) : (
    <Loading />
  );
};

export default Product;
