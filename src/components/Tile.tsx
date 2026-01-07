import { cn } from "../utils/cn";

interface TileProps {
  value: number;
}

const colors: Record<number, string> = {
  0: "bg-gray-300",
  2: "bg-gray-200 text-gray-800",
  4: "bg-yellow-100 text-gray-800",
  8: "bg-orange-400 text-white",
  16: "bg-orange-500 text-white",
  32: "bg-orange-600 text-white",
  64: "bg-orange-700 text-white",
  128: "bg-yellow-400 text-white",
  256: "bg-yellow-500 text-white",
  512: "bg-yellow-600 text-white",
  1024: "bg-yellow-700 text-white",
  2048: "bg-green-500 text-white",
};

export const Tile = ({ value }: TileProps) => {
  return (
    <div
      className={cn(
        colors[value],
        "aspect-square flex justify-center items-center rounded-xl font-bold text-xl sm:text-2xl",
        {
          "inset-shadow-sm inset-shadow-slate-500": value === 0,
          "drop-shadow-black": value !== 0,
        }
      )}
    >
      {value != 0 ? value : ""}
    </div>
  );
};
