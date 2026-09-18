"use client";
import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import { useAppContext } from "@/context/AppContext";

const AllProducts = () => {
  const { products } = useAppContext();
  const [search, setSearch] = useState("");
  const [priceFilter, setPriceFilter] = useState("all");

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());

    if (!matchesSearch) return false;

    if (priceFilter === "under500") return p.offerPrice >= 1 && p.offerPrice <= 500;
    if (priceFilter === "500to2000") return p.offerPrice > 500 && p.offerPrice <= 2000;
    if (priceFilter === "above2000") return p.offerPrice > 2000;

    return true;
  });

  return (
    <>
      <Navbar />
      <div className="flex flex-col items-start px-3 sm:px-6 md:px-16 lg:px-32 pb-20 md:pb-8">
        <div className="flex flex-col md:flex-row items-center justify-between w-full pt-6 md:pt-12 gap-4">
          <div className="flex flex-col items-start w-full md:w-auto">
            <p className="text-xl sm:text-2xl font-bold text-gray-900">All Products</p>
            <div className="w-16 h-0.5 bg-orange-600 rounded-full mt-1"></div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            {/* Search Input */}
            <div className="flex items-center border border-gray-300 rounded-full px-4 py-2 w-full sm:w-64 bg-gray-50">
              <input 
                type="text" 
                placeholder="Search products..." 
                className="bg-transparent outline-none w-full text-xs sm:text-sm" 
                value={search} 
                onChange={(e) => setSearch(e.target.value)} 
              />
            </div>

            {/* Price Filter */}
            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
              className="w-full sm:w-auto px-4 py-2 text-xs sm:text-sm border border-gray-300 rounded-full bg-white outline-none font-semibold cursor-pointer text-gray-700 shadow-sm"
            >
              <option value="all">All Prices</option>
              <option value="under500">🔥 ₹1 - ₹500 Store (Under ₹500)</option>
              <option value="500to2000">₹500 - ₹2,000</option>
              <option value="above2000">Above ₹2,000</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6 mt-6 pb-14 w-full">
          {filteredProducts.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
          {filteredProducts.length === 0 && (
            <p className="col-span-full text-center text-gray-500 py-10 w-full">
              No products found for "{search}"
            </p>
          )}
        </div>
      </div>
      <Footer />
      <MobileBottomNav />
    </>
  );
};

export default AllProducts;
