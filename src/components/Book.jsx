import React from 'react'

const Book = () => {
    return (
      <div id="certification" className="scroll-mt-24 my-22 mb-35">
        <h1 className="text-3xl font-bold text-center">
          My <span className="text-[#38BDF8]">Certificates</span>
        </h1>
        <div className="flex flex-col md:flex-col lg:flex-row justify-center items-center my-20 gap-10">
          <div data-aos="fade-up" data-aos-anchor-placement="top-bottom">
            <div className=" w-80 h-59  border border-slate-500 rounded-2xl cursor-pointer shadow-[0_0px_20px_#38BDF8] hover:scale-150 hover:-translate-y-5 transition-all duration-600 ease-in-out">
              <img src="/images/jsc.png" alt="" className="rounded-2xl" />
            </div>
          </div>

          <div data-aos="fade-up" data-aos-anchor-placement="top-bottom">
            <div className="w-80 h-100  border-2 border-gray-500 rounded-2xl cursor-pointer shadow-[0_10px_20px_#38BDF8]  hover:scale-130 hover:-translate-y-5 transition-all duration-600 ease-in-out">
              <img
                src="/images/mernc.png"
                alt=""
                className="rounded-2xl w-100 h-100"
              />
            </div>
          </div>

          <div data-aos="fade-up" data-aos-anchor-placement="top-bottom">
            <div className="w-80 h-60  border-2 border-slate-500  rounded-2xl cursor-pointer shadow-[0_0px_20px_#38BDF8] hover:scale-150 hover:-translate-y-5 transition-all duration-600 ease-in-out">
              <img
                src="/images/rc.png"
                alt=""
                className="rounded-2xl w-100 h-60"
              />
            </div>
          </div>
        </div>
      </div>
    );
}

export default Book