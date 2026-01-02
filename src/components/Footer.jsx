import React from 'react'
import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { IoLogoGithub } from "react-icons/io5";
import { FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="border-t-gray-500 w-80 md:w-2xl lg:w-5xl mx-auto text-center t-10">
      <div className="flex flex-col md:flex-row gap-2 md:gap-0 justify-around items-center py-2 border-t-2">
        <div>
          <img src="/images/hari.png" alt="" className="w-full h-20" />
        </div>
        <div className=" font-semibold mb-2 md:mb-0">
          <h1 className="text-[#38BDF8]">
            © 2026 Harisudhan. All rights reserved.
          </h1>
        </div>
        <div className="flex gap-3">
          <a href="https://www.linkedin.com/in/hari-sudhan-/" target="_blank">
            <FaLinkedin className="w-9 h-9 text-[#38BDF8] hover:scale-120 hover:-translate-xy-5 hover:drop-shadow-[0px_0px_10px_#38BDF8] transition-all duration-400 ease-in-out" />
          </a>
          <a href="https://github.com/harisudhan03" target="_blank">
            <IoLogoGithub className="w-9 h-9 text-[#38BDF8] hover:scale-120 hover:-translate-xy-5 hover:drop-shadow-[0px_0px_10px_#38BDF8] transition-all duration-400 ease-in-out" />
          </a>
          <a href="https://www.instagram.com/hari._x.93/" target="_blank">
            <FaInstagram className="w-9 h-9 text-[#38BDF8] hover:scale-120 hover:-translate-xy-5 hover:drop-shadow-[0px_0px_10px_#38BDF8] transition-all duration-400 ease-in-out" />
          </a>
          <a href="https://wa.me/918667553861" target="_blank">
            <FaWhatsapp className="w-9 h-9 text-[#38BDF8] hover:scale-120 hover:-translate-xy-5 hover:drop-shadow-[0px_0px_10px_#38BDF8] transition-all duration-400 ease-in-out" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer