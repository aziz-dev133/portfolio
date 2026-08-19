// import Skills from "../components/layout/Skills";
// import Card from "../components/common/cards";
// import img1 from "../assets/icons/home_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg";
// import img2 from "../assets/icons/database_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg";
// import img3 from "../assets/icons/code_xml_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg";
// import img4 from "../assets/icons/api_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg";
// import { motion } from "motion/react";
// function Aboutme() {
//   return (
//     <section
//       className="  w-[90%] flex flex-col items-center justify-center  gap-8 m-auto mt-12  "
//       id="about"
//     >
//       <div className=" mt-20  ">
//         <h1 className="text-cyan-400 mr-16  text-2xl w-40 text-center   font-caveat ">
//           About Me
//         </h1>
//       </div>

//       {/* // ..right column */}
//       <section className=" w-full flex flex-col  gap-8  mt-12  ">
//         <div className="lg:w-full flex lg:flex-row flex-col items-center   p-3 rounded-2xl ">
//           <div className="relative  w-[80%]  lg:w-[30%] flex flex-col lg:flex-row gap-8  justify-center mb-20">
//             <motion.div
//               initial={{ opacity: 0, y: 70, filter: "blur(8px)" }}
//               whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
//               transition={{ duration: 2 }}
//               viewport={{ once: true }}
//               className="lg:w-full   rounded-2xl flex flex-col items-center justify-center gap-0.5 "
//             >
//               <div className="w-full rounded-2xl ">
//                 <h1 className="text-white w-full rounded-2xl text-center h-20  bg-slate-900 font-caveat text-2xl capitalize flex items-center justify-center">
//                   web developer & designer
//                 </h1>
//               </div>
//               <div className="w-full  ">
//                 <p className=" text-slate-300 text-justify font-outfit bg-slate-900  p-8 rounded-2xl  ">
//                   I am a web developer and web designer passionate about
//                   creating modern,user friendly,and impactfull digital
//                   experiences. I specialize in combining creating design with
//                   clean,efficient development to build responsive,high
//                   performance websites that deliver both visual appeal and
//                   functionality.I focus on
//                   transfering ideas into engaging degital produts.with a strong
//                   attention to detail and a commitment to continuos learning,I
//                   strive to create websites that not only look great but also
//                   provide real value to buissinesses and their users.
//                 </p>
//               </div>
//             </motion.div>
//             {/* <div className="absolute left-8 lg:left-[100%] lg:h-120    lg:-top-20 w-0.5 bg-cyan-600"></div> */}
//           </div>
//           <div className="lg:w-[70%]  w-full flex lg:flex-row flex-wrap  gap-9 justify-center  ">
//             <Card
//               source={img1}
//               titl="code & architecture"
//               text=" Building clean,maintainable,and scalable web solutions.I focus on writing clean and structured code that is easy to maintain, improve, and scale. "
//             />
//             <Card
//               source={img2}
//               titl="interface & experience"
//               text=" creating interface that looks beautiful and natural.I design intuitive and modern interfaces that make digital products simple and enjoyable to use."
//             />
//             <Card
//               source={img3}
//               titl="responsive development"
//               text="ensuring seamless experience across every devices.I build responsive websites that adapt perfectly to desktops, tablets, and mobile devices."
//             />
//             <Card
//               source={img4}
//               titl="innovation and growth"
//               text="turning ideas into digital products that make an impact.I transform ideas into practical digital experiences by combining creativity, technology, and problem-solving."
//             />
//           </div>
//         </div>
//         <div className="lg:w-160 w-50   m-auto  p-3 rounded-2xl  overflow-hidden  flex items-center justify-center ">
//           <div className=" lg:h-20 h-5 lg:w-full">
//             <Skills />
//           </div>
//           <div></div>
//         </div>
//       </section>
//     </section>
//   );
// }
// export default Aboutme;



import Skills from "../components/layout/Skills";
import Card from "../components/common/cards";

import img1 from "../assets/icons/home_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg";
import img2 from "../assets/icons/database_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg";
import img3 from "../assets/icons/code_xml_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg";
import img4 from "../assets/icons/api_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg";

import { motion } from "motion/react";

function Aboutme() {
  return (
    <section
      id="about"
      className="w-[90%] max-w-7xl mx-auto mt-24 md:mt-36 flex flex-col items-center"
    >
      {/* Section Title */}
      <div className="flex flex-col items-center gap-3 mb-14">
        <h1 className="text-3xl md:text-4xl text-cyan-400 font-caveat">
          About Me
        </h1>

        <div className="w-14 h-1 rounded-full bg-cyan-400" />
      </div>

      {/* Main Content */}
      <div className="w-full flex flex-col lg:flex-row gap-10">
        {/* About Text */}
        <motion.div
          initial={{
            opacity: 0,
            y: 60,
            filter: "blur(8px)",
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          className="w-full lg:w-[32%] flex flex-col gap-3"
        >
          {/* Heading */}
          <div className="w-full min-h-20 rounded-2xl bg-slate-900 flex items-center justify-center px-5">
            <h2 className="text-xl md:text-2xl text-white font-caveat capitalize text-center">
              Web Developer & Designer
            </h2>
          </div>

          {/* Description */}
          <div className="w-full rounded-2xl bg-slate-900 p-6 md:p-8">
            <p className="text-sm md:text-[15px] leading-7 text-slate-300 text-justify font-outfit">
              I am a web developer and web designer passionate about creating
              modern, user-friendly, and impactful digital experiences. I
              specialize in combining creative design with clean and efficient
              development to build responsive, high-performance websites that
              deliver both visual appeal and functionality.
              <br />
              <br />
              I focus on transforming ideas into engaging digital products.
              With strong attention to detail and a commitment to continuous
              learning, I strive to create websites that not only look great
              but also provide real value to businesses and their users.
            </p>
          </div>
        </motion.div>

        {/* Cards */}
        <div className="w-full lg:w-[68%] grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-7">
          <Card
            source={img1}
            titl="Code & Architecture"
            text="Building clean, maintainable, and scalable web solutions. I focus on writing structured code that is easy to maintain, improve, and scale."
          />

          <Card
            source={img2}
            titl="Interface & Experience"
            text="Creating interfaces that look beautiful and feel natural. I design intuitive and modern interfaces that make digital products simple and enjoyable to use."
          />

          <Card
            source={img3}
            titl="Responsive Development"
            text="Ensuring a seamless experience across every device. I build responsive websites that adapt perfectly to desktops, tablets, and mobile devices."
          />

          <Card
            source={img4}
            titl="Innovation & Growth"
            text="Turning ideas into digital products that make an impact. I transform ideas into practical digital experiences by combining creativity, technology, and problem-solving."
          />
        </div>
      </div>

      {/* Skills */}
      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.8,
        }}
        viewport={{
          once: true,
          amount: 0.2,
        }}
        className="w-full max-w-3xl mt-16 overflow-hidden rounded-2xl"
      >
        <Skills />
      </motion.div>
    </section>
  );
}

export default Aboutme;