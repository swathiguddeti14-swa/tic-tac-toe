// ==========================================================
// Tic Tac Toe - game logic
// ==========================================================

// ---------- 1. Grab elements from the page ----------
const cells = document.querySelectorAll(".cell");      // all 9 board cells
const statusText = document.getElementById("status");  // message above the board
const restartButton = document.getElementById("restart");

// ---------- 2. Game data ----------
// All 8 ways to win, written as board positions (0-8):
//   0 | 1 | 2
//   3 | 4 | 5
//   6 | 7 | 8
const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

let board;          // array of 9 values: "X", "O" or "" (empty)
let currentPlayer;  // "X" or "O"
let gameActive;     // false once someone wins or the game is a draw

// ---------- 3. Start (or restart) a game ----------
function startGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X"; // X always goes first
  gameActive = true;

  // Clear every cell on screen
  cells.forEach(function (cell) {
    cell.textContent = "";
    cell.disabled = false;
    cell.className = "cell"; // removes x, o, win and placed classes
  });

  updateStatus();
}

// ---------- 4. Handle a click on a cell ----------
function handleCellClick(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index); // read data-index from the HTML

  // Ignore the click if the cell is taken or the game is over
  if (!gameActive || board[index] !== "") {
    return;
  }

  placeMark(cell, index);

  const winningLine = getWinningLine();

  if (winningLine) {
    endGame(winningLine);
  } else if (board.every(function (value) { return value !== ""; })) {
    // No empty cells left and no winner = draw
    gameActive = false;
    statusText.textContent = "It's a draw!";
    statusText.className = "status finished";
  } else {
    switchPlayer();
  }
}

// Put the current player's symbol on the board (data + screen)
function placeMark(cell, index) {
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase(), "placed"); // "x" or "o"
  cell.disabled = true; // an occupied cell can't be picked again
}

// ---------- 5. Check for a winner ----------
// Returns the winning combination (like [0, 1, 2]) or null if nobody has won.
function getWinningLine() {
  for (const combo of WINNING_COMBINATIONS) {
    const a = combo[0];
    const b = combo[1];
    const c = combo[2];

    // A line wins if its first cell is not empty and all three match
    if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
      return combo;
    }
  }
  return null;
}

// ---------- 6. End the game with a winner ----------
function endGame(winningLine) {
  gameActive = false;

  // Highlight the three winning cells
  winningLine.forEach(function (index) {
    cells[index].classList.add("win");
  });

  // Lock the remaining empty cells
  cells.forEach(function (cell) {
    cell.disabled = true;
  });

  statusText.textContent = "Player " + currentPlayer + " wins!";
  statusText.className = "status finished";
}

// ---------- 7. Switch turns ----------
function switchPlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateStatus();
}

// Show whose turn it is, colored to match the player
function updateStatus() {
  statusText.textContent = "Player " + currentPlayer + "'s turn";
  statusText.className = "status turn-" + currentPlayer.toLowerCase();
}

// ---------- 8. Connect events ----------
cells.forEach(function (cell) {
  cell.addEventListener("click", handleCellClick);
});
restartButton.addEventListener("click", startGame);

// Begin the first game when the page loads
startGame();
