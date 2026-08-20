





import { useState } from "react";
import logo from "../../../public/images/file_00000000a4e4720ab16d5865e0b48dac.png";
import SidebarLogo from "../common/SidebarLogo";
import { title } from "motion/react-client";

const navlinks = [
  { href: "#hero", label: "Home",title:"home" },
  { href: "#about", label: "About",title:"about me" },
  { href: "#project", label: "Projects",title:"my projects" },
  { href: "#exp", label: "Experience" ,title:"experiences"},
  { href: "#call", label: "Contact" ,title:"call me" },
];

export default function Navbar() {
  const [show, setShow] = useState(false);

  const closeMenu = () => {
    setShow(false);
  };

  return (
    <header className="sticky top-0 z-50 w-[90%] rounded-2xl m-auto bg-slate-950/90  border-b border-slate-800/60">
      <div className="w-[90%] max-w-7xl h-20 mx-auto flex items-center  justify-between ">

        {/* Logo */}
     

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8  ">
          {navlinks.map((link, index) => (
            <a
              href={link.href}
              title={link.title}
              key={index}
              className="
                relative
                py-2
                text-sm
                font-outfit
                font-semibold
                text-slate-400
                hover:text-cyan-300
                transition-colors
                duration-300
                group
              "
            >
              {link.label}
              

              {/* Underline */}
              <span
                className="
                  absolute
                  left-0
                  bottom-0
                  w-0
                  h-[2px]
                  bg-cyan-400
                  rounded-full
                  group-hover:w-full
                  transition-all
                  duration-300
                "
              />
            </a>
          ))}
        </nav>
           <a
          href="#hero"
          onClick={closeMenu}
          className="w-12 h-12 md:w-14 md:h-14 shrink-0"
        >
          <img
            src={logo}
            alt="Aziz Bayani"
            className="
              w-full
              h-full
              object-cover
              rounded-full
              shadow-[0_0_12px_#22d3ee,0_0_40px_#06b6d4]
              hover:scale-105
              transition-transform
              duration-300
              
            "
          />
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setShow((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={show}
          className="
            md:hidden
            w-10
            h-10
            flex
            items-center
            justify-center
            rounded-lg
            bg-slate-900
            border
            border-slate-800
            text-cyan-300
            hover:border-cyan-500/50
            transition-all
            duration-300
          "
        >
          <SidebarLogo />
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`
          md:hidden
          overflow-hidden
          transition-all
          duration-300
          ${
            show
              ? "max-h-96 opacity-100"
              : "max-h-0 opacity-0"
          }
        `}
      >
        <nav className="w-[90%] mx-auto pb-5">
          <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
            {navlinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                onClick={closeMenu}
                className="
                  flex
                  items-center
                  px-4
                  py-3
                  rounded-xl
                  text-slate-300
                  font-outfit
                  hover:text-cyan-300
                  hover:bg-slate-800
                  transition-all
                  duration-300
                "
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
