import React from 'react'
import { FaArrowTrendUp } from "react-icons/fa6";
import { MdOutlineFileDownload } from "react-icons/md";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { GrDocumentText } from "react-icons/gr";

export const Resume = () => {
  return (
    <div id="resume" className="scroll-mt-24 text-[#CBD5E1]">
      <h1 className="text-3xl font-bold text-center">
        Professional <span className="text-[#38BDF8]">Resume</span>
      </h1>
      <h1 className="text-base text-center py-3">
        Download my resume to explore my skills, projects, and experience as a
        MERN Full Stack Developer.
      </h1>
      <div className="flex justify-center items-center">
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-2 md:gap-5 lg:gap-10 justify-center items-center mt-5 ">
          <div data-aos="fade-up" data-aos-anchor-placement="top-bottom">
            <div className="w-80 h-150 md:w-100 md:h-120 border border-sky-300 rounded ml-2 md:ml-0 hover:shadow-[0px_0px_15px_#38BDF8] hover:scale-101 hover:-translate-y-2 transition-all duration-600 ease-in-out">
              <div className="flex flex-col gap-2 justify-center items-center p-3">
                <div className="my-1 flex justify-center items-center">
                  <div className="w-15 h-15 border border-sky-300 rounded-full flex justify-center items-center">
                    <span>
                      <GrDocumentText className="w-8 h-8 text-[#38BDF8]" />
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-center items-center my-1">
                  <h1 className="font-semibold text-lg my-1 text-[#FFFFFF]">
                    Resume Preview
                  </h1>
                  <p className="text-sm">
                    View my professional summary and qualifications
                  </p>
                </div>
                <div>
                  <h1 className="text-lg font-semibold my-2 text-[#FFFFFF]">
                    Key Highlights :
                  </h1>
                  <div className="text-sm my-2">
                    <p className="my-2">
                      <span className="text-[#FFFFFF]">•</span> Entry-level MERN
                      Full Stack Developer
                    </p>
                    <p className="my-2">
                      <span className="text-[#FFFFFF]">•</span> Strong
                      foundation in React, Node.js, Express & MongoDB
                    </p>
                    <p className="my-2">
                      <span className="text-[#FFFFFF]">•</span> Experience
                      building full-stack projects & RESTful APIs
                    </p>
                    <p className="my-2">
                      <span className="text-[#FFFFFF]">•</span> Hands-on with
                      Redux, Context API & Tailwind CSS
                    </p>
                    <p className="my-2">
                      <span className="text-[#FFFFFF]">•</span> Built and
                      deployed real-world applications
                    </p>
                    <p className="my-2">
                      <span className="text-[#FFFFFF]">•</span> Certified in
                      MERN Stack, React & JavaScript
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-2 ml-2">
                <a
                  href="/Harisudhan_Mern Full stack developer.pdf"
                  target="_blank"
                >
                  <div className="w-70 h-10 md:w-90 md:h-10 border rounded border-[#38BDF8] text-[#38BDF8] font-semibold hover:bg-[#38BDF8] hover:text-black transition-all duration-600 ease-in-out my-2 cursor-pointer flex justify-center items-center gap-2">
                    <MdOutlineRemoveRedEye className="w-5 h-5" />
                    Preview Resume
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-anchor-placement="center-bottom">
            <div className="w-80 h-130 md:w-100 md:h-120 border border-sky-300 rounded ml-2 md:ml-0 hover:shadow-[0px_0px_15px_#38BDF8] hover:scale-101 hover:-translate-y-2 transition-all duration-600 ease-in-out">
              <div className="flex flex-col gap-2 justify-center p-3">
                <div className="my-1 flex justify-center items-center">
                  <div className="w-15 h-15 border border-sky-300 rounded-full flex justify-center items-center">
                    <span>
                      <MdOutlineFileDownload className="w-10 h-10 text-[#38BDF8]" />
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-center items-center my-1">
                  <h1 className="font-semibold text-lg my-1 text-[#FFFFFF]">
                    Download Resume
                  </h1>
                  <p className="text-sm">
                    Get the complete PDF version of my resume for free
                  </p>
                </div>

                <div>
                  <h1 className="text-lg font-semibold my-2 text-[#FFFFFF]">
                    What&apos;s Included :
                  </h1>
                  <div className="text-sm my-2">
                    <p className="my-2">
                      <span className="text-[#FFFFFF]">•</span> Profile summary
                      & technical skills
                    </p>
                    <p className="my-2">
                      <span className="text-[#FFFFFF]">•</span> Full-stack
                      project experience
                    </p>
                    <p className="my-2">
                      <span className="text-[#FFFFFF]">•</span> Education &
                      certifications
                    </p>
                    <p className="my-2">
                      <span className="text-[#FFFFFF]">•</span> Tools,
                      technologies & APIs used
                    </p>
                    <p className="my-2">
                      <span className="text-[#FFFFFF]">•</span> Contact &
                      portfolio links
                    </p>
                    <div className="flex justify-between text-sm text-gray-500 mt-3 p-2">
                      <div className="flex justify-center items-center gap-2">
                        <FaArrowTrendUp /> <span>Downloads: 127</span>
                      </div>
                      <span>PDF • 1.5 MB</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-2 ml-2">
                <a
                  href="/Harisudhan_Mern Full stack developer.pdf"
                  download="resume.pdf"
                >
                  <div className="w-70 h-10 md:w-90 md:h-10 border border-gray-500 bg-[#38BDF8] text-black font-semibold hover:bg-[#0d1425] hover:border-[#38BDF8] hover:text-[#38BDF8] transition-all duration-600 ease-in-out rounded my-2 cursor-pointer flex justify-center items-center gap-2">
                    <MdOutlineFileDownload className="w-5 h-5" />
                    Download PDF Resume
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
