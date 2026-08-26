import React from "react";
import ProductCard from "./ProductCard";
import { useAppContext } from "@/context/AppContext";

const HomeProducts = ({ selectedCategory }) => {
  const { products, router } = useAppContext();

  const filteredProducts = products.filter((product) => {
    if (!selectedCategory || selectedCategory === "For You") return true;

    const categoryMap = {
      Fashion: ["Fashion", "Apparel", "Clothing"],
      Mobiles: ["Smartphone", "Mobile"],
      Beauty: ["Beauty", "Personal Care"],
      Electronics: [
        "Earphone",
        "Headphone",
        "Smartphone",
        "Laptop",
        "Camera",
        "Accessories",
      ],
      Appliances: ["Appliances", "Home Appliances"],
      Home: ["Home", "Home Appliances", "Furniture"],
      "Toys, baby": ["Toys", "Kids", "Baby"],
      "Food & More": ["Food", "Grocery", "More"],
      "Auto Acc.": ["Auto", "Accessories"],
      "2 Wheelers": ["Auto", "Vehicle", "Bike"],
      Sports: ["Sports", "Fitness"],
      Books: ["Books", "Stationery"],
      Furniture: ["Furniture", "Home"],
    };

    const allowedCategories = categoryMap[selectedCategory] || [selectedCategory];
    return allowedCategories.some(
      (cat) => product.category?.toLowerCase() === cat.toLowerCase()
    );
  });

  const displayProducts = filteredProducts.length > 0 ? filteredProducts : products;

  return (
    <div className="flex flex-col items-center pt-8 md:pt-14">
      <p className="text-xl sm:text-2xl font-bold text-gray-900 text-left w-full">
        {selectedCategory === "For You" ? "Popular Products" : `${selectedCategory} Products`}
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6 mt-4 md:mt-6 pb-10 md:pb-14 w-full">
        {displayProducts.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
      <button
        onClick={() => {
          router.push("/all-products");
        }}
        className="px-8 sm:px-12 py-2.5 bg-[#2874f0] text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-blue-700 transition shadow-sm"
      >
        See More Products
      </button>
    </div>
  );
};

export default HomeProducts;
