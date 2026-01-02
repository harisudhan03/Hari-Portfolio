import React from 'react'
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { FiLinkedin } from "react-icons/fi";
import { LuLinkedin } from "react-icons/lu";


const Home = () => {

    const roles = [
    "Full Stack Developer",
    "React Js Developer",
  ];

  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

useEffect(() => {
  const current = roles[roleIndex];
  let timeout;

  if (!isDeleting) {
    timeout = setTimeout(() => {
      setText(current.substring(0, charIndex + 1));
      setCharIndex((prev) => prev + 1);

      if (charIndex + 1 === current.length) {
        setTimeout(() => setIsDeleting(true), 1500);
      }
    }, 150); // typing speed
  } else {
    timeout = setTimeout(() => {
      setText(current.substring(0, charIndex - 1));
      setCharIndex((prev) => prev - 1);

      if (charIndex - 1 === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, 80); // deleting speed
  }

  return () => clearTimeout(timeout);
}, [charIndex, isDeleting, roleIndex]);

  return (
    <section id="home" className="pt-20">
      <div className="mx-auto px-10">
        <div className="flex justify-center items-center">
          <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-2 md:gap-5 lg:gap-15 justify-center items-center">
            <div className="mt-5 md:mt-15 justify-items-start lg:text-center">
              <div className="justify-items-start md:text-left ml-[-20px] lg:ml-40">
                <div className="animate__animated animate__slideInDown animate__slow 2s ">
                  <AnimatePresence mode="wait">
                    <motion.h3
                      key={text}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 1, y: -5 }}
                      transition={{ duration: 0.2, type: "tween" }}
                      className="py-1 md:py-4 text-2xl md:text-3xl lg:text-5xl font-semibold text-[#38BDF8]"
                    >
                      {text}
                      <span className="animate-blink">|</span>
                    </motion.h3>
                  </AnimatePresence>
                  <h1 className="py-0 md:py-2 text-2xl md:text-5xl font-semibold animate__animated animate__fadeIn animate__slow 2s ">
                    HEY, I AM
                  </h1>
                  <h1 className="py-0.5 md:py-2 text-2xl md:text-5xl font-semibold text-[#38BDF8] animate__animated animate__fadeIn animate__slow 2s animate__delay-1s">
                    Harisudhan
                  </h1>
                </div>
                <h1 className="py-2 md:py-3 md:text-2xl font-semibold animate__animated animate__fadeIn animate__slower 3s animate__delay-2s">
                  MERN Stack Developer | React Js Developer
                </h1>
                <div className="flex justify-center gap-2 md:gap-4 items-center py-2 md:py-4">
                  <a
                    href="https://github.com/harisudhan03"
                    target="_blank"
                    className="animate__animated animate__fadeInUp animate__slow 2s animate__delay-1s"
                  >
                    <span>
                      <SiGithub className="w-9 h-9 md:w-11 md:h-11 text-[#38BDF8] rounded-full hover:scale-120 hover:-translate-xy-5 hover:drop-shadow-[0px_0px_12px_#38BDF8] transition-all duration-400 ease-in-out" />
                    </span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/hari-sudhan-/"
                    target="_blank"
                    className="animate__animated animate__fadeInUp animate__slow 2s animate__delay-2s"
                  >
                    <span>
                      <FaLinkedin className="w-9 h-9 md:w-11 md:h-11 text-[#38BDF8] hover:scale-120 hover:-translate-xy-5 hover:drop-shadow-[0px_0px_10px_#38BDF8] transition-all duration-400 ease-in-out" />
                    </span>
                  </a>
                  <a
                    href="https://www.instagram.com/hari._x.93/"
                    target="_blank"
                    className="animate__animated animate__fadeInUp animate__slow 2s animate__delay-3s"
                  >
                    <span>
                      <FaInstagram className="w-9 h-9 md:w-11 md:h-11 text-[#38BDF8] hover:scale-120 hover:-translate-xy-5 hover:drop-shadow-[0px_0px_10px_#38BDF8] transition-all duration-400 ease-in-out" />
                    </span>
                  </a>
                </div>
              </div>
            </div>

            <div className="mb-4 mt-4 md:mt-20 ml-5 md:ml-25">
              <div className="box-img md:w-80 md:h-80 flex justify-center items-center animate__animated animate__fadeIn animate__slower 3s animate__delay-1s">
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
                      src="/images/hari2-artguru.png"
                      alt=""
                      className="w-50 h-55 md:w-100 md:h-95 rounded-full bg-[#38BDF8] border-3 border-slate-300 shadow-[0_0_60px_#38BDF8]"
                    />
                  }
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 justify-center items-center md:flex-row md:gap-8  mt-6 md:mt-25 mb-10 mr-0 md:mr-5 animate__animated animate__slideInUp ">
          <h1 className="flex font-bold text-[#38BDF8] drop-shadow-[0px_0px_10px_#38BDF8] text-base md:text-xl">
            My Tech Stack
          </h1>
          <motion.div
            animate={{
              y: [0, -6, -12, -18, -12, -6, 0, 6, 0],
              rotate: [0, 1, 0, -1, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div className="gap-3 md:gap-4 flex justify-center items-center">
              <img
                src="/images/html.svg"
                alt=""
                className="w-10 h-10 md:w-15 md:h-15"
              />
              <img
                src="/images/css.svg"
                alt=""
                className="w-10 h-10 md:w-15 md:h-15"
              />
              <img
                src="/images/javascript.webp"
                alt=""
                className="w-10 h-10 md:w-15 md:h-15"
              />
              <img
                src="/images/react.svg"
                alt=""
                className="w-10 h-10 md:w-15 md:h-15"
              />
              <img
                src="/images/node-js.png"
                alt=""
                className="w-10 h-10 md:w-15 md:h-15"
              />
              <img
                src="/images/db.webp"
                alt=""
                className="w-10 h-10 md:w-15 md:h-15"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Home