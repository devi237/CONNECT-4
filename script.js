const rows = 6;
const cols = 7;
let board = [];
let currentPlayer = 1;
const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");

function createBoard() {
  board = Array.from({ length: rows }, () => Array(cols).fill(0));
  boardEl.innerHTML = '';
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.row = r;
      cell.dataset.col = c;
      cell.addEventListener("click", () => placeDisc(c));
      boardEl.appendChild(cell);
    }
  }
}

function placeDisc(col) {
  for (let row = rows - 1; row >= 0; row--) {
    if (board[row][col] === 0) {
      board[row][col] = currentPlayer;
      updateBoardUI();
      if (checkWin(row, col)) {
        statusEl.textContent = `Player ${currentPlayer} (${currentPlayer === 1 ? "🔴" : "🟡"}) wins!`;
        disableBoard();
      } else {
        currentPlayer = 3 - currentPlayer;
        statusEl.textContent = `Player ${currentPlayer}'s Turn (${currentPlayer === 1 ? "🔴" : "🟡"})`;
      }
      return;
    }
  }
}

function updateBoardUI() {
  document.querySelectorAll(".cell").forEach(cell => {
    const row = +cell.dataset.row;
    const col = +cell.dataset.col;
    cell.classList.remove("red", "yellow");
    if (board[row][col] === 1) cell.classList.add("red");
    if (board[row][col] === 2) cell.classList.add("yellow");
  });
}

function checkWin(r, c) {
  return checkDir(r, c, 1, 0) || checkDir(r, c, 0, 1) ||
         checkDir(r, c, 1, 1) || checkDir(r, c, 1, -1);
}

function checkDir(r, c, dr, dc) {
  let total = 1;
  total += count(r, c, dr, dc);
  total += count(r, c, -dr, -dc);
  return total >= 4;
}

function count(r, c, dr, dc) {
  let i = 1;
  let count = 0;
  while (true) {
    const nr = r + dr * i;
    const nc = c + dc * i;
    if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) break;
    if (board[nr][nc] !== currentPlayer) break;
    count++;
    i++;
  }
  return count;
}

function disableBoard() {
  document.querySelectorAll(".cell").forEach(cell => {
    cell.style.pointerEvents = "none";
  });
}

function resetGame() {
  currentPlayer = 1;
  createBoard();
  statusEl.textContent = `Player 1's Turn (🔴)`;
}

createBoard();
