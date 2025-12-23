function Square({ value, onClick }) {
  const valueColor = value === "X" ? "text-emerald-200" : value === "O" ? "text-rose-200" : "text-white/60";

  return (
    <button
      onClick={onClick}
      className={`square-tile ${valueColor} w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center text-4xl font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-emerald-300/70 focus:ring-offset-0 disabled:opacity-60 disabled:cursor-not-allowed`}
    >
      {value}
    </button>
  );
}

export default Square;
