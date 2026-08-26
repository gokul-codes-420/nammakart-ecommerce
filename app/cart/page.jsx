"use client";
import React from "react";
import { assets } from "@/assets/assets";
import OrderSummary from "@/components/OrderSummary";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import MobileBottomNav from "@/components/MobileBottomNav";
import { useAppContext } from "@/context/AppContext";

const Cart = () => {
  const {
    products,
    router,
    cartItems,
    addToCart,
    updateCartQuantity,
    getCartCount,
    currency,
  } = useAppContext();

  const cartItemIds = Object.keys(cartItems).filter(
    (id) => cartItems[id] > 0
  );

  return (
    <>
      <Navbar />
      <div className="flex flex-col lg:flex-row gap-6 md:gap-10 px-4 sm:px-6 md:px-16 lg:px-32 pt-6 md:pt-14 pb-24 md:pb-20">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6 border-b border-gray-200 pb-4">
            <p className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
              Your <span className="text-orange-600">Cart</span>
            </p>
            <p className="text-sm sm:text-base font-semibold text-gray-500">
              {getCartCount()} {getCartCount() === 1 ? "Item" : "Items"}
            </p>
          </div>

          {cartItemIds.length === 0 ? (
            <div className="py-12 text-center bg-gray-50 rounded-xl border border-dashed border-gray-300">
              <p className="text-gray-500 font-medium mb-4">Your cart is currently empty.</p>
              <button
                onClick={() => router.push("/all-products")}
                className="bg-[#2874f0] text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-blue-700 transition"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <>
              {/* Mobile View: Product Cards */}
              <div className="block md:hidden space-y-3">
                {cartItemIds.map((itemId) => {
                  const product = products.find((p) => p._id === itemId);
                  if (!product) return null;

                  return (
                    <div
                      key={itemId}
                      className="bg-white p-3 rounded-xl border border-gray-200 shadow-sm flex items-center gap-3"
                    >
                      <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center">
                        <Image
                          src={product.image[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                          width={100}
                          height={100}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-xs text-gray-900 truncate">
                          {product.name}
                        </p>
                        <p className="text-xs font-bold text-orange-600 mt-0.5">
                          {currency}{product.offerPrice}
                        </p>

                        <div className="flex items-center justify-between mt-2">
                          {/* Quantity Stepper */}
                          <div className="flex items-center border border-gray-300 rounded-md">
                            <button
                              onClick={() =>
                                updateCartQuantity(
                                  product._id,
                                  cartItems[itemId] - 1
                                )
                              }
                              className="px-2 py-1 bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-bold"
                            >
                              -
                            </button>
                            <span className="px-3 text-xs font-semibold text-gray-800">
                              {cartItems[itemId]}
                            </span>
                            <button
                              onClick={() => addToCart(product._id)}
                              className="px-2 py-1 bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-bold"
                            >
                              +
                            </button>
                          </div>

                          <button
                            className="text-xs text-red-500 hover:text-red-700 font-semibold"
                            onClick={() => updateCartQuantity(product._id, 0)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop View: Full Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="min-w-full table-auto">
                  <thead className="text-left border-b border-gray-200">
                    <tr>
                      <th className="pb-4 px-4 text-gray-600 font-semibold text-sm">
                        Product Details
                      </th>
                      <th className="pb-4 px-4 text-gray-600 font-semibold text-sm">
                        Price
                      </th>
                      <th className="pb-4 px-4 text-gray-600 font-semibold text-sm">
                        Quantity
                      </th>
                      <th className="pb-4 px-4 text-gray-600 font-semibold text-sm">
                        Subtotal
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {cartItemIds.map((itemId) => {
                      const product = products.find((p) => p._id === itemId);
                      if (!product) return null;

                      return (
                        <tr key={itemId}>
                          <td className="flex items-center gap-4 py-4 px-4">
                            <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 p-1 flex-shrink-0">
                              <Image
                                src={product.image[0]}
                                alt={product.name}
                                className="w-full h-full object-cover"
                                width={80}
                                height={80}
                              />
                            </div>
                            <div className="text-sm">
                              <p className="font-semibold text-gray-800">{product.name}</p>
                              <button
                                className="text-xs text-red-500 hover:text-red-700 mt-1 font-medium"
                                onClick={() => updateCartQuantity(product._id, 0)}
                              >
                                Remove
                              </button>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-sm font-semibold text-gray-700">
                            {currency}{product.offerPrice}
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() =>
                                  updateCartQuantity(
                                    product._id,
                                    cartItems[itemId] - 1
                                  )
                                }
                                className="p-1 hover:bg-gray-100 rounded"
                              >
                                <Image
                                  src={assets.decrease_arrow}
                                  alt="decrease_arrow"
                                  className="w-4 h-4"
                                />
                              </button>
                              <input
                                onChange={(e) =>
                                  updateCartQuantity(
                                    product._id,
                                    Number(e.target.value)
                                  )
                                }
                                type="number"
                                value={cartItems[itemId]}
                                className="w-10 border rounded text-center text-sm py-0.5 appearance-none font-semibold"
                              />
                              <button 
                                onClick={() => addToCart(product._id)}
                                className="p-1 hover:bg-gray-100 rounded"
                              >
                                <Image
                                  src={assets.increase_arrow}
                                  alt="increase_arrow"
                                  className="w-4 h-4"
                                />
                              </button>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-sm font-bold text-gray-900">
                            {currency}{(product.offerPrice * cartItems[itemId]).toFixed(2)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}

          <button
            onClick={() => router.push("/all-products")}
            className="group flex items-center mt-6 gap-2 text-orange-600 font-semibold text-sm hover:underline"
          >
            <Image
              className="group-hover:-translate-x-1 transition w-4 h-4"
              src={assets.arrow_right_icon_colored}
              alt="arrow_right_icon_colored"
            />
            Continue Shopping
          </button>
        </div>

        <OrderSummary />
      </div>
      <MobileBottomNav />
    </>
  );
};

export default Cart;
