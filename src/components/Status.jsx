function Status({ winner, isDraw, isXNext }) {
  let message;

  if (winner) {
    message = `Winner: ${winner}`;
  } else if (isDraw) {
    message = "It's a draw!";
  } else {
    message = `Next player: ${isXNext ? "X" : "O"}`;
  }

  return (
    <p className="text-md font-medium text-white" aria-live="polite">
      {message}
    </p>
  );
}

export default Status;
