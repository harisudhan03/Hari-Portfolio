import React from "react";
import { IoSchoolSharp } from "react-icons/io5";
import { FaSchool } from "react-icons/fa";

const Education = () => {
  return (
    <div id="education" className="scroll-mt-24 my-25 text-[#CBD5E1]">
      <h1 className="text-3xl font-bold text-center text-[#38BDF8]">
        Education
      </h1>
      <div className="flex flex-col gap-10 justify-center items-center my-12">
        <div data-aos="fade-up" data-aos-anchor-placement="center-bottom">
          <div className="w-80 h-80 p-2 md:p-0 md:w-2xl md:h-40 lg:w-5xl lg:h-30 border-2 border-slate-500 hover:text-[#38BDF8] hover:border-[#38BDF8] rounded cursor-pointer hover:shadow-[0_15px_20px_#38BDF8] hover:scale-110 hover:-translate-y-[-3px] transition-all duration-600 ease-in-out">
            <div className="flex flex-col md:flex-row gap-5 md:gap-10 p-3 md:p-7 justify-center items-center">
              <div className="">
                <span>
                  <IoSchoolSharp className="w-30 h-10 md:w-10 md:h-10 text-[#38BDF8]" />
                </span>
              </div>
              <div className="">
                <h1 className="font-semibold text-2xl">
                  BCA - Dr. SNS Rajalakshmi College of Arts & Science,
                  Coimbatore
                </h1>
                <p className="text-lg">
                  Bachelor of Computer Applications | 2022–2025
                </p>
              </div>
            </div>
          </div>
        </div>

        <div data-aos="fade-up" data-aos-anchor-placement="top-bottom">
          <div className="w-80 h-70 p-2 md:p-0 md:w-2xl md:h-40 lg:w-5xl lg:h-30 border-2 border-slate-500 hover:text-[#38BDF8] hover:border-[#38BDF8] rounded cursor-pointer hover:shadow-[0_15px_20px_#38BDF8] hover:scale-110 hover:-translate-y-[-3px] transition-all duration-600 ease-in-out">
            <div className="flex flex-col md:flex-row gap-5 md:gap-10 p-3 md:p-7 items-center">
              <div className="">
                <span>
                  <FaSchool className="w-30 h-10 md:w-10 md:h-10 text-[#38BDF8]" />
                </span>
              </div>
              <div className="">
                <h1 className="font-semibold text-2xl">
                  HSC - NSKP Higher Secondary School,Theni Gudalur
                </h1>
                <p className="text-lg">
                  Higher Secondary Education | 2020–2022
                </p>
              </div>
            </div>
          </div>
        </div>

        <div data-aos="fade-up" data-aos-anchor-placement="top-bottom">
          <div className="w-80 h-60 p-2 md:p-0 md:w-2xl md:h-40 lg:w-5xl lg:h-30 border-2 border-slate-500 hover:text-[#38BDF8] hover:border-[#38BDF8] rounded cursor-pointer hover:shadow-[0_15px_20px_#38BDF8] hover:scale-110 hover:-translate-y-[-3px] transition-all duration-600 ease-in-out">
            <div className="flex flex-col md:flex-row gap-5 md:gap-10 p-3 md:p-7 items-center">
              <div className="">
                <span>
                  <FaSchool className="w-30 h-10 md:w-10 md:h-10 text-[#38BDF8]" />
                </span>
              </div>
              <div className="">
                <h1 className="font-semibold text-2xl mt-2 md:mt-0">
                  SSLC - NSKP Higher Secondary School,Theni Gudalur
                </h1>
                <p className="text-lg">Secondary Education | 2020</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;
