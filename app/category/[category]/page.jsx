"use client";
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CategoryBar from "@/components/CategoryBar";
import MobileBottomNav from "@/components/MobileBottomNav";
import { useAppContext } from "@/context/AppContext";
import ProductCard from "@/components/ProductCard";
import FashionHub from "@/components/FashionHub";
import FashionDeals from "@/components/FashionDeals";
import MobilesHub from "@/components/MobilesHub";
import BeautyHub from "@/components/BeautyHub";
import ElectronicsHub from "@/components/ElectronicsHub";
import HomeHub from "@/components/HomeHub";
import AppliancesHub from "@/components/AppliancesHub";
import { use } from "react";

export default function CategoryPage({ params }) {
  // Extract params synchronously if necessary using React.use for Next.js 15
  const unwrappedParams = use(params);
  const decodedCategory = decodeURIComponent(unwrappedParams.category);
  const { products, router } = useAppContext();
  const [budgetFilter, setBudgetFilter] = React.useState("all");

  const isUnder500 = decodedCategory.toLowerCase().includes("500") || decodedCategory.toLowerCase().includes("under");

  const filteredProducts = products.filter((p) => {
    if (isUnder500) {
      const price = p.offerPrice;
      if (price < 1 || price > 500) return false;
      if (budgetFilter === "under99") return price <= 99;
      if (budgetFilter === "100to250") return price >= 100 && price <= 250;
      if (budgetFilter === "250to500") return price >= 250 && price <= 500;
      return true;
    }
    return p.category === decodedCategory;
  });

  return (
    <>
      <Navbar />
      <div className="px-3 sm:px-6 md:px-16 lg:px-32 min-h-screen pb-20 md:pb-8">
        <CategoryBar 
          selectedCategory={decodedCategory} 
          setSelectedCategory={(cat) => {
            if (cat === "For You") router.push("/");
            else router.push(`/category/${encodeURIComponent(cat)}`);
          }} 
        />
        
        <div className="pt-4 md:pt-6">
          {isUnder500 ? (
            <div className="bg-slate-900 rounded-xl p-6 md:p-8 text-white shadow-lg mb-6 relative overflow-hidden border border-slate-800">
              <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-blue-500/20 text-blue-300 text-xs font-semibold px-2.5 py-0.5 rounded border border-blue-500/30">
                      Budget Collection
                    </span>
                    <span className="text-xs text-slate-400 font-medium">Verified Lowest Prices</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                    ₹1 to ₹500 Store
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-300 font-normal mt-1 max-w-xl">
                    Discover quality items starting from ₹1 up to ₹500 across all categories with free delivery options.
                  </p>
                </div>
                <div className="flex items-center gap-3 bg-slate-800/80 p-3 rounded-lg border border-slate-700">
                  <div className="w-10 h-10 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold text-lg">
                    ₹
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">Available Deals</p>
                    <p className="text-lg font-bold text-white">{filteredProducts.length} Items</p>
                  </div>
                </div>
              </div>

              {/* Sub-price filter pills */}
              <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-400 mr-2">Filter Range:</span>
                <button
                  onClick={() => setBudgetFilter("all")}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition ${
                    budgetFilter === "all" ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  All (₹1 - ₹500)
                </button>
                <button
                  onClick={() => setBudgetFilter("under99")}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition ${
                    budgetFilter === "under99" ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  Under ₹99 Store
                </button>
                <button
                  onClick={() => setBudgetFilter("100to250")}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition ${
                    budgetFilter === "100to250" ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  ₹100 - ₹250 Store
                </button>
                <button
                  onClick={() => setBudgetFilter("250to500")}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition ${
                    budgetFilter === "250to500" ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  ₹250 - ₹500 Store
                </button>
              </div>
            </div>
          ) : (
            <h2 className="text-xl sm:text-3xl font-bold mb-4 md:mb-8 text-gray-800 tracking-tight">{decodedCategory}</h2>
          )}
        </div>

        {decodedCategory === "Fashion" && (
          <>
            <FashionHub />
            <FashionDeals />
          </>
        )}

        {decodedCategory === "Mobiles" && <MobilesHub />}
        
        {decodedCategory === "Beauty" && <BeautyHub />}

        {decodedCategory === "Electronics" && <ElectronicsHub />}

        {decodedCategory === "Home" && <HomeHub />}

        {decodedCategory === "Appliances" && <AppliancesHub />}

        <div className="pt-2">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6 pb-14 w-full">
            {filteredProducts.map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
            {filteredProducts.length === 0 && (
              <p className="col-span-full text-center text-gray-500 py-10 w-full text-base sm:text-lg">
                No products found under this price filter.
              </p>
            )}
          </div>
        </div>
      </div>
      <Footer />
      <MobileBottomNav />
    </>
  );
}
