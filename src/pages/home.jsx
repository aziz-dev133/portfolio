// import Button from '../components/common/Button';
// import { motion } from 'motion/react';
// // import hero_bg from '../assets/images/IMG_20251029_144155.jpg';

// function Hero() {
//     const testing=()=>{
//         const link=document.createElement("a");
//         link.href=cv;
//         link.download="cv.jpg";
//         link.click();
//     };
//     const hero_bg = '../../public/images/IMG_20251029_144155.jpg';
//     const cv = '../../public/file_00000000a4e4720ab16d5865e0b48dac.png';
//   return (
//     <div className=" w-3/4 h-full mt-2 m-auto lg:flex " id="hero">
//       {/* left colomn */}
//       <div className=" w-full lg:w-1/2 h-5/6 mt-20  animate-right_colomn_of_hero_animition   ">
//         <div className=" w-85  h-7 rounded-3xl  flex items-center justify-around text-cyan-300 bg-cyan-950 animate-giga ">
//           {/* <Call/> */}
//           <div className="w-5 h-5 animate-pulse bg-cyan-400 rounded-full "></div>
//          <span className='font-bungee text-[15px]'> software Engineer . web developer</span>
//         </div>

//         <div className=" flex flex-col gap-8 justify-around animate-giga2">
//           <h1 className=" lg:leading-15 text-[30px] lg:text-5xl mt-4 capitalize font-outfit text-slate-200">
//             crafting <span className=" font-myfont">immersive</span>
//             <br></br>
//             <span className=''>digitle worlds with</span>
//             <br />
//           <span className='text-cyan-300'>  pricision</span>,
//             <span className='text-cyan-300'>creativity </span>and,
//           <span className='text-cyan-300'>  code.</span>
//           </h1>
//           <p className=" text-justify  lg:text-[20px]  font-outfit text-slate-300">
//             Hi! I'm <span className='font-sekuya font-bold'>Aziz Bayani</span> ,<br />Front End Developer passionate about modern web
//             technologies.Crafting beautiful , respovsive , and high-performance
//             applications
//           </p>
//         </div>
//         <div className="  w-full lg:w-3/4 mt-4  h-20 gap-8  flex justify-center items-center">

//           <Button text="Hire Me"/>
//           <Button text="Download CV"  onClick={testing}/>
//         </div>

//       </div>
//           {[...Array(50)].map(() => (
//           <div
//             className="absolute w-4 h-4 rounded-full bg-gray-800  "
//             style={{
//             //   backgroundColor: "#20B2A6",
//               left: `${Math.random() * 100}%`,
//               top: `${Math.random() * 100}%`,
//               opacity: 0.3,
//               animation: `slow_moving ${15 + Math.random() * 20}s ease-in-out infinite`,
//             }}
//           >
//             {/* <img src={hero_bg} alt="" /> */}
//           </div>

//         ))}
//       {/*right colomn  */}
//       <motion.div
//       initial={{opacity:0,y:70,filter:"blur(8px)"}}
//       whileInView={{opacity:1,y:0,filter:"blur(0px)"}}
//       transition={{duration:3}}
//       viewport={{once:true}}
//       className=" relative lg:w-1/4  w-1/2 lg:h-1/2 h-1/3  mt-20 lg:mr-0  flex justify-center m-auto lg:mt-20   ">
//         <img
//           src={hero_bg}
//           alt="no"
//           className=" w-full  h-full lg:w-full lg:h-full shadow-[0_0_3px_#22d3ee] rounded-[14px] "
//         />
//         <div className="flex items-center justify-around text-center absolute -bottom-4 -right-5 w-32 h-7 bg-cyan-900 z-10 rounded-2xl animate_up_down">
//           <div className="w-3 h-3  bg-green-400 rounded-full animate-ping" />
//           <span className="text-[1rem] text-cyan-300 font-caveat ">available for work</span>
//         </div>
//         <div className="flex items-center justify-center absolute -top-4 -left-4 w-20 lg:w-20 lg:h-13 flex-col bg-cyan-950 z-10 rounded-2xl  ">
//           <span className="text-2xl  text-cyan-300 font-caveat">2+</span>
//           <span className="text[12px] font-caveat">years Exp</span>
//         </div>
//       </motion.div>

//     </div>
//   );
// }
// export default Hero;

import Button from "../components/common/Button";
import { motion } from "motion/react";

import hero_bg from "/images/image_b6f08c16-1.png";
import cv from "../../public/resume_final.png";

