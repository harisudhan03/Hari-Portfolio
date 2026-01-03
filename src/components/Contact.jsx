import React from "react";
import { TfiEmail } from "react-icons/tfi";
import { FaPhone } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import { useInView } from "react-intersection-observer";

const Contact = () => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <div id="contact" className="scroll-mt-24 my-22">
      <h1 className="text-3xl font-bold text-center">
        Let's <span className="text-[#38BDF8]">Connect</span>
      </h1>
      <div className="flex justify-center items-center">
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-10 md:gap-5 lg:gap-20 justify-center items-center mt-10 ">
          <div
            ref={ref}
            className="w-[320px] h-[320px] sm:w-[340px] sm:h-[340px] md:w-[420px] md:h-[420px] lg:w-[500px] lg:h-[500px] overflow-hidden rounded-full mb-4 lg:mb-0 drop-shadow-[0px_10px_20px_#38BDF8]"
          >
            {inView && (
              <spline-viewer
                className="text-[#38BDF8]"
                url="https://prod.spline.design/fODHd5Dg2xXbbr31/scene.splinecode"
              ></spline-viewer>
            )}
          </div>
          <div className="flex flex-col gap-5 items-center justify-center">
            <div data-aos="fade-up" data-aos-anchor-placement="top-bottom">
              <div className="w-80 h-25 lg:w-100 lg:h-25 border-2 border-[#38BDF8] shadow-[0px_0px_10px_#38BDF8] hover:scale-105 hover:-translate-xy-3 transition-all duration-400 ease-in-out">
                <div className="flex items-center gap-2 px-4 py-3">
                  <span>
                    <TfiEmail className="w-6 h-6 text-[#38BDF8]" />
                  </span>
                  <h1 className="font-semibold text-[#38BDF8]">Email</h1>
                </div>
                <a
                  href="mailto:hharisudhan45@gmail.com"
                  target="_blank"
                  className="px-4 text-[#38BDF8]"
                >
                  hharisudhan45@gmail.com
                </a>
              </div>
            </div>

            <div data-aos="fade-up" data-aos-anchor-placement="top-bottom">
              <div className="w-80 h-25 lg:w-100 lg:h-25 border-2 border-[#38BDF8] shadow-[0px_0px_10px_#38BDF8] hover:scale-105 hover:-translate-xy-3 transition-all duration-400 ease-in-out">
                <div className="flex items-center gap-2 px-4 py-3">
                  <span>
                    <FaPhone className="w-6 h-6 text-[#38BDF8]" />
                  </span>
                  <h1 className="font-semibold text-[#38BDF8]">Phone</h1>
                </div>
                <a
                  href="tel:+918667553861"
                  target="_blank"
                  className="px-4 text-[#38BDF8]"
                >
                  +91 86675 53861
                </a>
              </div>
            </div>

            <div data-aos="fade-up" data-aos-anchor-placement="top-bottom">
              <div className="w-80 h-25 lg:w-100 lg:h-25 border-2 border-[#38BDF8] shadow-[0px_0px_10px_#38BDF8] hover:scale-105 hover:-translate-xy-3 transition-all duration-400 ease-in-out">
                <div className="flex items-center gap-2 px-4 py-3">
                  <span>
                    <FaLinkedin className="w-6 h-6 text-[#38BDF8]" />
                  </span>
                  <h1 className="font-semibold text-[#38BDF8]">LinkedIn</h1>
                </div>
                <a
                  href="https://www.linkedin.com/in/hari-sudhan-/"
                  target="_blank"
                  className="px-4 text-[#38BDF8]"
                >
                  linkedin.com/in/harisudhan
                </a>
              </div>
            </div>

            <div data-aos="fade-up" data-aos-anchor-placement="top-bottom">
              <div className="w-80 h-25 lg:w-100 lg:h-25 border-2 border-[#38BDF8] shadow-[0px_0px_10px_#38BDF8] hover:scale-105 hover:-translate-xy-3 transition-all duration-400 ease-in-out">
                <div className="flex items-center gap-2 px-4 py-3">
                  <span>
                    <FaGithub className="w-6 h-6 text-[#38BDF8]" />
                  </span>
                  <h1 className="font-semibold text-[#38BDF8]">GitHub</h1>
                </div>
                <a
                  href="https://github.com/harisudhan03"
                  target="_blank"
                  className="px-4 text-[#38BDF8]"
                >
                  github.com/harisudhan03
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
