"use client";
import { useEffect, useState } from "react";
import { assets } from "@/assets/assets";
import ProductCard from "@/components/ProductCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
      <div className="px-6 md:px-16 lg:px-32 pt-14 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          <div className="px-5 lg:px-16 xl:px-20">
            <div className="rounded-lg overflow-hidden bg-gray-500/10 mb-4">
              <Image
                src={mainImage || productData.image[0]}
                alt="alt"
                className="w-full h-auto object-cover mix-blend-multiply"
                width={1280}
                height={720}
              />
            </div>

            <div className="grid grid-cols-4 gap-4">
              {productData.image.map((image, index) => (
                <div
                  key={index}
                  onClick={() => setMainImage(image)}
                  className="cursor-pointer rounded-lg overflow-hidden bg-gray-500/10"
                >
                  <Image
                    src={image}
                    alt="alt"
                    className="w-full h-auto object-cover mix-blend-multiply"
                    width={1280}
                    height={720}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <h1 className="text-[18px] md:text-[20px] font-bold text-[#212121] mb-4">
              {productData.name}
            </h1>
            
            <div className="flex flex-col gap-2 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-[#878787] font-medium w-24">Deal Price</span>
                <span className="text-[26px] font-black text-[#212121]">
                  {currency}{productData.offerPrice.toLocaleString('en-IN', {minimumFractionDigits: 2})}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-[#878787] font-medium w-24">Offer Price</span>
                <span className="text-[#878787] font-medium line-through decoration-[#878787]">
                  {currency}{(productData.offerPrice + 1000).toLocaleString('en-IN', {minimumFractionDigits: 2})}
                </span>
              </div>
              
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-[#878787] font-medium w-20 md:w-24 text-[14px] md:text-base">MRP</span>
                <span className="text-[#878787] font-medium line-through decoration-[#878787] text-[14px] md:text-base">
                  {currency}{productData.price.toLocaleString('en-IN', {minimumFractionDigits: 2})}
                </span>
                <span className="text-[#878787] text-[11px] md:text-[13px]">(Inclusive of all taxes)</span>
                <span className="text-[#008c00] font-bold text-[12px] md:text-[14px] ml-1 md:ml-2">
                  {Math.round(((productData.price - productData.offerPrice) / productData.price) * 100)}% OFF
                </span>
              </div>
            </div>
            
            <div className="bg-[#fcf1fa] border border-[#f5e6f3] rounded-t-md p-3 flex items-center justify-between mt-6">
              <div className="flex flex-wrap items-center gap-2 md:gap-3">
                <div className="relative">
                  <div className="absolute inset-0 bg-[#d7218d] rounded-full blur-[2px] opacity-20"></div>
                  <div className="relative font-black italic leading-[0.85] text-center transform -rotate-[8deg] px-1 py-0.5" style={{ textShadow: "1px 1px 0px white, -1px -1px 0px white, 1px -1px 0px white, -1px 1px 0px white" }}>
                    <span className="text-[#d7218d] text-[8px] md:text-[10px] block">BEST</span>
                    <span className="text-[#d7218d] text-[10px] md:text-[12px] block tracking-tighter">PRICE</span>
                  </div>
                </div>
                <span className="text-[#008c00] font-extrabold text-[16px] md:text-[18px]">
                  {currency}{(productData.offerPrice - 2025).toLocaleString('en-IN', {minimumFractionDigits: 2})}
                </span>
                <span className="text-[#212121] font-medium text-[12px] md:text-[14px]">
                  with all applicable <span className="text-blue-600 font-bold cursor-pointer">Offers</span>
                </span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2874f0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform -rotate-90 hidden sm:block"><path d="m18 15-6-6-6 6"/></svg>
            </div>
            
            <div className="border border-[#e0e0e0] rounded-b-md p-4 bg-white mb-4">
              <div className="flex items-center gap-2 mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#ff7a00" stroke="#ff7a00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                <h3 className="font-bold text-[15px] text-[#212121]">Payment Offers</h3>
              </div>
              
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[13px] font-medium text-[#666]">EMI Offers</span>
                  <span className="text-[13px] font-bold text-blue-600 cursor-pointer">View All</span>
                </div>
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                  <div className="min-w-[210px] border border-[#e0e0e0] rounded bg-white flex flex-col">
                    <div className="p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-5 h-5 border rounded bg-gray-50 flex items-center justify-center">
                          <span className="text-[10px] text-gray-500 font-bold">🏛️</span>
                        </div>
                        <p className="font-bold text-[#212121] text-[13px]">
                          {currency}{Math.round(productData.offerPrice / 6).toLocaleString('en-IN', {minimumFractionDigits: 2})}/6m
                        </p>
                      </div>
                      <p className="text-[11px] text-[#666] leading-tight mt-1 pl-7">IDFC BANK CREDIT CARD - No Cost EMI</p>
                    </div>
                    <div className="bg-[#f5f7f2] p-2 mt-auto text-[11px] text-[#666] border-t border-[#e0e0e0]">
                      Effective Price: <span className="text-[#008c00] font-bold">{currency}{(productData.offerPrice - 2025).toLocaleString('en-IN', {minimumFractionDigits: 2})}</span>
                    </div>
                  </div>
                  
                  <div className="min-w-[210px] border border-[#e0e0e0] rounded bg-white flex flex-col">
                    <div className="p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-5 h-5 border rounded bg-gray-50 flex items-center justify-center">
                          <span className="text-[10px] text-gray-500 font-bold">🏛️</span>
                        </div>
                        <p className="font-bold text-[#212121] text-[13px]">
                          {currency}{Math.round(productData.offerPrice / 3).toLocaleString('en-IN', {minimumFractionDigits: 2})}/3m
                        </p>
                      </div>
                      <p className="text-[11px] text-[#666] leading-tight mt-1 pl-7">IDFC BANK CREDIT CARD - No Cost EMI</p>
                    </div>
                    <div className="bg-[#f5f7f2] p-2 mt-auto text-[11px] text-[#666] border-t border-[#e0e0e0]">
                      Effective Price: <span className="text-[#008c00] font-bold">{currency}{(productData.offerPrice - 2025).toLocaleString('en-IN', {minimumFractionDigits: 2})}</span>
                    </div>
                  </div>
                  
                  <div className="min-w-[210px] border border-[#e0e0e0] rounded bg-white flex flex-col">
                    <div className="p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-5 h-5 border-t border-b border-red-500 bg-white flex items-center justify-center text-[6px] font-bold text-red-500">IND</div>
                        <p className="font-bold text-[#212121] text-[13px]">
                          {currency}{Math.round(productData.offerPrice / 6).toLocaleString('en-IN', {minimumFractionDigits: 2})}/6m
                        </p>
                      </div>
                      <p className="text-[11px] text-[#666] leading-tight mt-1 pl-7">INDUSIND BANK CREDIT CARD - No...</p>
                    </div>
                    <div className="bg-[#f5f7f2] p-2 mt-auto text-[11px] text-[#666] border-t border-[#e0e0e0]">
                      Effective Price: <span className="text-[#008c00] font-bold">{currency}{(productData.offerPrice - 2025).toLocaleString('en-IN', {minimumFractionDigits: 2})}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2 mt-1">
                  <span className="text-[13px] font-medium text-[#666]">Bank Offers</span>
                  <span className="text-[13px] font-bold text-blue-600 cursor-pointer">View All</span>
                </div>
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                  <div className="min-w-[210px] border border-[#e0e0e0] rounded bg-white flex flex-col">
                    <div className="p-3 flex items-center gap-2">
                      <div className="bg-[#0072bc] rounded-full w-4 h-4 flex-shrink-0 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                      </div>
                      <p className="font-bold text-[#212121] text-[13px]">7.5% Instant Disco...</p>
                    </div>
                    <div className="bg-[#f5f7f2] p-2 mt-auto text-[11px] text-[#666] border-t border-[#e0e0e0]">
                      Effective Price: <span className="text-[#008c00] font-bold">{currency}{(productData.offerPrice - 2025).toLocaleString('en-IN', {minimumFractionDigits: 2})}</span>
                    </div>
                  </div>
                  
                  <div className="min-w-[210px] border border-[#e0e0e0] rounded bg-white flex flex-col">
                    <div className="p-3 flex items-center gap-2">
                      <div className="bg-[#0072bc] rounded-full w-4 h-4 flex-shrink-0 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                      </div>
                      <p className="font-bold text-[#212121] text-[13px]">7.5% Instant Disco...</p>
                    </div>
                    <div className="bg-[#f5f7f2] p-2 mt-auto text-[11px] text-[#666] border-t border-[#e0e0e0]">
                      Effective Price: <span className="text-[#008c00] font-bold">{currency}{(productData.offerPrice - 1500).toLocaleString('en-IN', {minimumFractionDigits: 2})}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="border border-[#e0e0e0] rounded-md p-4 bg-white mb-6 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#ff6b00" stroke="#ff6b00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform -rotate-45"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7" stroke="white" strokeWidth="3"/></svg>
                <h3 className="font-bold text-[14px] text-[#212121]">Instant Cart Offer <span className="font-medium text-[12px] text-[#212121]">(over & above Best Price)</span></h3>
              </div>
              <div className="border border-[#e0e0e0] rounded-md p-2.5 inline-flex items-center gap-2 bg-white">
                <div className="bg-[#e6f4ea] rounded-full p-1 border border-[#a2deb3]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#008c00" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>
                </div>
                <span className="font-bold text-[13px] text-[#212121]">Offer Ends on 16th Aug</span>
              </div>
            </div>
            <hr className="bg-gray-600 my-6" />
            <div className="overflow-x-auto">
              <table className="table-auto border-collapse w-full max-w-72">
                <tbody>
                  <tr>
                    <td className="text-gray-600 font-medium">Brand</td>
                    <td className="text-gray-800/50 ">Generic</td>
                  </tr>
                  <tr>
                    <td className="text-gray-600 font-medium">Color</td>
                    <td className="text-gray-800/50 ">Multi</td>
                  </tr>
                  <tr>
                    <td className="text-gray-600 font-medium">Category</td>
                    <td className="text-gray-800/50">{productData.category}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex flex-col md:flex-row items-center mt-10 gap-4">
              <button
                onClick={() => addToCart(productData._id)}
                className="w-full py-3.5 bg-gray-100 text-gray-800/80 hover:bg-gray-200 transition"
              >
                Add to Cart
              </button>
              <button
                onClick={() => {
                  addToCart(productData._id);
                  router.push("/cart");
                }}
                className="w-full py-3.5 bg-orange-500 text-white hover:bg-orange-600 transition"
              >
                Buy now
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center">
          <div className="flex flex-col items-center mb-4 mt-16">
            <p className="text-3xl font-medium">
              Featured{" "}
              <span className="font-medium text-orange-600">Products</span>
            </p>
            <div className="w-28 h-0.5 bg-orange-600 mt-2"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mt-6 pb-14 w-full">
            {products.slice(0, 5).map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
          </div>
          <button className="px-8 py-2 mb-16 border rounded text-gray-500/70 hover:bg-slate-50/90 transition">
            See more
          </button>
        </div>
      </div>
      <Footer />
    </>
  ) : (
    <Loading />
  );
};

export default Product;
