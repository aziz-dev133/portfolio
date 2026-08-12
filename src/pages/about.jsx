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
      className="  w-[90%] flex flex-col items-center justify-center  gap-8 m-auto mt-12  "
      id="about"
    >
      <div className=" mt-20  ">
        <h1 className="text-cyan-400 mr-16  text-2xl w-40 text-center   font-caveat ">
          About Me
        </h1>
      </div>

      {/* // ..right column */}
      <section className=" w-full flex flex-col  gap-8  mt-12  ">
        <div className="lg:w-full flex lg:flex-row flex-col items-center  border border-cyan-400 p-3 rounded-2xl ">
          <div className="relative  w-[80%]  lg:w-[30%] flex flex-col lg:flex-row gap-8  justify-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 70, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 2 }}
              viewport={{ once: true }}
              className="lg:w-full   rounded-2xl flex flex-col items-center justify-center "
            >
              <div>
                <h1 className="text-cyan-400 font-caveat text-2xl capitalize">
                  {" "}
                  web developer & designer
                </h1>
              </div>
              <div className="w-full  ">
                <p className="my-4 text-gray-400 text-justify font-outfit ">
                  I am a web developer and web designer passionate about
                  creating modern,user friendly,and impactfull digital
                  experiences. I specialize in combining creating design with
                  clean,efficient development to build responsive,high
                  performance websites that deliver both visual appeal and
                  functionality.from crafting intuitive user interface to
                  developing seamless front-end experiences,I focus on
                  transfering ideas into engaging degital produts.with a strong
                  attention to detail and a commitment to continuos learning,I
                  strive to create websites that not only look great but also
                  provide real value to buissinesses and their users.
                </p>
              </div>
            </motion.div>
            {/* <div className="absolute left-8 lg:left-[100%] lg:h-120    lg:-top-20 w-0.5 bg-cyan-600"></div> */}
          </div>
          <div
            //       initial={{opacity:0,y:70,filter:"blur(8px)"}}
            // whileInView={{opacity:1,y:0,filter:"blur(0px)"}}
            // transition={{duration:3}}
            // viewport={{once:true}}
            className="lg:w-[70%]  w-full flex lg:flex-row flex-wrap  gap-8 justify-center  "
          >
            <Card
              source={img1}
              titl="code & architecture"
              text=" Building clean,maintainable,and scalable web solutions.I focus on writing clean and structured code that is easy to maintain, improve, and scale. "
            />
            <Card
              source={img2}
              titl="interface & experience"
              text=" creating interface that looks beautiful and natural.I design intuitive and modern interfaces that make digital products simple and enjoyable to use."
            />
            <Card
              source={img3}
              titl="responsive development"
              text="ensuring seamless experience across every devices.I build responsive websites that adapt perfectly to desktops, tablets, and mobile devices."
            />
            <Card
              source={img4}
              titl="innovation and growth"
              text="turning ideas into digital products that make an impact.I transform ideas into practical digital experiences by combining creativity, technology, and problem-solving."
            />
          </div>
        </div>
        <div className="lg:w-160 w-50   m-auto  p-3 rounded-2xl  overflow-hidden border border-cyan-9 00 flex items-center justify-center ">
          <div className=" lg:h-20 h-5 lg:w-full">
            <Skills />
          </div>
          <div></div>
        </div>
      </section>
    </section>
  );
}
export default Aboutme;
