function Skills() {
  const my_skills = [
    "HTML",
    "CSS",
    "Tailwind",
    "JavaScript",
    "React",
    "PHP",
    "SQL",
    "C++"
  ];
  return (
    <div className="w-full h-20 lg:w-full m-auto gap-6  relative  ">
      <div className="flex gap-2   lg:gap-8 w-max animate-marquee absolute top-5">
        {[...my_skills,...my_skills].map((skill, idx) => (
          <div
            key={idx}
            className="w-20 lg:w-33 rounded-2xl text-[15px] lg:text-[22px] text-center  text-slate-400 h-6 lg:h-10 shrink-0"
          >
            <h1 className="">{skill}</h1>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Skills;
