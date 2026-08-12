// import link_img from '../src/assets/img_projects/telegram (2).png';
// import lili from '../assets/img_projects/telegram (2).png';
import { motion } from "motion/react";

const my_projects = [
  {
    title: "first",
    describtion:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum aliquid eligendi fuga mini",
    img: "../src/assets/images/Screenshot_20250823_212358.jpg",

    tags: ["php", "python"],
    link: "#",
    github: "#",
  },
  {
    title: "second",
    describtion:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum aliquid eligendi fuga mini",
    img: "../src/assets/images/original-2ecd4d83189d8c3ac7c8a481cb15c8b9.jpg",
    tags: ["react", "node.js", "python"],
    link: "#",
    github: "#",
  },
  {
    title: "third",
    describtion:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum aliquid eligendi fuga mini",
    img: "../src/assets/images/marketing-strategy-women.jpg",
    tags: ["react", "node.js", "php", "python"],
    link: "#",
    github: "#",
  },
  {
    title: "first",
    describtion:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum aliquid eligendi fuga mini",
    img: "../src/assets/images/IMG_20260620_230339.jpg",
    tags: ["react", "node.js", "php", "python"],
    link: "#",
    github: "#",
  },
];

function Projects() {
  return (
    <section
      className=" w-full flex  flex-col items-center justify-center mt-12  "
      id="project"
    >
      {/* ....... */}
      <section className="w-[90%]  h-80   flex items-center justify-center flex-col gap-8">
        <h2 className="text-2xl text-cyan-300 font-caveat">featured works</h2>
        <h1 className="text-3xl text-cyan-50">
          <span className="text-cyan-300 font-outfit ">
            Projects that made an impact
          </span>
        </h1>
        {/* <p className="text-center text-cyan-50">Lorem ipsum dolor sit amet consectetur adptatem! t amet consectetur adptatem! t amet consectetur adptatem!</p> */}
      </section>
      {/* .......projects */}
      <div className=" w-[80%] lg:w-full    flex flex-col   lg:flex-row lg:flex lg:flex-wrap lg:gap-12  gap-12 lg:justify-center  ">
        {my_projects.map((projec, idx) => (
          <div
            key={idx}
            className="  lg:h-90  items-center justify-center w-full lg:w-[40%]  flex flex-col "
          >
            <motion.div 
            initial={{ opacity: 0, x: -200, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.3 ,delay:idx*0.15,ease:"linear"}}
              viewport={{ once: true , amount:0.4}}
            className="w-full lg:h-250 h-[90%] flex flex-col items-center   border border-cyan-500 rounded-2xl overflow-hidden">
              <motion.img
                src={projec.img}
                className=" w-full  lg:h-[60%] h-40  "
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.5, ease: "easeout" }}
              />

              <div className="  rounded-2xl h-[40%] flex flex-col items-center justify-around p-3   bg-gray-900">
                <h1 className="lg:text-2xl capitalize font-bold text-cyan-300">
                  {projec.title}
                </h1>
                <h2 className="text-white ">{projec.describtion}</h2>
                <div className="flex justify-around">
                  {projec.tags.map((tag, size) => (
                    <div
                      key={size}
                      className="bg-gray-800 text-white font-bungee w-20 capitalize font-thin text-[14px]  rounded-2xl p-2 text-center hover:cursor-pointer"
                    >
                      <h1>{tag}</h1>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Projects;
