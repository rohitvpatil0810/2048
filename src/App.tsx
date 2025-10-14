import { useState } from "react";
import { type Board, initializeBoard } from "./logic/gameLogic";
import { GameBoard } from "./components/GameBoard";
import { Controls } from "./components/Controls";

function App() {
  const [board, setBoard] = useState<Board>(initializeBoard());
  const [score, setScore] = useState(0);
  const [size, setSize] = useState(4);
  const [gameOver, setGameOver] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold mb-4">2048</h1>
      <div className="text-lg mb-2 font-semibold">Score: {score}</div>
      <GameBoard board={board} />
      <Controls onRestart={() => {}} onSizeChange={() => {}} />

      {gameOver && (
        <div className="mt-4 text-red-600 font-bold text-xl">
          Game Over! Try Again.
        </div>
      )}
    </div>
  );
}

export default App;
