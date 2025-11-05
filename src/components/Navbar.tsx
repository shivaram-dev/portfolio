import menuImg from "../assets/menu.svg";
import closeImg from "../assets/close.svg";
import { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <>
      <header className="flex items-center justify-between px-5 py-3 sm:px-10 sm:py-5 md:px-15 md:py-7 lg:px-20">
        <a
          className="font-family-primary cursor-pointer text-2xl font-bold text-white"
          href="#"
        >
          SHIVA&nbsp;RAM
        </a>

        {/* Mobile navbar */}
        <button
          onClick={toggleMenu}
          className={`cursor-pointer py-3 transition-opacity duration-300 lg:hidden ${isMenuOpen ? "opacity-0" : ""}`}
          aria-label="open sidebar"
          aria-expanded={isMenuOpen}
          aria-controls="navbar"
        >
          <img className="h-10 w-auto" src={menuImg} alt="menu" />
        </button>

        <div
          className={`fixed inset-0 z-2 bg-black/50 lg:hidden ${isMenuOpen ? "" : "hidden"}`}
          id="overlay"
          onClick={toggleMenu}
          aria-hidden="true"
        ></div>

        <nav
          id="navbar"
          className={`bg-primary/70 webkit-blur fixed top-0 z-5 flex h-screen w-50 flex-col items-center justify-start gap-5 backdrop-blur-[30] transition-[right] duration-300 sm:w-70 lg:hidden ${isMenuOpen ? "right-0" : "-right-full"}`}
          inert={!isMenuOpen}
        >
          <button
            onClick={toggleMenu}
            className="cursor-pointer self-start px-6 pt-5 sm:pt-8 md:pt-10"
            aria-label="close sidebar"
          >
            <img className="h-10 w-auto" src={closeImg} alt="close" />
          </button>
          <a
            onClick={toggleMenu}
            className="w-full self-start px-8 pt-5 text-white"
            href="#skills"
          >
            Skills
          </a>
          <a
            onClick={toggleMenu}
            className="w-full self-start px-8 pt-5 text-white"
            href="#projects"
          >
            Projects
          </a>
          <a
            onClick={toggleMenu}
            className="w-full self-start px-8 py-5 text-white"
            href="/shiva-resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </a>
          <a
            onClick={toggleMenu}
            className="bg-button w-full self-start px-8 py-5 font-semibold text-white"
            href="#contact"
          >
            Contact
          </a>
        </nav>

        {/* Desktop navbar */}
        <nav className="hidden lg:flex lg:items-center lg:justify-between lg:gap-20">
          <a className="text-white" href="#skills">
            Skills
          </a>
          <a className="text-white" href="#projects">
            Projects
          </a>
          <a
            className="text-white"
            href="/shiva-resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </a>
          <a
            className="bg-button inline-block rounded-3xl px-8 py-3 font-semibold text-white"
            href="#contact"
          >
            Contact
          </a>
        </nav>
      </header>
    </>
  );
};

export default Navbar;
