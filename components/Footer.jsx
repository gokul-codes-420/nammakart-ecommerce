import React from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";

const Footer = () => {
  return (
    <footer>
      <div className="flex flex-col md:flex-row items-start justify-center px-4 sm:px-6 md:px-16 lg:px-32 gap-8 md:gap-10 py-10 md:py-14 border-b border-gray-500/30 text-gray-500 pb-20 md:pb-14">
        <div className="w-full md:w-4/5">
          <Image className="w-28 md:w-32" src={assets.logo} alt="logo" />
          <p className="mt-4 md:mt-6 text-xs sm:text-sm leading-relaxed">
            NammaKart is an innovative e-commerce platform designed to connect local sellers with customers while promoting regional pride and trust. The name "NammaKart" reflects a strong sense of community and local identity. This platform mainly focuses on supporting small businesses by providing them with a digital space to sell their products easily.
          </p>
        </div>

        <div className="w-full md:w-1/2 flex items-center justify-start md:justify-center">
          <div>
            <h2 className="font-medium text-gray-900 mb-3 md:mb-5 text-sm sm:text-base">Company</h2>
            <ul className="text-xs sm:text-sm space-y-2">
              <li>
                <a className="hover:underline transition" href="#">
                  Home
                </a>
              </li>
              <li>
                <a className="hover:underline transition" href="#">
                  About us
                </a>
              </li>
              <li>
                <a className="hover:underline transition" href="#">
                  Contact us
                </a>
              </li>
              <li>
                <a className="hover:underline transition" href="#">
                  Privacy policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="w-full md:w-1/2 flex items-start justify-start md:justify-center">
          <div>
            <h2 className="font-medium text-gray-900 mb-3 md:mb-5 text-sm sm:text-base">Get in touch</h2>
            <div className="text-xs sm:text-sm space-y-2">
              <p>+91 9361033010</p>
              <p>gokulsanth33010@gmail.Com</p>
            </div>
          </div>
        </div>
      </div>
      <p className="py-4 text-center text-xs md:text-sm mb-14 md:mb-0">
        Copyright 2026 © NammaKart.dev All Right Reserved.
      </p>
    </footer>
  );
};

export default Footer;