function Hero() {
  const downloadCV = () => {
    const link = document.createElement("a");

    link.href = cv;
    link.download = "Aziz-Bayani-CV.png";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="hero"
      className=" relative w-[90%] max-w-7xl min-h-[calc(100vh-80px)] mx-auto flex items-center overflow-hidden
      "
    >
      {/* Background particles */}
      <div className="absolute inset-1 overflow-hidden">
        {[...Array(35)].map((_, index) => (
          <div
            key={index}
            className="absolute w-1.5 h-1.5 rounded-full bg-cyan-400/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `slow_moving ${
                15 + Math.random() * 20
              }s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full flex flex-col lg:flex-row items-center gap-14 lg:gap-20 py-20">
        {/* Left Column */}
        <div className="w-full lg:w-[60%] flex flex-col items-center lg:items-start">
          {/* Badge */}
          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.7,
            }}
            className="
              w-fit
              max-w-full
              px-4
              py-2
              rounded-full
              flex
              items-center
              gap-3
              text-cyan-300
              bg-cyan-950/70
              border
              border-cyan-900
            "
          >
            <span className="w-3 h-3 shrink-0 bg-cyan-400 rounded-full animate-pulse" />

            <span className="text-xs sm:text-sm font-bungee">
              Software Engineer · Web Developer
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{
              opacity: 0,
              y: 40,
              filter: "blur(8px)",
            }}
            animate={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
            }}
            transition={{
              duration: 1,
              delay: 0.2,
            }}
            className="
              mt-8
              text-center
              lg:text-left
              text-3xl
              sm:text-4xl
              md:text-5xl
              lg:text-6xl
              leading-tight
              font-outfit
              text-slate-200 
              capitalize
            "
          >
            Crafting <span className="font-myfont text-white">immersive</span>
            <br />
            digital worlds with
            <br />
            <span className="text-cyan-300">precision</span>,{" "}
            <span className="text-cyan-300">creativity</span> and{" "}
            <span className="text-cyan-300">code.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.5,
            }}
            className="
              mt-7
              max-w-2xl
              text-center
              lg:text-left
              text-sm
              sm:text-base
              md:text-lg
              leading-7
              text-slate-400
              font-outfit
            "
          >
            Hi! I'm
            <span className="text-cyan-400 ml-2 mr-3 font-sekuya font-bold">
              Aziz Bayani
            </span>
            , a Front-End Developer passionate about modern web technologies. I
            craft beautiful, responsive, and high-performance applications.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.7,
            }}
            className="
              mt-8
              flex
              flex-wrap
              justify-center
              lg:justify-start
              gap-4
            "
          >
            <Button text="Hire Me" />

            <Button text="Download CV" onClick={downloadCV} />
          </motion.div>
        </div>

        {/* Right Column */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9,
            y: 50,
            filter: "blur(8px)",
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 1,
            delay: 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            relative
            w-[70%]
            sm:w-[55%]
            md:w-[45%]
            lg:w-[32%]
            max-w-md
            aspect-[4/5]
            flex
            justify-center
          "
        >
          {/* Image */}
          <img
            src={hero_bg}
            alt="Aziz Bayani"
            className="
              w-3/4
              h-3/4
              object-cover
              rounded-2xl
              shadow-[0_0_25px_rgba(34,211,238,0.15)]
              border
              border-cyan-500/20
            "
          />

          {/* Available badge */}
          <div
            className=" absolute -right-2 lg:bottom-25 md:bottom-17 bottom-20  px-4 py-2 flex items-center gap-2 bg-cyan-950 border border-cyan-800 rounded-full z-10 " >
            <span className="relative flex w-3 h-3">
              <span className="absolute inline-flex w-full h-full rounded-full bg-green-400 opacity-75 animate-ping" />
              <span className="relative inline-flex w-3 h-3 rounded-full bg-green-400" />
            </span>

            <span className="lg:text-2xl sm:text-sm text-cyan-300 font-caveat whitespace-nowrap">
              Available for work
            </span>
          </div>

          {/* Experience badge */}
          <div
            className=" absolute  -top-5 -left-5 px-4 py-2 min-w-20 bg-cyan-950 border border-cyan-800 rounded-2xl flex flex-col items-center justify-center z-10 " >
            <span className="lg:text-3xl text-cyan-300 font-caveat">2+</span>

            <span className="lg:text-2xl text-cyan-300 font-caveat">
              years Exp
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
