
// import { motion, transform, translateAxis } from "motion/react";

// function Card({source,text,titl,...props}){
//     return(
//         <motion.div 
//         className="w-3/4 lg:w-[40%] lg:h-60 h-60  bg-slate-900 flex flex-col lg:flex-wrap lg:flex-col items-center justify-center p-2 rounded-2xl hover:cursor-pointer  "
//          initial={{opacity:0,y:70,filter:"blur(8px)"}}
//       whileInView={{opacity:1,y:0,filter:"blur(0px)"}}
//       transition={{duration:3}}
//         viewport={{once:true}}
//         >
//             <div className="flex items-center justify-center gap-6">
//             <motion.img 
//             whileInView={{}}
//             src={source} className="w-10 h-10 rounded-full bg-slate-100 hover:animate-spin   "

            
//             />
//             <h2 className="font-pytone text-white capitalize">{titl}</h2>

//             </div>
//             <p className="  w-full h-[60%] text-slate-300 font-outfit ">{text}</p>
//         </motion.div>
//     )
// }export default Card;






import { motion } from "motion/react";

function Card({ source, text, titl }) {
  return (
    <motion.div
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
      className="
        group
        w-full
        min-h-[230px]
        md:min-h-[250px]
        bg-slate-900
        border border-slate-800
        rounded-2xl
        p-5
        flex
        flex-col
        justify-center
        gap-5
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-cyan-500/40
        hover:shadow-lg
        hover:shadow-cyan-500/5
      "
    >
      {/* Icon + Title */}
      <div className="flex items-center gap-4">
        <div
          className="
            w-11
            h-11
            shrink-0
            rounded-xl
            bg-slate-800
            flex
            items-center
            justify-center
            transition-all
            duration-300
            group-hover:bg-cyan-400/10
          "
        >
          <motion.img
            src={source}
            alt={titl}
            whileHover={{ rotate: 360 }}
            transition={{
              duration: 0.6,
              ease: "easeInOut",
            }}
            className="w-6 h-6 object-contain"
          />
        </div>

        <h2 className="text-lg md:text-xl text-white font-semibold capitalize">
          {titl}
        </h2>
      </div>

      {/* Description */}
      <p className="text-sm md:text-[15px] leading-7 text-slate-400 font-outfit">
        {text}
      </p>
    </motion.div>
  );
}

export default Card;