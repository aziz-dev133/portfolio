
// import { motion } from "motion/react";

// const my_projects = [
//   {
//     title: "first",
//     describtion:
//       "A real estate platform for browsing and exploring houses available for rent, sale, or mortgage. Users can view property details and choose the option that best fits their needs",
//     img: "../../public/images/Screenshot 2026-08-12 211915.png",
//     tags: ["react", "tailwind", "node.js"],
//     link: "#",
//     github: "#",
//   },
//   {
//     title: "second",
//     describtion:
//       "A sports facility website for futsal and volleyball, allowing users to view available time slots, book a court, and manage their reservations easily.",
//     img: "../../public/images/Screenshot 2026-08-12 213642.png",
//     tags: ["react", "tailwind", "php"],
//     link: "#",
//     github: "#",
//   },

//   {
//     title: "third",
//     describtion:
//       "A modern dental clinic website that provides information about dental services, doctors, appointments, and clinic facilities, making it easier for patients to find and book the right service",
//     img: "../../public/images/Screenshot_20250823_212358.jpg",
//     tags: ["react", "tailwind", "larawell"],
//     link: "#",
//     github: "#",
//   },
//   {
//     title: "fourth",
//     describtion:
//       "A property listing website that allows users to discover houses for rent, sale, or mortgage and view important information about each property",
//     img: "../../public/images/Screenshot 2026-08-12 215852.png",
//     tags: ["react", "tailwind"],
//     link: "#",
//     github: "#",
//   },
// ];

// function Projects() {
//   return (
//     <section
//       className=" w-full flex  flex-col items-center justify-center mt-12  "
//       id="project"
//     >
//       {/* ....... */}
//       <section className="w-[90%]  h-80   flex items-center justify-center flex-col gap-8">
//         <h2 className="text-2xl text-cyan-300 font-caveat">featured works</h2>
//         <h1 className="text-3xl text-cyan-50">
//           <span className="text-cyan-300 font-outfit ">
//             Projects that made an impact
//           </span>
//         </h1>
//         {/* <p className="text-center text-cyan-50">Lorem ipsum dolor sit amet consectetur adptatem! t amet consectetur adptatem! t amet consectetur adptatem!</p> */}
//       </section>
//       {/* .......projects */}
//       <div className=" w-[80%] lg:w-full    flex flex-col   lg:flex-row lg:flex lg:flex-wrap lg:gap-12  gap-12 lg:justify-center  ">
//         {my_projects.map((projec, idx) => (
//           <div
//             key={idx}
//             className="  lg:h-110  items-center justify-center w-full lg:w-[40%]  flex flex-col "
//           >
//             <motion.div
//               initial={{ opacity: 0, x: -200, filter: "blur(8px)" }}
//               whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
//               transition={{ duration: 1.3, delay: idx * 0.15, ease: "linear" }}
//               viewport={{ once: true, amount: 0.4 }}
//               className="w-full lg:h-250 h-[90%] flex flex-col items-center    rounded-2xl overflow-hidden"
//             >
//               <motion.img
//                 src={projec.img}
//                 className=" w-full  lg:h-[60%] h-40 opacity-50 hover:opacity-100"
//                 whileHover={{ scale: 1.08 }}
//                 transition={{ duration: 0.5, ease: "easeout" }}
//               />
//               <div className="   h-[40%] flex flex-col items-center justify-around p-3   bg-slate-900">
//                 <h1 className="lg:text-2xl capitalize font-bold text-white">
//                   {projec.title}
//                 </h1>
//                 <h2 className="text-slate-300 lg:text-[15px] text-[15px] font-outfit ">
//                   {projec.describtion}
//                 </h2>
//                 <div className="flex justify-around  gap-2.5 w-full items-center flex-wrap ">
//                   {projec.tags.map((tag, size) => (
//                     <div
//                       key={size}
//                       className="bg-slate-800 text-white lg:w-20 h-8 capitalize font-caveat  lg:text-[20px]  rounded-2xl p-2 flex items-center justify-center hover:cursor-pointer"
//                     >
//                       <h1 className="">{tag}</h1>
//                     </div>
//                   ))}
//                   <div className="bg-slate-800 lg:p-1  rounded-[4px] w-30 lg:w-30 lg:h-10 flex items-center justify-center ">
//                     <a href="" className="   rounded-2xl">
//                       click for github
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }
// export default Projects;



