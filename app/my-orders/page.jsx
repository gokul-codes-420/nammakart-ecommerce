"use client";
import React, { useEffect, useState } from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";
import { useAppContext } from "@/context/AppContext";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import MobileBottomNav from "@/components/MobileBottomNav";
import Loading from "@/components/Loading";
import axios from "axios";

const MyOrders = () => {
  const { currency, getToken, user, router } = useAppContext();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const token = await getToken();

      const { data } = await axios.get("/api/order/list", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success && Array.isArray(data.orders)) {
        setOrders(data.orders.reverse());
      } else {
        setOrders([]);
      }
    } catch (error) {
      console.warn("Error fetching orders:", error.message);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [user]);

  return (
    <>
      <Navbar />
      <div className="flex flex-col justify-between px-4 sm:px-6 md:px-16 lg:px-32 py-4 md:py-6 pb-24 md:pb-20 min-h-screen">
        <div className="space-y-4 md:space-y-6">
          <div className="flex items-center justify-between border-b pb-3">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">My Orders</h2>
            <span className="text-xs sm:text-sm font-semibold text-gray-500">
              {orders.length} {orders.length === 1 ? "Order" : "Orders"}
            </span>
          </div>

          {loading ? (
            <Loading />
          ) : orders.length === 0 ? (
            <div className="max-w-4xl p-8 text-center border border-dashed rounded-xl bg-gray-50 my-6 mx-auto">
              <div className="w-16 h-16 bg-blue-50 text-[#2874f0] rounded-full flex items-center justify-center mx-auto mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                </svg>
              </div>
              <p className="text-gray-800 text-lg font-bold mb-1">No orders placed yet.</p>
              <p className="text-gray-500 text-sm mb-4">Looks like you haven't bought anything yet.</p>
              <button
                onClick={() => router.push("/")}
                className="bg-[#2874f0] text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="max-w-5xl space-y-4">
              {orders.map((order, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl border border-gray-200 p-4 sm:p-5 shadow-sm hover:shadow-md transition flex flex-col md:flex-row gap-4 justify-between"
                >
                  <div className="flex gap-3 sm:gap-4 flex-1">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Image
                        className="w-7 h-7 sm:w-8 sm:h-8"
                        src={assets.box_icon}
                        alt="box_icon"
                      />
                    </div>
                    <div className="flex flex-col gap-1 flex-1">
                      <p className="font-bold text-sm sm:text-base text-gray-900 line-clamp-2">
                        {order.items
                          .map(
                            (item) => (item.product?.name || "Product") + ` x ${item.quantity}`
                          )
                          .join(", ")}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mt-0.5">
                        <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded font-medium">
                          {order.items.length} {order.items.length === 1 ? "Item" : "Items"}
                        </span>
                        <span>•</span>
                        <span>Date: {new Date(order.date).toLocaleDateString()}</span>
                        <span>•</span>
                        <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded font-semibold">
                          COD
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-row md:flex-col justify-between md:justify-center items-start md:items-end border-t md:border-t-0 pt-3 md:pt-0 border-gray-100">
                    <p className="text-xs text-gray-500">
                      Total Amount
                    </p>
                    <p className="font-extrabold text-base sm:text-lg text-gray-900">
                      {currency}{order.amount}
                    </p>
                    <span className="text-[11px] text-amber-600 font-semibold bg-amber-50 px-2 py-0.5 rounded mt-1">
                      Payment Pending
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
      <MobileBottomNav />
    </>
  );
};

export default MyOrders;
