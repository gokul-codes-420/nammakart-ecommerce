"use client";
import { assets } from "@/assets/assets";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import Image from "next/image";
import { useState } from "react";
import { useAppContext } from "@/context/AppContext";
import axios from "axios";
import toast from "react-hot-toast";

const AddAddress = () => {
  const { getToken, router } = useAppContext();

  const [address, setAddress] = useState({
    fullName: "",
    phoneNumber: "",
    pincode: "",
    area: "",
    city: "",
    state: "",
  });

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const token = await getToken();

      const { data } = await axios.post(
        "/api/user/add-address",
        { address },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        toast.success(data.message);
        if (data.newAddress) {
          localStorage.setItem("latestAddress", JSON.stringify(data.newAddress));
        }
        router.push("/cart");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <>
      <Navbar />
      <div className="px-4 sm:px-6 md:px-16 lg:px-32 pt-6 md:pt-14 pb-24 md:pb-16 flex flex-col md:flex-row items-center justify-between gap-8">
        <form onSubmit={onSubmitHandler} className="w-full max-w-lg">
          <p className="text-xl sm:text-2xl md:text-3xl text-gray-800 font-bold">
            Add Shipping{" "}
            <span className="font-semibold text-orange-600">Address</span>
          </p>
          <div className="space-y-3 mt-6 sm:mt-10">
            <input
              className="px-3 py-2.5 focus:border-[#2874f0] transition border border-gray-300 rounded-lg outline-none w-full text-xs sm:text-sm text-gray-700"
              type="text"
              placeholder="Full name"
              onChange={(e) =>
                setAddress({ ...address, fullName: e.target.value })
              }
              value={address.fullName}
              required
            />
            <input
              className="px-3 py-2.5 focus:border-[#2874f0] transition border border-gray-300 rounded-lg outline-none w-full text-xs sm:text-sm text-gray-700"
              type="text"
              placeholder="Phone number"
              onChange={(e) =>
                setAddress({ ...address, phoneNumber: e.target.value })
              }
              value={address.phoneNumber}
              required
            />
            <input
              className="px-3 py-2.5 focus:border-[#2874f0] transition border border-gray-300 rounded-lg outline-none w-full text-xs sm:text-sm text-gray-700"
              type="text"
              placeholder="Pin code"
              onChange={(e) =>
                setAddress({ ...address, pincode: e.target.value })
              }
              value={address.pincode}
              required
            />
            <textarea
              className="px-3 py-2.5 focus:border-[#2874f0] transition border border-gray-300 rounded-lg outline-none w-full text-xs sm:text-sm text-gray-700 resize-none"
              rows={3}
              placeholder="Address (Area and Street)"
              onChange={(e) => setAddress({ ...address, area: e.target.value })}
              value={address.area}
              required
            ></textarea>
            <div className="flex gap-3">
              <input
                className="px-3 py-2.5 focus:border-[#2874f0] transition border border-gray-300 rounded-lg outline-none w-full text-xs sm:text-sm text-gray-700"
                type="text"
                placeholder="City/District/Town"
                onChange={(e) =>
                  setAddress({ ...address, city: e.target.value })
                }
                value={address.city}
                required
              />
              <input
                className="px-3 py-2.5 focus:border-[#2874f0] transition border border-gray-300 rounded-lg outline-none w-full text-xs sm:text-sm text-gray-700"
                type="text"
                placeholder="State"
                onChange={(e) =>
                  setAddress({ ...address, state: e.target.value })
                }
                value={address.state}
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full mt-6 bg-[#2874f0] text-white py-3 rounded-lg font-bold text-sm hover:bg-blue-700 transition shadow-sm"
          >
            SAVE ADDRESS
          </button>
        </form>
        <div className="w-full md:w-auto flex justify-center mt-4 md:mt-0">
          <Image
            className="w-48 sm:w-64 md:w-80 h-auto object-contain"
            src={assets.my_location_image}
            alt="my_location_image"
          />
        </div>
      </div>
      <Footer />
      <MobileBottomNav />
    </>
  );
};

export default AddAddress;
