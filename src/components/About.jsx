import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="scroll-mt-24 py-7">
      <div className="mx-auto px-10">
        <h1 className="text-4xl font-bold text-center text-[#CBD5E1]">
          About <span className="text-[#38BDF8]">Me</span>
        </h1>
        <div className="flex justify-center items-center">
          <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-2 md:gap-5 lg:gap-10 justify-center items-center">
            <div
              className="mb-2 mt-6 md:mt-10 ml-0 md:ml-0 lg:ml-30 flex justify-center items-center"
              data-aos="fade-up"
              data-aos-anchor-placement="top-bottom"
            >
              <div className="w-70 h-70 md:w-90 md:h-90 lg:w-115 lg:h-115 flex justify-center items-center">
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  {
                    <img
                      src="/images/aboutimg.png"
                      alt=""
                      className="rounded border-3 border-slate-300 shadow-[0_10px_20px_#38BDF8]"
                    />
                  }
                </motion.div>
              </div>
            </div>
            <div className="mt-4 md:mt-10">
              <div className="">
                <h1 className="text-lg mb-4 text-[#CBD5E1]">
                  I'm <strong className="text-[#FFFFFF] ">Harisudhan</strong>, a
                  passionate{" "}
                  <strong className="text-[#38BDF8] drop-shadow-[0_0_6px_#38BDF8]">
                    MERN Full Stack Developer
                  </strong>{" "}
                  with a strong foundation in both{" "}
                  <strong className="text-[#38BDF8]">frontend</strong> and{" "}
                  <strong className="text-[#38BDF8]">backend </strong>
                  technologies.
                </h1>
                <h1 className="py-2 md:py-3 text-base text-[#CBD5E1]">
                  • 🌐 Specialized in building{" "}
                  <strong className="">
                    clean, responsive user interfaces{" "}
                  </strong>
                  using{" "}
                  <strong className="">
                    HTML, CSS, JavaScript, React.js, Tailwind CSS, and Bootstrap
                  </strong>
                </h1>
                <h1 className="py-2 md:py-3 text-base text-[#CBD5E1]">
                  • ⚙️ <strong>Backend experience</strong> with{" "}
                  <strong>Node.js and Express.js</strong>, working with{" "}
                  <strong>MongoDB</strong> for data management.
                </h1>
                <h1 className="py-2 md:py-3 text-base text-[#CBD5E1]">
                  • 🚀 <strong>Hands-on experience</strong> developing and
                  integrating <strong>RESTful APIs</strong> and deploying <br />
                  <strong>full-stack web applications</strong>.
                </h1>
                <h1 className="py-2 md:py-3 text-base text-[#CBD5E1]">
                  • 📈 <strong>Strong understanding</strong> of{" "}
                  <strong>full-stack application flow</strong>, modern web
                  tools, and <strong>real-world problem solving</strong>.
                </h1>
                <h1 className="py-2 md:py-3 text-base text-[#CBD5E1]">
                  • 🤝 <strong>Motivated to contribute</strong> to{" "}
                  <strong>
                    collaborative, growth-oriented development teams
                  </strong>
                  .
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
