import Square from "./Square";

function Board({ board, onSquareClick }) {
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-4 mx-auto w-fit">
      {board.map((value, index) => (
        <Square
          key={index}
          value={value}
          onClick={() => onSquareClick(index)}
        />
      ))}
    </div>
  );
}

export default Board;
