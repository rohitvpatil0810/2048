export type Board = number[][];

export const initializeBoard = (size: number = 4): Board => {
  let board = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => 0)
  );
  board = addRandomTile(addRandomTile(board));
  return board;
};

export const addRandomTile = (board: Board): Board => {
  const emptyCellLocations: [number, number][] = [];

  board.forEach((row, rowIndex) => {
    row.forEach((cell, columnIndex) => {
      if (cell === 0) {
        emptyCellLocations.push([rowIndex, columnIndex]);
      }
    });
  });

  if (emptyCellLocations.length === 0) {
    return board;
  }

  const [row, column] =
    emptyCellLocations[Math.floor(Math.random() * emptyCellLocations.length)];
  board[row][column] = Math.random() < 0.9 ? 2 : 4;
  return board;
};

const transpose = (board: Board): Board => {
  return board[0].map((_, columnIndex) => board.map((row) => row[columnIndex]));
};

const reverse = (board: Board): Board => {
  return board.map((row) => row.reverse());
};

const compress = (board: Board): Board => {
  return board.map((row) => {
    const compressedRow = row.filter((cell) => cell !== 0);
    const zeros = Array(row.length - compressedRow.length).fill(0);
    return [...compressedRow, ...zeros];
  });
};

// merge function to merge adjacent cells of the same value and return score
const merge = (board: Board): [Board, number] => {
  let score = 0;
  const newBoard = board.map((row) => {
    const newRow = [...row];

    for (let i = 0; i < newRow.length - 1; i++) {
      if (newRow[i] === newRow[i + 1] && newRow[i] !== 0) {
        newRow[i] += newRow[i + 1];
        newRow[i + 1] = 0;
        score += newRow[i];
      }
    }

    return newRow;
  });

  return [newBoard, score];
};

export const moveLeft = (board: Board): [Board, number] => {
  const compressed = compress(board);
  const [merged, score] = merge(compressed);
  return [compress(merged), score];
};

export const moveRight = (board: Board): [Board, number] => {
  const reversed = reverse(board);
  const [moved, score] = moveLeft(reversed);
  return [reverse(moved), score];
};

export const moveUp = (board: Board): [Board, number] => {
  const transposed = transpose(board);
  const [moved, score] = moveLeft(transposed);
  return [transpose(moved), score];
};

export const moveDown = (board: Board): [Board, number] => {
  const transposed = transpose(board);
  const [moved, score] = moveRight(transposed);
  return [transpose(moved), score];
};

export const canMove = (board: Board): boolean => {
  const size = board.length;
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      if (board[row][col] === 0) {
        return true;
      }
      if (col < size - 1 && board[row][col] === board[row][col + 1]) {
        return true;
      }
      if (row < size - 1 && board[row][col] === board[row + 1][col]) {
        return true;
      }
    }
  }
  return false;
};

export const won = (board: Board): boolean => {
  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[i].length; j++) {
      if (board[i][j] === 2048) {
        return true;
      }
    }
  }
  return false;
};
