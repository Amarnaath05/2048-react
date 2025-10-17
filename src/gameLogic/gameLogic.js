// gameLogic.js
export function createEmptyBoard(n) {
  return Array.from({ length: n }, () => Array(n).fill(0));
}

export function randomChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// addRandomTile(board): places 2 (90%) or 4 (10%) in a random empty cell (mutates board)
export function addRandomTile(board) {
  const empties = [];
  board.forEach((row, r) => row.forEach((v, c) => { if (v === 0) empties.push([r, c]); }));
  if (empties.length === 0) return false;
  const [r, c] = randomChoice(empties);
  board[r][c] = Math.random() < 0.9 ? 2 : 4;
  return true;
}

// helper: compress/merge a single row left; returns newRow, score gained, moved?
function compressAndMergeRow(row) {
  const nonZero = row.filter(v => v !== 0);
  let score = 0;
  const result = [];
  for (let i = 0; i < nonZero.length; i++) {
    if (nonZero[i] === nonZero[i+1]) {
      const merged = nonZero[i] * 2;
      result.push(merged);
      score += merged;
      i++; // skip next
    } else {
      result.push(nonZero[i]);
    }
  }
  while (result.length < row.length) result.push(0);
  const moved = result.some((v, i) => v !== row[i]);
  return { row: result, moved, score };
}

function transpose(board) {
  const n = board.length;
  const out = createEmptyBoard(n);
  for (let r=0;r<n;r++) for (let c=0;c<n;c++) out[c][r] = board[r][c];
  return out;
}

function reverseRows(board) {
  return board.map(row => [...row].reverse());
}

function boardEquals(a,b){
  return a.every((row, r) => row.every((v, c) => v === b[r][c]));
}

// move left
export function moveLeft(board) {
  const n = board.length;
  let moved = false;
  let scoreDelta = 0;
  const newBoard = board.map(row => {
    const { row: newRow, moved: rowMoved, score } = compressAndMergeRow(row);
    if (rowMoved) moved = true;
    scoreDelta += score;
    return newRow;
  });
  return { board: newBoard, moved, scoreDelta };
}

// move right
export function moveRight(board) {
  const reversed = reverseRows(board);
  const res = moveLeft(reversed);
  return { board: reverseRows(res.board), moved: res.moved, scoreDelta: res.scoreDelta };
}

// move up
export function moveUp(board) {
  const trans = transpose(board);
  const res = moveLeft(trans);
  return { board: transpose(res.board), moved: res.moved, scoreDelta: res.scoreDelta };
}

// move down
export function moveDown(board) {
  const trans = transpose(board);
  const res = moveRight(trans);
  return { board: transpose(res.board), moved: res.moved, scoreDelta: res.scoreDelta };
}

// check if any moves left
export function hasMovesLeft(board) {
  // any zero cell
  if (board.some(row => row.some(v => v === 0))) return true;
  const n = board.length;
  // any adjacent equal horizontally or vertically
  for (let r=0;r<n;r++){
    for (let c=0;c<n;c++){
      const v = board[r][c];
      if ((c+1 < n && board[r][c+1] === v) || (r+1 < n && board[r+1][c] === v)) return true;
    }
  }
  return false;
}
