import React from "react";
import { SiGithub } from "react-icons/si";

const Project = () => {
  return (
    <div id="project" className="scroll-mt-24 my-22">
      <h1 className="text-3xl font-bold text-center mb-10">
        My <span className="text-[#38BDF8]">projects</span>
      </h1>

      <div
        className="flex justify-center items-center"
        data-aos="fade-up"
        data-aos-anchor-placement="center-bottom"
      >
        <div className="grid grid-cols md:grid-cols-2 lg:grid-cols-2 max-w-6xl gap-20 md:gap-5 lg:gap-10">
          <div className="flex justify-center items-center ml-0 md:ml-10 lg:ml-15 mb-4 cursor-pointer hover:scale-105 hover:-translate-xy-5 hover:drop-shadow-[0px_0px_12px_#38BDF8] transition-all duration-400 ease-in-out">
            <div className="w-80 h-30 md:w-110 md:h-50">
              <img
                src="/images/ezkart.png"
                alt=""
                className="w-full aspect-video object-cover h-auto rounded border-2 border-slate-400"
              />
            </div>
          </div>
          <div className="flex flex-col justify-center ml-6 md:ml-0 lg:ml-0 p-0 md:p-2 mt-0 md:mt-5">
            <h1 className="text-xl my-2 leading-snug break-words max-w-md text-[#94A3B8]">
              <span className="font-semibold text-[#38BDF8] drop-shadow-[0px_0px_10px_#38BDF8]">
                EZKART
              </span>{" "}
              – A Full Stack E-Commerce Web Application using MERN Stack
            </h1>
            <div className="flex gap-3">
              <a
                href="https://ezkart-online-shopping-in.netlify.app/"
                target="_blank"
              >
                <button className="py-2 px-3 font-semibold rounded my-2 cursor-pointer border border-[#38BDF8] text-[#38BDF8] bg-[#0d1425] hover:bg-[#38BDF8] hover:text-black transition-all duration-600 ease-in-out">
                  View Site
                </button>
              </a>
              <a
                href="https://github.com/harisudhan03/Ezkart-e-commerce"
                target="_blank"
                className="py-1 px-3 border border-gray-500 bg-gray-500 rounded my-2 cursor-pointer hover:bg-[#0d1425] hover:border-[#38BDF8] hover:text-[#38BDF8] transition-all duration-600 ease-in-out"
              >
                <span>
                  <SiGithub className="w-8 h-8" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* second imgae */}
      <div
        className="flex justify-center items-center my-20"
        data-aos="fade-up"
        data-aos-anchor-placement="center-bottom"
      >
        <div className="grid grid-cols md:grid-cols-2 lg:grid-cols-2 max-w-6xl gap-20 md:gap-5 lg:gap-10">
          <div className="order-1 md:order-2 flex justify-center items-center mr-0 md:mr-10 lg:mr-25 mb-4 cursor-pointer hover:scale-105 hover:-translate-xy-5 hover:drop-shadow-[0px_0px_12px_#38BDF8] transition-all duration-400 ease-in-out">
            <div className="w-80 h-30 md:w-110 md:h-50">
              <img
                src="/images/forever.png"
                alt=""
                className="w-80 h-50 md:w-110 md:h-60 rounded border-2 border-slate-400"
              />
            </div>
          </div>
          <div className="order-2 md:order-1 flex flex-col justify-center ml-6 md:ml-10 lg:ml-25 p-1 md:p-0 mt-0 md:mt-5">
            <h1 className="text-xl my-2 leading-snug break-words max-w-md text-[#94A3B8] ">
              <span className="font-semibold text-[#38BDF8] drop-shadow-[0px_0px_10px_#38BDF8]">
                FOREVER FASHION
              </span>{" "}
              – Online Clothing Web Application using React Js, and Tailwind CSS
            </h1>
            <div className="flex gap-3">
              <a href="https://forever-shopify.netlify.app/" target="_blank">
                <button className="py-2 px-3 font-semibold rounded my-2 cursor-pointer border border-[#38BDF8] text-[#38BDF8] bg-[#0d1425] hover:bg-[#38BDF8] hover:text-black transition-all duration-600 ease-in-out">
                  View Site
                </button>
              </a>
              <a
                href="https://github.com/harisudhan03/Frontend-Ecommerce"
                target="_blank"
                className="py-1 px-3 border border-gray-500 bg-gray-500 rounded my-2 cursor-pointer  hover:bg-[#0d1425] hover:border-[#38BDF8] hover:text-[#38BDF8] transition-all duration-600 ease-in-out"
              >
                <span>
                  <SiGithub className="w-8 h-8" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Third image  */}
      <div
        className="flex justify-center items-center my20"
        data-aos="fade-up"
        data-aos-anchor-placement="center-bottom"
      >
        <div className="grid grid-cols md:grid-cols-2 lg:grid-cols-2 max-w-6xl gap-20 md:gap-5 lg:gap-10">
          <div className="flex justify-center items-center ml-0 md:ml-10 lg:ml-10 mb-4 cursor-pointer hover:scale-105 hover:-translate-xy-5 hover:drop-shadow-[0px_0px_12px_#38BDF8] transition-all duration-400 ease-in-out">
            <div className="w-80 h-30 md:w-115 md:h-50">
              <img
                src="/images/netflix.png"
                alt=""
                className="w-80 h-50 md:w-115 md:h-60 rounded border-2 border-slate-400"
              />
            </div>
          </div>
          <div className="flex flex-col justify-center ml-6 md:ml-0 lg:ml-0 p-1 md:p-2 mt-0 md:mt-5">
            <h1 className="text-xl my-2 leading-snug break-words max-w-md text-[#94A3B8]">
              <span className="font-semibold text-[#38BDF8] drop-shadow-[0px_0px_10px_#38BDF8]">
                NETFLIX
              </span>
              -Clone Movie Streaming Web Application using React Js & Firebase
            </h1>
            <div className="flex gap-3">
              <a href="https://flix-movie-clone.netlify.app/" target="_blank">
                <button className="py-2 px-3 font-semibold rounded my-2 cursor-pointer border border-[#38BDF8] text-[#38BDF8] bg-[#0d1425] hover:bg-[#38BDF8] hover:text-black transition-all duration-600 ease-in-out">
                  View Site
                </button>
              </a>
              <a
                href="https://github.com/harisudhan03/Netflix-clone"
                target="_blank"
                className="py-1 px-3 border border-gray-500 bg-gray-500 rounded my-2 cursor-pointer  hover:bg-[#0d1425] hover:border-[#38BDF8] hover:text-[#38BDF8] transition-all duration-600 ease-in-out"
              >
                <span>
                  <SiGithub className="w-8 h-8" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Fourth image */}
      <div
        className="flex justify-center items-center my-20"
        data-aos="fade-up"
        data-aos-anchor-placement="center-bottom"
      >
        <div className="grid grid-cols md:grid-cols-2 lg:grid-cols-2 max-w-6xl gap-20 md:gap-5 lg:gap-10">
          <div className="order-1 md:order-2 flex justify-center items-center mr-0 md:mr-10 lg:mr-25 mb-4 cursor-pointer hover:scale-105 hover:-translate-xy-5 hover:drop-shadow-[0px_0px_12px_#38BDF8] transition-all duration-400 ease-in-out">
            <div className="w-80 h-30 md:w-110 md:h-50 ">
              <img
                src="/images/real-estate.png"
                alt=""
                className="w-80 h-50 md:w-110 md:h-60 rounded border-2 border-slate-400"
              />
            </div>
          </div>
          <div className="order-2 md:order-1 flex flex-col justify-center ml-6 md:ml-10 lg:ml-25 p-1 md:p-0 mt-0 md:mt-5">
            <h1 className="text-xl my-2 leading-snug break-words max-w-md text-[#94A3B8]">
              <span className="font-semibold text-[#38BDF8] drop-shadow-[0px_0px_10px_#38BDF8]">
                ZONER
              </span>{" "}
              – Real Estate Website using React Js, and Tailwind CSS
            </h1>
            <div className="flex gap-3">
              <a
                href="https://real-estate-sales.netlify.app/login"
                target="_blank"
              >
                <button className="py-2 px-3 font-semibold rounded my-2 cursor-pointer border border-[#38BDF8] text-[#38BDF8] bg-[#0d1425] hover:bg-[#38BDF8] hover:text-black transition-all duration-600 ease-in-out">
                  View Site
                </button>
              </a>
              <a
                href="https://github.com/harisudhan03/Real-Estate"
                target="_blank"
                className="py-1 px-3 border border-gray-500 bg-gray-500 rounded my-2 cursor-pointer  hover:bg-[#0d1425] hover:border-[#38BDF8] hover:text-[#38BDF8] transition-all duration-600 ease-in-out"
              >
                <span>
                  <SiGithub className="w-8 h-8" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Fiveth image */}
      <div
        className="flex justify-center items-center my-20"
        data-aos="fade-up"
        data-aos-anchor-placement="center-bottom"
      >
        <div className="grid grid-cols md:grid-cols-2 lg:grid-cols-2 max-w-6xl gap-20 md:gap-5 lg:gap-10">
          <div className="flex justify-center items-center ml-0 md:ml-10 lg:ml-15 mb-4 cursor-pointer hover:scale-105 hover:-translate-xy-5 hover:drop-shadow-[0px_0px_12px_#38BDF8] transition-all duration-400 ease-in-out">
            <div className="w-80 h-30 md:w-110 md:h-50 ">
              <img
                src="/images/weather.png"
                alt=""
                className="w-80 h-50 md:w-110 md:h-60 rounded border-2 border-slate-400"
              />
            </div>
          </div>
          <div className="flex flex-col justify-center ml-6 md:ml-0 lg:ml-0 p-1 md:p-2 mt-0 md:mt-5">
            <h1 className="text-xl my-2 leading-snug break-words max-w-md text-[#94A3B8]">
              <span className="font-semibold text-[#38BDF8] drop-shadow-[0px_0px_10px_#38BDF8]">
                Weatherly
              </span>{" "}
              – Real-Time Weather Application using OpenWeather API
            </h1>
            <div className="flex gap-3">
              <a
                href="https://weather-condition-serach.netlify.app/"
                target="_blank"
              >
                <button className="py-2 px-3 font-semibold rounded my-2 cursor-pointer border border-[#38BDF8] text-[#38BDF8] bg-[#0d1425] hover:bg-[#38BDF8] hover:text-black transition-all duration-600 ease-in-out">
                  View Site
                </button>
              </a>
              <a
                href="https://github.com/harisudhan03/weather-app"
                target="_blank"
                className="py-1 px-3 border border-gray-500 bg-gray-500 rounded my-2 cursor-pointer  hover:bg-[#0d1425] hover:border-[#38BDF8] hover:text-[#38BDF8] transition-all duration-600 ease-in-out"
              >
                <span>
                  <SiGithub className="w-8 h-8" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Project;
