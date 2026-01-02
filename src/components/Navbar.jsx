import React, { useEffect } from 'react'
import { useState } from "react";
import { useRef } from "react";

const Navbar = () => {

  const sections = [
    "home",
    "about",
    "resume",
    "skills",
    "project",
    "certification",
    "education",
    "contact",
  ];

    const [open, setOpen] = useState(false);
    const menuRef = useRef(null);
    const [active, setActive] = useState("home");

    useEffect(() => {
      const handleClickOutside = (event) => {
        if (menuRef.current && !menuRef.current.contains(event.target)) {
          setOpen(false);
        }
      };
      document.addEventListener("mousedown", handleClickOutside);

      const handleScroll = () => {
        sections.forEach((id) => {
          const section = document.getElementById(id);
          if (!section) return;

          const rect = section.getBoundingClientRect();
          const sectionTop = rect.top;
          const sectionHeight = rect.height;

          const viewportCenter = window.innerHeight / 2;

          if (
            sectionTop <= viewportCenter &&
            sectionTop + sectionHeight > viewportCenter
          ) {
            setActive((prev) => (prev !== id ? id : prev));
          }
        });
      };

      window.addEventListener("scroll", handleScroll);
      handleScroll(); 

      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
        window.removeEventListener("scroll", handleScroll);
      };
    }, [sections]);
  
return (
  <nav className="navbar fixed top-0 left-0 w-full z-50 shadow-2xl bg-[#0F172A]">
    <div className="mx-auto px-4">
      <div className="flex justify-between md:justify-around items-center h-16 md:h-20">
        <div>
          <a href="#home">
            <div className="cursor-pointer mt-5 md:mt-4 lg:mt-0">
              <img
                src="/images/hs6.png"
                alt=""
                className="w-full h-20 drop-shadow-[0_0px_0px_#38BDF8]"
              />
            </div>
          </a>
        </div>
        <div>
          <ul className="hidden lg:flex gap-6">
            <li>
              <a
                href="#home"
                className={`nav-link ${
                  active === "home" ? "active" : ""
                } cursor-pointer font-semibold`}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                className={`nav-link ${
                  active === "about" ? "active" : ""
                } cursor-pointer font-semibold`}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#skills"
                className={`nav-link ${
                  active === "skills" ? "active" : ""
                } cursor-pointer font-semibold`}
              >
                Skills
              </a>
            </li>
            <li>
              <a
                href="#project"
                className={`nav-link ${
                  active === "project" ? "active" : ""
                } cursor-pointer font-semibold`}
              >
                Project
              </a>
            </li>
            <li>
              <a
                href="#resume"
                className={`nav-link ${
                  active === "resume" ? "active" : ""
                } cursor-pointer font-semibold`}
              >
                Resume
              </a>
            </li>
            <li>
              <a
                href="#certification"
                className={`nav-link ${
                  active === "certification" ? "active" : ""
                } cursor-pointer font-semibold`}
              >
                Certification
              </a>
            </li>
            <li>
              <a
                href="#education"
                className={`nav-link ${
                  active === "education" ? "active" : ""
                } cursor-pointer font-semibold`}
              >
                Education
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className={`nav-link ${
                  active === "contact" ? "active" : ""
                } cursor-pointer font-semibold`}
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
        <button
          className="lg:hidden text-3xl cursor-pointer text-[#38BDF8] mt-3"
          onClick={() => setOpen(true)}
        >
          ☰
        </button>
      </div>

      <div
        ref={menuRef}
        className={`mobile-menu lg:hidden flex flex-col items-center gap-5 py-2 font-semibold ${
          open ? "open" : ""
        }`}
      >
        <a onClick={() => setOpen(false)} className="nav-link" href="#home">
          Home
        </a>
        <a onClick={() => setOpen(false)} className="nav-link" href="#about">
          About
        </a>
        <a onClick={() => setOpen(false)} className="nav-link" href="#skills">
          Skills
        </a>
        <a onClick={() => setOpen(false)} className="nav-link" href="#project">
          Project
        </a>
        <a onClick={() => setOpen(false)} className="nav-link" href="#resume">
          Resume
        </a>
        <a
          onClick={() => setOpen(false)}
          className="nav-link"
          href="#certification"
        >
          Certification
        </a>
        <a
          onClick={() => setOpen(false)}
          className="nav-link"
          href="#education"
        >
          Education
        </a>
        <a onClick={() => setOpen(false)} className="nav-link" href="#contact">
          Contact
        </a>
      </div>
    </div>
  </nav>
);
}

export default Navbar