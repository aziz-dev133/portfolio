import Button from '../components/common/Button';
import { motion } from 'motion/react';
// import hero_bg from '../assets/images/IMG_20251029_144155.jpg';
import cv from '../../public/file_00000000a4e4720ab16d5865e0b48dac.png';
import hero_bg from '../assets/images/IMG_20251029_144155.jpg';
function Hero() {
    const testing=()=>{
        const link=document.createElement("a");
        link.href=cv;
        link.download="cv.jpg";
        link.click();
    };
  return (
    <div className=" w-3/4 h-full mt-2 m-auto lg:flex " id="hero">
      {/* left colomn */}
      <div className=" w-full lg:w-1/2 h-5/6 mt-20  animate-right_colomn_of_hero_animition   ">
        <div className=" w-85  h-7 rounded-3xl  flex items-center justify-around text-cyan-300 bg-cyan-950 animate-giga ">
          {/* <Call/> */}
          <div className="w-5 h-5 animate-pulse bg-cyan-400 rounded-full "></div>
         <span className='font-bungee text-[15px]'> software Engineer . web developer</span>
        </div>

        <div className=" flex flex-col gap-8 justify-around animate-giga2">
          <h1 className=" lg:leading-15 text-[30px] lg:text-5xl mt-4 capitalize font-outfit text-slate-200">
            crafting <span className=" font-myfont">immersive</span>
            <br></br>
            <span className=''>digitle worlds with</span>
            <br />
          <span className='text-cyan-300'>  pricision</span>,
            <span className='text-cyan-300'>creativity </span>and,
          <span className='text-cyan-300'>  code.</span>
          </h1>
          <p className=" text-justify  lg:text-[20px]  font-outfit text-slate-300">
            Hi! I'm <span className='font-sekuya font-bold'>Aziz Bayani</span> ,<br />Front End Developer passionate about modern web
            technologies.Crafting beautiful , respovsive , and high-performance
            applications
          </p>
        </div>
        <div className="  w-full lg:w-3/4 mt-4  h-20 gap-8  flex justify-center items-center">
          
          <Button text="Hire Me"/>
          <Button text="Download CV"  onClick={testing}/>
        </div>
      
      </div>
          {[...Array(50)].map(() => (
          <div
            className="absolute w-4 h-4 rounded-full bg-gray-800  "
            style={{
            //   backgroundColor: "#20B2A6",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.3,
              animation: `slow_moving ${15 + Math.random() * 20}s ease-in-out infinite`,
            }}
          >
            {/* <img src={hero_bg} alt="" /> */}
          </div>
         
        ))}
      {/*right colomn  */}
      <motion.div 
      initial={{opacity:0,y:70,filter:"blur(8px)"}}
      whileInView={{opacity:1,y:0,filter:"blur(0px)"}}
      transition={{duration:3}}
      viewport={{once:true}}
      className=" relative lg:w-1/4  w-1/2 lg:h-1/2 h-1/3  mt-20 lg:mr-0  flex justify-center m-auto lg:mt-20   ">
        <img
          src={hero_bg}
          alt="no"
          className=" w-full  h-full lg:w-full lg:h-full shadow-[0_0_3px_#22d3ee] rounded-[14px] "
        />
        <div className="flex items-center justify-around text-center absolute -bottom-4 -right-5 w-32 h-7 bg-cyan-900 z-10 rounded-2xl animate_up_down">
          <div className="w-3 h-3  bg-green-400 rounded-full animate-ping" />
          <span className="text-[1rem] text-cyan-300 font-caveat ">available for work</span>
        </div>
        <div className="flex items-center justify-center absolute -top-4 -left-4 w-20 lg:w-20 lg:h-13 flex-col bg-cyan-950 z-10 rounded-2xl  ">
          <span className="text-2xl  text-cyan-300 font-caveat">2+</span>
          <span className="text[12px] font-caveat">years Exp</span>
        </div>
      </motion.div>
      
    </div>
  );
}
export default Hero;
