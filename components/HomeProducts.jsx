import React from "react";
import ProductCard from "./ProductCard";
import WishlistBanner from "./WishlistBanner";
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

  // Split products into chunks of 5 for inserting promo wishlist banners
  const chunk1 = displayProducts.slice(0, 5);
  const chunk2 = displayProducts.slice(5, 10);
  const chunk3 = displayProducts.slice(10, 15);
  const chunk4 = displayProducts.slice(15);

  const banner2Items = [
    {
      id: 1,
      name: "Milton Thermosteel",
      offer: "Starts at ₹199",
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80",
      link: "/deals/4",
    },
    {
      id: 2,
      name: "Cello Storage Jars",
      offer: "Under ₹149",
      image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=600&auto=format&fit=crop&q=80",
      link: "/category/Under%20%E2%82%B9500",
    },
    {
      id: 3,
      name: "Non-Stick Skillets",
      offer: "From ₹179",
      image: "https://images.unsplash.com/photo-1528712306091-ed0763094c98?w=600&auto=format&fit=crop&q=80",
      link: "/category/Under%20%E2%82%B9500",
    },
    {
      id: 4,
      name: "Microfiber Cloth Set",
      offer: "Under ₹129",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=80",
      link: "/category/Under%20%E2%82%B9500",
    },
  ];

  const banner3Items = [
    {
      id: 1,
      name: "Comraded Graphic Tees",
      offer: "Under ₹349",
      image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&auto=format&fit=crop&q=80",
      link: "/deals/3",
    },
    {
      id: 2,
      name: "Tech College Backpacks",
      offer: "From ₹299",
      image: "https://images.unsplash.com/photo-1509762774605-f07235a08f1f?w=600&auto=format&fit=crop&q=80",
      link: "/deals/2",
    },
    {
      id: 3,
      name: "Women's Summer Dresses",
      offer: "Under ₹399",
      image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop&q=80",
      link: "/deals/1",
    },
    {
      id: 4,
      name: "Stereo Wireless Earbuds",
      offer: "Starts at ₹449",
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80",
      link: "/category/Under%20%E2%82%B9500",
    },
  ];

  return (
    <div className="flex flex-col items-center pt-6 md:pt-10 w-full">
      <p className="text-xl sm:text-2xl font-bold text-gray-900 text-left w-full">
        {selectedCategory === "For You" ? "Popular Products" : `${selectedCategory} Products`}
      </p>

      {/* Product Grid Chunk 1 */}
      {chunk1.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6 mt-4 w-full">
          {chunk1.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
      )}

      {/* Wishlist Banner 1 (Matching screenshot exactly!) */}
      {selectedCategory === "For You" && (
        <WishlistBanner title="Add to your wishlist" />
      )}

      {/* Product Grid Chunk 2 */}
      {chunk2.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6 mt-4 w-full">
          {chunk2.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
      )}

      {/* Wishlist Banner 2 */}
      {selectedCategory === "For You" && (
        <WishlistBanner title="Trending in Kitchen & Home" items={banner2Items} />
      )}

      {/* Product Grid Chunk 3 */}
      {chunk3.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6 mt-4 w-full">
          {chunk3.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
      )}

      {/* Wishlist Banner 3 */}
      {selectedCategory === "For You" && (
        <WishlistBanner title="Budget Fashion & Style Essentials" items={banner3Items} />
      )}

      {/* Product Grid Chunk 4 */}
      {chunk4.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6 mt-4 pb-10 w-full">
          {chunk4.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
      )}

      <button
        onClick={() => {
          router.push("/all-products");
          window.scrollTo(0, 0);
        }}
        className="mt-6 px-8 sm:px-12 py-2.5 bg-[#2874f0] text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-blue-700 transition shadow-sm"
      >
        See More Products
      </button>
    </div>
  );
};

export default HomeProducts;
