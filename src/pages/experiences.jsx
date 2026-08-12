import { motion } from "motion/react";
const periods = [
  {
    time: "2020-2021",
    role: "UI/UX Designer",
    description:
      "focused on creating intuitive and visually engaging user interface,developing design concepts,wireframes and user centered experience,",
    technologies: ["adobe photoshop", "figma", "others"],
    current: true,
  },
  {
    time: "2021-2023",
    role: "Front-end developer ",
    description:
      "developed responsive & interactive websites using front technologies,focusing on clean codes,performance,and modern web standards.",
    technologies: ["HTML", "CSS", "JavaScript"],
    current: true,
  },
  {
    time: "2023-2025",
    role: "web developer",
    description:
      "Expanded into professional web development by building complete websites and working with modern technologies to create scalable digital experiences.",
    technologies: [
      "PHP",
      "C#",
      "Python",
      "Django",
      "Larawell",
      "Node.js",
      "Asp.net",
    ],
    current: true,
  },
  {
    time: "2025-present",
    role: "Full stack developer & freelancer ",
    description:
      "Delivering end-to-end web solutions as a freelancer,combining frontend expertise with backend development to build complete and reliable applications.",
    technologies: ["python", "AI", "Freelancing"],
    current: true,
  },
];

function Exp() {
  return (
    <div className=" relative w-[90%] flex flex-col items-center justify-center  gap-8 m-auto mt-64">
      <div className="w-3/4 flex items-center flex-col gap-7">
        <h1 className="text-2xl text-cyan-300 font-caveat capitalize">
          my experience
        </h1>
      </div>
      <div className="w-full flex gap-2.5 justify-center">
        {/* timeline */}
        <div className="relative flex items-center justify-center ">
          <div className="absolute left-8 lg:left-1/2 top-14 bottom-0 w-0.5 bg-cyan-600"></div>

          {/* .......... */}
          <div className="w-[90%] lg:w-full   flex flex-col lg:flex-row lg:flex-wrap lg:justify-between gap-5 lg:grid lg:grid-cols-2 p-9 ">
            {/* cardes */}
            {periods.map((item, indx) => (
              <motion.div
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.3 ,ease:"linear"}}
              viewport={{ once: true }}
                key={indx}
                className={` relative flex flex-col w-[90%] lg:w-100  p-5 bg-cyan-950 rounded-2xl  ${indx % 2 == 0 ? "lg:h-55" : "lg:mt-55 lg:m-6"}`}
              >
                <div
                  className={`absolute -left-8 top-1 bottom-0 ${indx % 2 != 0 ? "lg:-translate-x-2" : "  lg:translate-x-120 lg:bottom-0"} ${indx == 0 ? "animate-bounce" : ""} w-4 h-4 bg-cyan-600 rounded-full ring-4  ring-background`}
                />
                <motion.div
               
                >
                {/* timeline_dot */}
                <h1 className="text-cyan-500">{item.time}</h1>
                <h2 className="text-2xl">{item.role}</h2>
                <h1 className="text-[15px] text-gray-400">
                  {item.description}
                </h1>
                <div className="flex justify-around w-[90%] flex-wrap gap-3 ">
                  {item.technologies.map((cell, index) => (
                    <div key={index}>
                      <h2 className=" ">{cell}</h2>
                    </div>
                  ))}
                </div>
                <h1>{item.current}</h1>
                  </motion.div>
              </motion.div>
            ))}
          </div>
          {/* ........................... */}
        </div>
      </div>
    </div>
  );
}
export default Exp;
