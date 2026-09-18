"use client";
import React, { useState } from "react";
import { assets } from "@/assets/assets";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";
import Image from "next/image";
import { useClerk, UserButton } from "@clerk/nextjs";

const Navbar = () => {
  const { isSeller, router, user, getCartCount } = useAppContext();
  const { openSignIn, signOut } = useClerk();
  
  const [deliveryLocation, setDeliveryLocation] = useState("Location not set");
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleGetLocation = () => {
    if ("geolocation" in navigator) {
      setDeliveryLocation("Fetching location...");
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
            const data = await res.json();
            
            if (data && data.address) {
              const city = data.address.city || data.address.town || data.address.village || data.address.county || "";
              const state = data.address.state || "";
              const shortLocation = city ? `${city}, ${state}` : state || "Location found";
              setDeliveryLocation(shortLocation);
            } else {
              setDeliveryLocation("Location not found");
            }
          } catch (error) {
            console.warn("Error fetching location:", error);
            setDeliveryLocation("Error finding location");
          }
        },
        (error) => {
          console.warn("Geolocation error:", error.message || error);
          setDeliveryLocation("Location access denied");
        }
      );
    } else {
      setDeliveryLocation("Geolocation not supported");
    }
  };

  const handleSearchSubmit = (e) => {
    if (e.key === "Enter" || e.type === "click") {
      router.push("/all-products");
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm">
      {/* Top Bar */}
      <div className="w-full bg-white border-b border-gray-100 px-3 sm:px-6 md:px-10 lg:px-20 py-1.5 flex items-center justify-between text-xs sm:text-sm">
        <div className="flex items-center gap-2 sm:gap-3">
          <button className="flex items-center gap-1 sm:gap-1.5 bg-[#FFD700] hover:bg-yellow-400 transition px-2.5 py-1 sm:px-3 sm:py-1.5 rounded font-bold text-gray-800 italic text-xs sm:text-sm">
             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 500 500">
               <path d="M 60,160 C 60,150 75,145 90,145 C 105,145 120,155 120,170 L 120,250 C 130,200 160,165 210,165 C 245,165 265,185 265,225 L 265,390 C 265,415 240,430 220,430 C 200,430 185,415 185,390 L 185,260 C 185,230 170,215 150,215 C 120,215 105,250 105,290 L 105,390 C 105,415 80,430 60,430 C 40,430 20,415 20,390 L 20,200 C 20,175 40,160 60,160 Z" fill="#111827"/>
               <path d="M 285,120 C 285,110 305,105 325,105 C 345,105 360,115 360,135 L 360,255 C 390,215 425,165 460,165 C 475,165 490,175 490,195 C 490,215 470,235 440,265 L 390,315 L 470,395 C 485,410 485,430 470,445 C 455,460 435,460 420,445 L 350,370 L 360,390 C 360,415 340,430 320,430 C 300,430 285,415 285,390 L 285,120 Z" fill="#111827"/>
             </svg>
             <span className="text-gray-900 tracking-tight">Namma Kart</span>
          </button>
          <button className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 transition px-2 py-1 rounded font-bold text-gray-800 italic text-xs">
             <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="#ef4444" stroke="#ef4444" strokeWidth="1.5">
               <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.6l-1 1.5c-.2.4 0 1 .4 1.3l5.5 3.4-3.6 3.6-2.5-.8c-.4-.1-.9.1-1.1.5l-1 1c-.3.4-.1 1 .3 1.3l3.5 1.5 1.5 3.5c.3.4.9.6 1.3.3l1-1c.4-.2.6-.7.5-1.1l-.8-2.5 3.6-3.6 3.4 5.5c.3.4.9.6 1.3.4l1.5-1c.4-.2.7-.6.6-1.1z" />
             </svg>
             Travel
          </button>
          <button 
            onClick={() => router.push('/category/Under%20%E2%82%B9500')} 
            className="flex items-center gap-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold px-2.5 py-1 rounded border border-blue-200 transition text-xs"
          >
            <span className="font-bold">₹1 - ₹500 Store</span>
            <span className="bg-blue-600 text-white text-[10px] px-1.5 py-0.5 rounded font-bold">DEALS</span>
          </button>
        </div>

        {/* Location selector */}
        <div className="flex items-center gap-1 text-[11px] sm:text-xs md:text-[13px] font-medium text-gray-700">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="#374151" stroke="#374151" strokeWidth="1" className="flex-shrink-0">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" fill="white" stroke="white" />
          </svg>
          <span className="max-w-[120px] sm:max-w-[200px] truncate" title={deliveryLocation}>{deliveryLocation}</span>
          <span 
            onClick={handleGetLocation} 
            className="text-[#2874f0] cursor-pointer hover:underline font-semibold ml-0.5 tracking-tight whitespace-nowrap"
          >
            Locate {'>'}
          </span>
        </div>
      </div>

      {/* Main Navbar section */}
      <nav className="flex items-center justify-between px-3 sm:px-6 md:px-10 lg:px-20 py-2.5 text-gray-800">
        {/* Left: Mobile Drawer Icon + Logo */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="md:hidden p-1.5 rounded-lg text-gray-700 hover:bg-gray-100"
            aria-label="Open Navigation Drawer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          <div className="flex-shrink-0 cursor-pointer" onClick={() => router.push("/")}>
            <Image
              className="w-24 md:w-28"
              src={assets.logo}
              alt="logo"
            />
          </div>
        </div>

        {/* Desktop Search Bar */}
        <div className="hidden md:flex flex-grow max-w-3xl items-center bg-[#f0f5ff] rounded-lg px-4 py-2 border border-[#b2ccff] focus-within:border-[#2874f0] transition-colors mx-4">
          <svg 
            onClick={handleSearchSubmit}
            xmlns="http://www.w3.org/2000/svg" 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="gray" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="mr-3 opacity-60 cursor-pointer"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearchSubmit}
            placeholder="Search for Products, Brands and More" 
            className="bg-transparent outline-none w-full text-[15px] text-gray-800 placeholder-gray-500" 
          />
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-6 lg:gap-10 ml-4">
          {/* Login / Profile Button */}
          {user ? (
            <div className="flex items-center gap-2 cursor-pointer">
              <UserButton />
            </div>
          ) : (
            <button
              onClick={openSignIn}
              className="flex items-center gap-2 hover:text-[#2874f0] transition group cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-80">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span className="font-medium text-[15px]">Login</span>
            </button>
          )}

          {/* More Dropdown */}
          <div 
            className="relative py-2"
            onMouseEnter={() => setIsMoreOpen(true)}
            onMouseLeave={() => setIsMoreOpen(false)}
          >
            <button 
              onClick={() => setIsMoreOpen(!isMoreOpen)}
              className="flex items-center gap-1.5 font-medium text-[15px] hover:text-[#2874f0] transition cursor-pointer py-1"
            >
              <span>More</span>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className={`opacity-60 transition-transform duration-200 ${isMoreOpen ? "rotate-180 text-[#2874f0]" : ""}`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {isMoreOpen && (
              <div className="absolute right-0 top-full mt-1 w-56 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-50 animate-in fade-in duration-150">
                {user && (
                  <>
                    <button
                      onClick={() => {
                        router.push("/my-orders");
                        setIsMoreOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#2874f0] flex items-center gap-3 transition font-medium"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m7.5 4.27 9 5.15" />
                        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                        <path d="m3.3 7 8.7 5 8.7-5" />
                        <path d="M12 22V12" />
                      </svg>
                      My Orders
                    </button>
                    <hr className="my-1 border-gray-100" />
                  </>
                )}

                {isSeller && (
                  <button
                    onClick={() => {
                      router.push("/seller");
                      setIsMoreOpen(false);
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#2874f0] flex items-center gap-3 transition font-medium"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
                      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                      <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
                      <path d="M2 7h20" />
                    </svg>
                    Seller Dashboard
                  </button>
                )}

                <button
                  onClick={() => {
                    router.push("/all-products");
                    setIsMoreOpen(false);
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#2874f0] flex items-center gap-3 transition font-medium"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m10 15 5-3-5-3v6Z" />
                  </svg>
                  All Products & Offers
                </button>

                <button
                  onClick={() => {
                    setIsMoreOpen(false);
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#2874f0] flex items-center gap-3 transition font-medium"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  24x7 Customer Care
                </button>

                {user && (
                  <>
                    <hr className="my-1 border-gray-100" />
                    <button
                      onClick={() => {
                        signOut();
                        setIsMoreOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-3 transition font-semibold"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                      </svg>
                      Logout
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Cart Button */}
          <button 
            onClick={() => router.push('/cart')} 
            className="flex items-center gap-2 hover:text-[#2874f0] transition cursor-pointer relative"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-80">
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>
            <span className="font-medium text-[15px]">Cart</span>
            {getCartCount() > 0 && (
              <span className="absolute -top-2 -left-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {getCartCount()}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Header Right Actions: User Button + Cart */}
        <div className="flex items-center md:hidden gap-3">
          {user ? (
            <UserButton />
          ) : (
            <button 
              onClick={openSignIn} 
              className="text-[#2874f0] font-semibold text-xs sm:text-sm px-2.5 py-1 border border-[#2874f0] rounded"
            >
              Login
            </button>
          )}

          <button 
            onClick={() => router.push('/cart')} 
            className="relative p-1.5 text-gray-700"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {getCartCount() > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {getCartCount()}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Search Bar - Rendered directly below header on small screens */}
      <div className="md:hidden px-3 pb-2.5 pt-0.5">
        <div className="flex items-center bg-[#f0f5ff] rounded-lg px-3 py-1.5 border border-[#b2ccff] focus-within:border-[#2874f0]">
          <svg 
            onClick={handleSearchSubmit}
            xmlns="http://www.w3.org/2000/svg" 
            width="18" 
            height="18" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="gray" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="mr-2 opacity-70 cursor-pointer"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearchSubmit}
            placeholder="Search for Products, Brands and More" 
            className="bg-transparent outline-none w-full text-xs text-gray-800 placeholder-gray-500" 
          />
        </div>
      </div>

      {/* Mobile Slide-Over Navigation Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50 transition-opacity"
            onClick={() => setIsDrawerOpen(false)}
          />

          {/* Drawer content */}
          <div className="relative w-4/5 max-w-xs bg-white h-full shadow-2xl flex flex-col justify-between p-5 z-10 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between border-b pb-4 mb-4">
                <Image className="w-24" src={assets.logo} alt="NammaKart Logo" />
                <button 
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-1 rounded-full text-gray-500 hover:bg-gray-100"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={() => {
                    router.push("/");
                    setIsDrawerOpen(false);
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-[#2874f0] font-medium text-sm flex items-center gap-3"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  </svg>
                  Home
                </button>

                <button
                  onClick={() => {
                    router.push("/all-products");
                    setIsDrawerOpen(false);
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-[#2874f0] font-medium text-sm flex items-center gap-3"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m10 15 5-3-5-3v6Z" />
                  </svg>
                  All Products
                </button>

                <button
                  onClick={() => {
                    router.push("/cart");
                    setIsDrawerOpen(false);
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-[#2874f0] font-medium text-sm flex items-center gap-3"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  My Cart ({getCartCount()})
                </button>

                {user && (
                  <button
                    onClick={() => {
                      router.push("/my-orders");
                      setIsDrawerOpen(false);
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-[#2874f0] font-medium text-sm flex items-center gap-3"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                    </svg>
                    My Orders
                  </button>
                )}

                {isSeller && (
                  <button
                    onClick={() => {
                      router.push("/seller");
                      setIsDrawerOpen(false);
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-[#2874f0] font-medium text-sm flex items-center gap-3"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
                      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                    </svg>
                    Seller Dashboard
                  </button>
                )}

                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-[#2874f0] font-medium text-sm flex items-center gap-3"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  Customer Support
                </button>
              </div>
            </div>

            {/* Drawer Bottom Auth */}
            <div className="pt-4 border-t">
              {user ? (
                <button
                  onClick={() => {
                    signOut();
                    setIsDrawerOpen(false);
                  }}
                  className="w-full py-2.5 text-center text-sm font-semibold text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition"
                >
                  Logout
                </button>
              ) : (
                <button
                  onClick={() => {
                    openSignIn();
                    setIsDrawerOpen(false);
                  }}
                  className="w-full py-2.5 text-center text-sm font-semibold text-white bg-[#2874f0] rounded-lg hover:bg-blue-700 transition"
                >
                  Login / Sign Up
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
