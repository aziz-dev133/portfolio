// import { div } from "motion/react-client";

// function Myinfo() {
//   return (
//     <div>
//       <div className="lg:w-[90%] m-auto  lg:h-100 mt-10 flex items-center justify-around">
//         <div className="w-[40%] rounded-2xl h-3/4  flex flex-col items-center justify-center gap-1 ">
//           <div className="w-full  h-[30%] flex items-center pl-3 bg-slate-900 rounded-2xl text-white">
//             <h1 className="text-4xl font-outfit">Information</h1>
//           </div>
//           <div className="w-full h-[70%] flex justify-center items-center gap-2 bg-slate-900 rounded-2xl text-white ">
//             <ul className="h-full w-[30%] flex flex-col items-center justify-center ">
//               <li className="text-[20px] font-pytone text-white capitalize bg-slate-900 h-[20%] w-full ml-4 pl-4 ">name</li>
//               <li className="text-[20px] font-pytone text-white capitalize bg-slate-900 h-[20%] w-full ml-4 pl-4 ">birthday</li>
//               <li className="text-[20px]  font-pytone text-white capitalize bg-slate-900 h-[20%] w-full ml-4 pl-4 ">phone</li>
//               <li className="text-[20px]  font-pytone text-white capitalize bg-slate-900 h-[20%] w-full ml-4 pl-4 ">email</li>
//             </ul>
//             <ul className="h-full w-full flex flex-col items-center justify-center ">
//               <li className="text-[20px] font-pytone text-slate-300 h-[20%] w-full bg-slate-900 pl-2 ">aziz</li>
//               <li className="text-[20px] font-pytone text-slate-300 h-[20%] w-full bg-slate-900 pl-2">1383/9/10</li>
//               <li className="text-[20px] font-pytone text-slate-300 h-[20%] bg-slate-900  w-full  pl-2">+93794710957</li>
//               <li className="text-[20px] font-pytone text-slate-300 bg-slate-900 h-[20%] w-full  pl-2">
//                 azizbayani65@gmail.com
//               </li>
//             </ul>
//           </div>
//         </div>
//         <div className="w-[40%] rounded-2xl h-3/4  flex flex-col  justify-around items-center  flex-wrap  ">
//           <div className="border w-[40%] h-[40%] flex flex-col p-2 justify-center flex-wrap rounded-2xl bg-slate-900">
//             <h1 className="text-3xl font-bungee text-white text-center">3++</h1>
//             <h2 className="text-[15px] font-outfit text-slate-300 text-center">years of experience</h2>
//           </div>
//           <div className="border w-[40%] h-[40%] flex flex-col p-2 justify-center flex-wrap rounded-2xl bg-slate-900">
//             <h1 className="text-3xl font-bungee text-white text-center">13</h1>
//             <h2 className="text-[15px] font-outfit text-slate-300 text-center">happy customers</h2>
//           </div>
//           <div className="border w-[40%] h-[40%] flex flex-col p-2 justify-center flex-wrap rounded-2xl bg-slate-900">
//             <h1 className="text-3xl font-bungee text-white text-center">20</h1>
//             <h2 className="text-[15px] font-outfit text-slate-300 text-center">projects finished</h2>
//           </div>
//           <div className="border w-[40%] h-[40%] flex flex-col p-2 justify-center flex-wrap rounded-2xl bg-slate-900">
//             <h1 className="text-3xl font-bungee text-white text-center">11</h1>
//             <h2 className="text-[15px] font-outfit text-slate-300 text-center">digital awards</h2>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
// export default Myinfo;




import { motion } from "motion/react";

const information = [
  {
    label: "Name",
    value: "Abdul Aziz Bayani",
  },
  {
    label: "Birthday",
    value: "1383/9/10",
  },
  {
    label: "Phone",
    value: "+93794710957",
  },
  {
    label: "Email",
    value: "azizbayani65@gmail.com",
  },
];

const statistics = [
  {
    number: "3+",
    title: "Years of Experience",
  },
  {
    number: "13",
    title: "Happy Customers",
  },
  {
    number: "20",
    title: "Projects Finished",
  },
  {
    number: "11",
    title: "Digital Awards",
  },
];

function Myinfo() {
  return (
    <section className="w-[90%] max-w-7xl mx-auto mt-20 md:mt-28 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">

        {/* Information */}
        <motion.div
          initial={{
            opacity: 0,
            x: -60,
            filter: "blur(8px)",
          }}
          whileInView={{
            opacity: 1,
            x: 0,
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
          className="w-full"
        >
          {/* Header */}
          <div className="w-full min-h-20 bg-slate-900 rounded-2xl flex items-center px-5 md:px-7">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-outfit text-white">
              Information
            </h1>
          </div>

          {/* Information List */}
          <div className="mt-2 w-full bg-slate-900 rounded-2xl p-5 md:p-7">
            <div className="flex flex-col divide-y divide-slate-800">
              {information.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-[90px_1fr] sm:grid-cols-[120px_1fr] gap-4 py-4"
                >
                  <span className="text-sm sm:text-base md:text-lg text-white font-pytone capitalize">
                    {item.label}
                  </span>

                  <span className="text-sm sm:text-base md:text-lg text-slate-400 font-pytone break-all">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-4 md:gap-6">
          {statistics.map((item, index) => (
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
                duration: 0.7,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              className="
                min-h-[150px]
                md:min-h-[180px]
                p-5
                rounded-2xl
                bg-slate-900
                border border-slate-800
                flex flex-col
                items-center
                justify-center
                text-center
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-cyan-500/40
              "
            >
              <h2 className="text-3xl md:text-4xl text-cyan-400 font-bungee">
                {item.number}
              </h2>

              <p className="mt-3 text-sm md:text-base text-slate-400 font-outfit">
                {item.title}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Myinfo;