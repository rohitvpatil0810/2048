import type { Board } from "../logic/gameLogic";
import { Tile } from "./Tile";

interface GameBoardProps {
  board: Board;
}

export const GameBoard = ({ board }: GameBoardProps) => {
  return (
    <div
      className="grid gap-3 bg-slate-600 p-4 rounded-2xl"
      style={{
        gridTemplateColumns: `repeat(${board.length}, minmax(0, 1fr))`,
      }}
    >
      {board.map((row, rIdx) =>
        row.map((val, cIdx) => <Tile key={`${rIdx}-${cIdx}`} value={val} />)
      )}
    </div>
  );
};
