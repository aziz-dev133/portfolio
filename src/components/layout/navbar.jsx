import React from "react";
import logo from "../../assets/images/file_00000000a4e4720ab16d5865e0b48dac.png";
import { useState } from "react";
import SidebarLogo from "../common/SidebarLogo";

const navlinks = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#project", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [show, setShow] = useState(false);
  const showMenu = () => {
    if (show == false) {
      setShow(true);
    } else {
      setShow(false);
      // setShow(true);
    }
  };
  const close=()=>{
    setShow(false);
  };
  return (
    <div className="sm:sticky sm:top-0  sticky top-0 z-40 bg-gray-950">
      <div className="  lg:w-3/4 w-full flex justify-between items-center mt-6 m-auto  pr-8 pl-8 ">
        <div className="lg:w-25 w-15 h-15 lg:h-25">
          <a className="hover:cursor-pointer">
            <img
              src={logo}
              className="w-full h-full rounded-full  shadow-[0_0_12px_#22d3ee,0_0_88px_#06b6d4]"
            />
          </a>
        </div>

        <div className="  md:py-8   ">
          <div className=" hidden  rounded-2xl   w-90 md:flex justify-around ">
            {navlinks.map((link, indx) => (
              <a
                href={link.href}
                key="indx"
                className="font-outfit font-bold text-cyan-600 py-1.5 "
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <button
          onClick={showMenu}
          className="md:hidden  right-6 hover:cursor-pointer "
        >
          <SidebarLogo />
        </button>
      </div>

      {show && (
        <div className="border w-25  absolute right-0  md:hidden text-cyan-400   bg-slate-900 flex flex-col items-center justify-around gap-2 animate-fade-in rounded-l-3xl">
          <div className="w-full h-66  mt-4 flex-col flex gap-10 items-center justify-center ">
            {navlinks.map((link, indx) => (
              <button className="flex flex-col " onClick={close}>
                <a
                  href={link.href}
                  key="indx"
                  className="font-serif pr-4 pl-4 hover:border-b-1  w-full   "
                >
                  {link.label}
                </a>
              </button>
            ))}
          </div>
          
        </div>
      )}
    </div>
  );
}
