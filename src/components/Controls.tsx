import { useState } from "react";

interface ControlProps {
  onRestart: () => void;
  onSizeChange: (size: number) => void;
}

export const Controls = ({ onRestart, onSizeChange }: ControlProps) => {
  const [size, setSize] = useState<number>(4);

  const handleSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const updatedSize = parseInt(e.target.value);
    setSize(updatedSize);
    onSizeChange(updatedSize);
    e.target.blur();
  };

  return (
    <div className="flex flex-col md:flex-row gap-3 items-center justify-between mt-4">
      <button
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        onClick={onRestart}
      >
        Restart
      </button>

      <div className="flex items-center gap-2">
        <label htmlFor="boardSize" className="text-gray-700 font-semibold">
          Board Size:
        </label>
        <select
          id="boardSize"
          value={size}
          onChange={handleSizeChange}
          className="p-2 border rounded-lg"
        >
          {[3, 4, 5, 6, 7, 8].map((size) => (
            <option key={size} value={size}>
              {size}x{size}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
