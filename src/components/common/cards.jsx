
import { motion } from "motion/react";
function Card({source,text,titl,...props}){
    return(
        <motion.div 
        className="w-3/4 lg:w-[40%] lg:h-60 h-60  bg-cyan-900 flex flex-col lg:flex-wrap lg:flex-col items-center justify-center p-2 rounded-2xl hover:cursor-pointer hover:border  hover:bg-cyan-800"
         initial={{opacity:0,y:70,filter:"blur(8px)"}}
      whileInView={{opacity:1,y:0,filter:"blur(0px)"}}
      transition={{duration:3}}
        viewport={{once:true}}
        >
            <div className="flex items-center justify-center">
            <img src={source} className="w-10 h-10 rounded-full "

            
            />
            <h2 className="font-pytone">{titl}</h2>

            </div>
            <p className="  w-full h-[60%] text-gray-300 font-outfit ">{text}</p>
        </motion.div>
    )
}export default Card;