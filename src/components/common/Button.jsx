function Button({ text, ...props }) {
  return (
    <div>
      <button
        {...props}
        className="lg:w-46 lg:h-12 font-outfit hover:shadow-[0_0_3px_#22d3ee,0_0_3px_#06b6d4]  w-30 h-9 text-center     border hover:cursor-pointer bg-cyan-400 animate-giga2 rounded-3xl active:scale-98"
      >
        {text}
      </button>
    </div>
  );
}
export default Button;
