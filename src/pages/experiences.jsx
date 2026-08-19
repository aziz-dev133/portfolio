// import { motion } from "motion/react";
// const periods = [
//   {
//     time: "2020-2021",
//     role: "UI/UX Designer",
//     description:
//       "focused on creating intuitive and visually engaging user interface,developing design concepts,wireframes and user centered experience,",
//     technologies: ["adobe photoshop", "figma", "others"],
//     current: true,
//   },
//   {
//     time: "2021-2023",
//     role: "Front-end developer ",
//     description:
//       "developed responsive & interactive websites using front technologies,focusing on clean codes,performance,and modern web standards.",
//     technologies: ["HTML", "CSS", "JavaScript"],
//     current: true,
//   },
//   {
//     time: "2023-2025",
//     role: "web developer",
//     description:
//       "Expanded into professional web development by building complete websites and working with modern technologies to create scalable digital experiences.",
//     technologies: [
//       "PHP",
//       "C#",
//       "Python",
//       "Django",
//       "Larawell",
//       "Node.js",
//       "Asp.net",
//     ],
//     current: true,
//   },
//   {
//     time: "2025-present",
//     role: "Full stack developer & freelancer ",
//     description:
//       "Delivering end-to-end web solutions as a freelancer,combining frontend expertise with backend development to build complete and reliable applications.",
//     technologies: ["python", "AI", "Freelancing"],
//     current: true,
//   },
// ];

// function Exp() {
//   return (
//     <div className=" relative w-[90%] flex flex-col items-center justify-center  gap-8 m-auto mt-64">
//       <div className="w-3/4 flex items-center flex-col gap-7">
//         <h1 className="text-2xl text-cyan-300 font-caveat capitalize">
//           my experience
//         </h1>
//       </div>
//       <div className="w-full flex gap-2.5 justify-center">
//         {/* timeline */}
//         <div className="relative flex items-center justify-center ">
//           <div className="absolute left-8 lg:left-1/2 top-14 bottom-0 w-0.5 bg-slate-900"></div>

//           {/* .......... */}
//           <div className="w-[90%] lg:w-full   flex flex-col lg:flex-row lg:flex-wrap lg:justify-between gap-5 lg:grid lg:grid-cols-2 p-9 ">
//             {/* cardes */}
//             {periods.map((item, indx) => (
//               <motion.div
//                 initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
//               whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
//               transition={{ duration: 1.3 ,ease:"linear"}}
//               viewport={{ once: true }}
//                 key={indx}
//                 className={` relative flex flex-col w-[90%] lg:w-100   p-5 bg-slate-900  rounded-2xl  ${indx % 2 == 0 ? "lg:h-55 " : "lg:mt-55 lg:m-6"} `}
//               >
//                 <div
//                   className={`absolute -left-8 top-1 bottom-0 ${indx % 2 != 0 ? "lg:-translate-x-2" : "  lg:translate-x-120 lg:bottom-0"} ${indx == 0 ? "animate-bounce" : ""} w-4 h-4 bg-slate-900 rounded-full `}
//                 />
//                 <motion.div
               
//                 >
//                 {/* timeline_dot */}
//                 <h1 className="text-cyan-500">{item.time}</h1>
//                 <h2 className="text-2xl text-white">{item.role}</h2>
//                 <h1 className="text-[15px] text-slate-300">
//                   {item.description}
//                 </h1>
//                 <div className="flex justify-around w-[90%] flex-wrap gap-3 ">
//                   {item.technologies.map((cell, index) => (
//                     <div key={index}>
//                       <h2 className=" text-slate-500">{cell}</h2>
//                     </div>
//                   ))}
//                 </div>
//                 {/* <h1>{item.current}</h1> */}
//                   </motion.div>
//               </motion.div>
//             ))}
//           </div>
//           {/* ........................... */}
//         </div>
//       </div>
//     </div>
//   );
// }
// export default Exp;


import { motion } from "motion/react";

const periods = [
  {
    time: "2020–2021",
    role: "UI/UX Designer",
    description:
      "Focused on creating intuitive and visually engaging user interfaces, developing design concepts, wireframes, and user-centered experiences.",
    technologies: ["Adobe Photoshop", "Figma", "Others"],
  },
  {
    time: "2021–2023",
    role: "Front-end Developer",
    description:
      "Developed responsive and interactive websites using front-end technologies, focusing on clean code, performance, and modern web standards.",
    technologies: ["HTML", "CSS", "JavaScript"],
  },
  {
    time: "2023–2025",
    role: "Web Developer",
    description:
      "Expanded into professional web development by building complete websites and working with modern technologies to create scalable digital experiences.",
    technologies: [
      "PHP",
      "C#",
      "Python",
      "Django",
      "Laravel",
      "Node.js",
      "ASP.NET",
    ],
  },
  {
    time: "2025–Present",
    role: "Full Stack Developer & Freelancer",
    description:
      "Delivering end-to-end web solutions as a freelancer, combining frontend expertise with backend development to build complete and reliable applications.",
    technologies: ["Python", "AI", "Freelancing"],
  },
];

function Exp() {
  return (
    <section className="relative w-[90%] max-w-6xl mx-auto mt-40 md:mt-56 pb-20 " id="exp">
      
      {/* Title */}
      <div className="flex flex-col items-center gap-3 mb-16">
        <h1 className="text-3xl md:text-4xl text-cyan-300 font-caveat capitalize">
          My Experience
        </h1>

        <div className="w-16 h-1 rounded-full bg-cyan-400" />
      </div>

      {/* Timeline */}
      <div className="relative">

        {/* Timeline line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-slate-700 md:-translate-x-1/2" />

        <div className="flex flex-col gap-12 md:gap-20">

          {periods.map((item, index) => {
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 50,
                  filter: "blur(8px)",
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                }}
                transition={{
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                className={`relative flex w-full ${
                  isLeft
                    ? "md:justify-start"
                    : "md:justify-end"
                }`}
              >

                {/* Timeline Dot */}
                <div
                  className={`
                    absolute
                    left-4
                    top-7
                    w-4
                    h-4
                    -translate-x-1/2
                    rounded-full
                    bg-cyan-400
                    border-4
                    border-slate-950
                    z-10
                    ${index === periods.length - 1 ? "animate-pulse" : ""}
                    md:left-1/2
                  `}
                />

                {/* Card */}
                <div
                  className={`
                    ml-10
                    w-[calc(100%-2.5rem)]
                    md:ml-0
                    md:w-[45%]
                    ${
                      isLeft
                        ? "md:mr-auto md:pr-4"
                        : "md:ml-auto md:pl-4"
                    }
                  `}
                >
                  <div className="group relative p-5 md:p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-1">

                    {/* Glow */}
                    <div className="absolute inset-0 rounded-2xl bg-cyan-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                    <div className="relative">

                      {/* Date */}
                      <span className="text-sm md:text-base text-cyan-400 font-medium">
                        {item.time}
                      </span>

                      {/* Role */}
                      <h2 className="mt-2 text-xl md:text-2xl font-semibold text-white">
                        {item.role}
                      </h2>

                      {/* Description */}
                      <p className="mt-3 text-sm md:text-[15px] leading-7 text-slate-400">
                        {item.description}
                      </p>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2 mt-5">
                        {item.technologies.map((technology, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 text-xs md:text-sm rounded-full bg-slate-800 text-slate-300 border border-slate-700"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default Exp;