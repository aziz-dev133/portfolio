


import Button from "../components/common/Button";
import { motion } from "motion/react";

import hero_bg from "/images/image_13b3c39.png";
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
              bg-cyan-950/5
              border
              border-cyan-900
              relative
            "
          >
            <span className="w-3 h-3 absolute  opacity-75 bg-green-400 rounded-full animate-ping" />
            <span className="w-3 h-3  relative  bg-green-400 rounded-full inline-flex " />

            <span className="text-xs sm:text-sm font-outfit">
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
            className=" absolute -right-2 lg:bottom-25 md:bottom-17 bottom-15  px-4 py-2 flex items-center gap-2 bg-cyan-950/20 border border-cyan-800 rounded-full z-10 " >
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
            className=" absolute  -top-5 left-5 px-4 py-2 min-w-20 bg-cyan-950/20 border border-cyan-800 rounded-2xl flex flex-col items-center justify-center z-10 " >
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
