"use client";
import React, { useState, use } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import ProductCard from "@/components/ProductCard";
import { promoDeals } from "@/assets/promoData";
import { useAppContext } from "@/context/AppContext";

export default function DealPage({ params }) {
  const unwrappedParams = use(params);
  const dealId = Number(unwrappedParams.id) || 1;
  const { router } = useAppContext();

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const currentDeal = promoDeals[dealId] || promoDeals[1];
  const dealProducts = currentDeal.products || [];

  // Filter products by search
  let filtered = dealProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
  );

  // Apply sorting
  if (sortBy === "lowToHigh") {
    filtered = [...filtered].sort((a, b) => a.offerPrice - b.offerPrice);
  } else if (sortBy === "highToLow") {
    filtered = [...filtered].sort((a, b) => b.offerPrice - a.offerPrice);
  } else if (sortBy === "rating") {
    filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "discount") {
    filtered = [...filtered].sort(
      (a, b) =>
        (b.price - b.offerPrice) / b.price - (a.price - a.offerPrice) / a.price
    );
  }

  return (
    <>
      <Navbar />
      <div className="px-3 sm:px-6 md:px-16 lg:px-32 min-h-screen pb-24 md:pb-12 pt-4">
        {/* Deal Quick Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar mb-4 border-b border-gray-200">
          {Object.values(promoDeals).map((d) => (
            <button
              key={d.id}
              onClick={() => router.push(`/deals/${d.id}`)}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                d.id === dealId
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              <span>{d.title}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${d.id === dealId ? "bg-slate-700 text-blue-300" : "bg-gray-100 text-gray-600"}`}>
                20 items
              </span>
            </button>
          ))}
        </div>

        {/* Hero Deal Banner */}
        <div className="w-full rounded-xl p-6 md:p-8 text-white shadow-sm mb-6 relative overflow-hidden bg-slate-900 border border-slate-800">
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <span className="bg-blue-500/20 text-blue-300 text-xs font-semibold px-2.5 py-0.5 rounded border border-blue-500/30 mb-3 inline-block">
                {currentDeal.badge}
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-2 text-white">
                {currentDeal.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
                {currentDeal.subtitle}
              </p>
              <div className="mt-4 flex items-center gap-3">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-md text-xs font-medium border border-slate-700">
                  20 Curated Products
                </span>
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-md text-xs font-medium border border-slate-700">
                  Fast Shipping
                </span>
              </div>
            </div>
            <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-lg overflow-hidden border border-slate-700 shadow-md flex-shrink-0">
              <img
                src={currentDeal.image}
                alt={currentDeal.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <h2 className="text-lg font-bold text-gray-800">
              {currentDeal.title}
            </h2>
            <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
              {filtered.length} products
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Search this collection..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
              <svg
                className="w-4 h-4 text-gray-400 absolute left-3 top-2.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            {/* Sort Select */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full sm:w-auto px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer font-medium"
            >
              <option value="default">Sort by: Default</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="discount">Biggest Savings</option>
            </select>
          </div>
        </div>

        {/* 20 Related Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6">
          {filtered.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-200 mt-4">
            <p className="text-lg font-semibold text-gray-600">
              No products matching "{search}"
            </p>
            <button
              onClick={() => setSearch("")}
              className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition"
            >
              Clear Search
            </button>
          </div>
        )}
      </div>

      <Footer />
      <MobileBottomNav />
    </>
  );
}