import { motion } from "motion/react";

const my_projects = [
  {
    title: "Real Estate Platform",
    description:
      "A real estate platform for browsing and exploring houses available for rent, sale, or mortgage. Users can view property details and choose the option that best fits their needs.",
    img: "/images/Screenshot 2026-08-12 211915.png",
    tags: ["React", "Tailwind", "Node.js"],
    link: "#",
    github: "#",
  },
  {
    title: "Sports Facility",
    description:
      "A sports facility website for futsal and volleyball, allowing users to view available time slots, book a court, and manage their reservations easily.",
    img: "/images/Screenshot 2026-08-12 213642.png",
    tags: ["React", "Tailwind", "PHP"],
    link: "#",
    github: "#",
  },
  {
    title: "Dental Clinic",
    description:
      "A modern dental clinic website that provides information about dental services, doctors, appointments, and clinic facilities, making it easier for patients to find and book the right service.",
    img: "/images/Screenshot_20250823_212358.jpg",
    tags: ["React", "Tailwind", "Laravel"],
    link: "#",
    github: "#",
  },
  {
    title: "Property Listing",
    description:
      "A property listing website that allows users to discover houses for rent, sale, or mortgage and view important information about each property.",
    img: "/images/Screenshot 2026-08-12 215852.png",
    tags: ["React", "Tailwind"],
    link: "#",
    github: "#",
  },
];

function Projects() {
  return (
    <section
      id="project"
      className="w-full flex flex-col items-center mt-20 md:mt-28 pb-20"
    >
      {/* Header */}
      <div className="w-[90%] max-w-3xl min-h-[260px] flex flex-col items-center justify-center gap-5 text-center">
        <h2 className="text-2xl md:text-3xl text-cyan-300 font-caveat">
          Featured Works
        </h2>

        <h1 className="text-2xl sm:text-3xl md:text-4xl text-cyan-50 font-outfit">
          Projects that made an impact
        </h1>

        <div className="w-16 h-1 bg-cyan-400 rounded-full" />
      </div>

      {/* Projects */}
      <div className="w-[90%] max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
        {my_projects.map((project, idx) => (
          <motion.article
            key={idx}
            initial={{
              opacity: 0,
              x: -80,
              filter: "blur(8px)",
            }}
            whileInView={{
              opacity: 1,
              x: 0,
              filter: "blur(0px)",
            }}
            transition={{
              duration: 0.8,
              delay: idx * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            className="group w-full overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 hover:-translate-y-2"
          >
            {/* Image */}
            <div className="relative w-full h-52 sm:h-60 md:h-64 overflow-hidden">
              <motion.img
                src={project.img}
                alt={project.title}
                className="w-full h-full object-cover opacity-70 group-hover:opacity-100"
                whileHover={{ scale: 1.06 }}
                transition={{
                  duration: 0.5,
                  ease: "easeOut",
                }}
              />

              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent pointer-events-none" />
            </div>

            {/* Content */}
            <div className="p-5 md:p-6 flex flex-col gap-4">
              {/* Title */}
              <h2 className="text-xl md:text-2xl font-bold capitalize text-white">
                {project.title}
              </h2>

              {/* Description */}
              <p className="text-sm md:text-[15px] leading-7 text-slate-400">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-7 items-center justify-around">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-sm text-slate-300 capitalize transition-colors duration-300 hover:border-cyan-500/50 hover:text-cyan-300 lg:h-10 lg:text-center"
                  >
                    {tag}
                  </span>
                ))}
              <div className="flex flex-wrap gap-3 ">
                {/* <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 font-medium text-sm hover:bg-cyan-400 transition-colors duration-300"
                >
                  Live Demo
                </a> */}

                <a
                  href={project.github}
                  target="_blank"
                  title="my github"
                  className="px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white font-medium text-sm hover:border-cyan-500/50 hover:text-cyan-300 transition-all duration-300"
                >
                  GitHub
                </a>
              </div>
              </div>

              {/* Buttons */}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
