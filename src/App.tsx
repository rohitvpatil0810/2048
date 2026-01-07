import { useEffect, useState } from "react";
import {
  addRandomTile,
  type Board,
  canMove,
  initializeBoard,
  moveDown,
  moveLeft,
  moveRight,
  moveUp,
  won,
} from "./logic/gameLogic";
import { GameBoard } from "./components/GameBoard";
import { Controls } from "./components/Controls";
import { isEqual } from "lodash";
import { useSwipeable } from "react-swipeable";
function App() {
  const [board, setBoard] = useState<Board>(initializeBoard());
  const [score, setScore] = useState(0);
  const [size, setSize] = useState(4);
  const [gameOver, setGameOver] = useState(false);
  const [winState, setWinState] = useState(false);

  const handleMove = (direction: "up" | "down" | "left" | "right") => {
    if (gameOver) return;
    let newBoard = board;
    let gained = 0;

    switch (direction) {
      case "up":
        [newBoard, gained] = moveUp(newBoard);
        break;
      case "down":
        [newBoard, gained] = moveDown(newBoard);
        break;
      case "left":
        [newBoard, gained] = moveLeft(newBoard);
        break;
      case "right":
        [newBoard, gained] = moveRight(newBoard);
        break;
    }

    if (!isEqual(board, newBoard)) {
      setBoard(addRandomTile(newBoard));
      setScore(score + gained);
    }

    if (!canMove(newBoard)) {
      setGameOver(true);
    }

    if (won(newBoard)) {
      setWinState(true);
    }
  };

  const restartGame = () => {
    setBoard(initializeBoard(size));
    setScore(0);
    setWinState(false);
    setGameOver(false);
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (gameOver) return;

    switch (e.key) {
      case "ArrowUp":
        handleMove("up");
        break;
      case "ArrowDown":
        handleMove("down");
        break;
      case "ArrowLeft":
        handleMove("left");
        break;
      case "ArrowRight":
        handleMove("right");
        break;
    }
  };

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  });

  const handleSizeChange = (newSize: number) => {
    setSize(newSize);
    setBoard(initializeBoard(newSize));
    setScore(0);
    setWinState(false);
    setGameOver(false);
  };

  const handlers = useSwipeable({
    onSwipedUp: () => handleMove("up"),
    onSwipedDown: () => handleMove("down"),
    onSwipedLeft: () => handleMove("left"),
    onSwipedRight: () => handleMove("right"),
    preventScrollOnSwipe: true,
    trackMouse: true, // allows dragging with mouse too (for testing)
  });

  return (
    <div
      {...handlers}
      className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 sm:p-6"
    >
      <h1 className="text-4xl font-bold mb-4">2048</h1>
      <div className="text-lg mb-2 font-semibold">Score: {score}</div>
      <GameBoard board={board} />
      <Controls onRestart={restartGame} onSizeChange={handleSizeChange} />

      {gameOver && (
        <div className="mt-4 text-red-600 font-bold text-xl">
          Game Over! Try Again.
        </div>
      )}

      {winState && (
        <div className="mt-4 text-green-600 font-bold text-xl">
          You Won! Congratulations!
        </div>
      )}
    </div>
  );
}

export default App;
