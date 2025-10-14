# 2048 Game

[Live Demo](https://2048.rohitpatil.net/) | [GitHub Repository](https://github.com/rohitpatil0810/2048)

A web-based implementation of the popular 2048 game built using **React**, **TypeScript**, and **Tailwind CSS**. Supports keyboard and swipe controls.

---

## Table of Contents

- [Installation](#installation)
- [Running the Game](#running-the-game)
- [Gameplay Instructions](#gameplay-instructions)
- [Implementation Details](#implementation-details)

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/rohitpatil0810/2048.git
cd 2048
```

2. Install dependencies:

```bash
npm install
```

---

## Running the Game

Start the development server:

```bash
npm run dev
```

This will start the game at `http://localhost:5173` (or another port if 5173 is in use).

To build for production:

```bash
npm run build
npm run preview
```

---

## Gameplay Instructions

- **Objective**: Combine tiles with the same number to reach 2048.
- **Controls**:

  - **Keyboard**: Use the arrow keys to move tiles.
  - **Touch Devices**: Swipe in any direction to move tiles.

- **Rules**:

  - Tiles slide as far as possible in the chosen direction until blocked.
  - When two tiles of the same number collide, they merge into one tile with their sum.
  - A new tile (2 or 4) appears in a random empty spot after each move.
  - The game ends when no moves are possible.
  - Winning is achieved when a tile reaches 2048.

---

## Implementation Details

- **Project Structure**:

  - `src/logic/gameLogic.ts` – Core game logic including board initialization, movement, merging, and win/game over detection.
  - `src/App.tsx` – Main React component handling state, keyboard and swipe input, score tracking, and rendering.
  - `src/components/GameBoard.tsx` – Renders the game board UI.
  - `src/components/Controls.tsx` – Handles restart and board size selection.

- **Key Functions**:

  - `initializeBoard(size)` – Creates an empty board and adds two random tiles.
  - `addRandomTile(board)` – Adds a 2 or 4 in a random empty cell.
  - `moveLeft/Right/Up/Down(board)` – Handles movement and merging logic for each direction.
  - `canMove(board)` – Checks if any moves are possible.
  - `won(board)` – Checks if the player has reached 2048.

- **Libraries Used**:

  - **React** – Frontend library.
  - **TypeScript** – Static typing.
  - **Tailwind CSS** – Utility-first styling.
  - **react-swipeable** – Swipe detection for touch devices.
  - **Lodash (isEqual)** – To compare board states for changes.

- **Game Features**:

  - Dynamic board size selection.
  - Score tracking.
  - Game Over and Win notifications.
  - Support for both keyboard and swipe controls.

---

Enjoy playing 2048! Feel free to contribute or suggest improvements.
