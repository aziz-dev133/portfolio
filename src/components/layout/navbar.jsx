// import React from "react";
// import logo from "../../../public/images/file_00000000a4e4720ab16d5865e0b48dac.png";
// import { useState } from "react";
// import SidebarLogo from "../common/SidebarLogo";

// const navlinks = [
//   { href: "#hero", label: "Home" },
//   { href: "#about", label: "About" },
//   { href: "#project", label: "Projects" },
//   { href: "#contact", label: "Contact" },
// ];
// export default function Navbar() {
//   const [show, setShow] = useState(false);
//   const showMenu = () => {
//     if (show == false) {
//       setShow(true);
//     } else {
//       setShow(false);
//       // setShow(true);
//     }
//   };
//   const close=()=>{
//     setShow(false);
//   };
//   return (
//     <div className="sm:sticky sm:top-0  sticky top-0 z-40 bg-gray-950">
//       <div className="  lg:w-3/4 w-full flex justify-between items-center mt-6 m-auto  pr-8 pl-8 ">
//         <div className="lg:w-25 w-15 h-15 lg:h-25">
//           <a className="hover:cursor-pointer">
//             <img
//               src={logo}
//               className="w-full h-full rounded-full  shadow-[0_0_12px_#22d3ee,0_0_88px_#06b6d4]"
//             />
//           </a>
//         </div>

//         <div className="  md:py-8   ">
//           <div className=" hidden  rounded-2xl   w-90 md:flex justify-around ">
//             {navlinks.map((link, indx) => (
//               <a
//                 href={link.href}
//                 key="indx"
//                 className="font-outfit font-bold text-cyan-600 py-1.5 "
//               >
//                 {link.label}
//               </a>
//             ))}
//           </div>
//         </div>

//         <button
//           onClick={showMenu}
//           className="md:hidden  right-6 hover:cursor-pointer "
//         >
//           <SidebarLogo />
//         </button>
//       </div>

//       {show && (
//         <div className="border w-25  absolute right-0  md:hidden text-cyan-400   bg-slate-900 flex flex-col items-center justify-around gap-2 animate-fade-in rounded-l-3xl">
//           <div className="w-full h-66  mt-4 flex-col flex gap-10 items-center justify-center ">
//             {navlinks.map((link, indx) => (
//               <button className="flex flex-col " onClick={close}>
//                 <a
//                   href={link.href}
//                   key="indx"
//                   className="font-serif pr-4 pl-4 hover:border-b-1  w-full   "
//                 >
//                   {link.label}
//                 </a>
//               </button>
//             ))}
//           </div>
          
//         </div>
//       )}
//     </div>
//   );
// }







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
    <header className="sticky top-0 z-50 w-full bg-slate-950/90 backdrop-blur-md border-b border-slate-800/60">
      <div className="w-[90%] max-w-7xl h-20 mx-auto flex items-center justify-between">

        {/* Logo */}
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

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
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
