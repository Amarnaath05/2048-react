import {
  createEmptyBoard,
  moveLeft,
  hasMovesLeft
} from "./gameLogic";

describe("2048 Game Logic", () => {
  test("moveLeft merges correctly and updates score", () => {
    const board = [
      [2, 2, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ];
    const { board: newBoard, scoreDelta, moved } = moveLeft(board);
    expect(newBoard[0]).toEqual([4, 0, 0, 0]);
    expect(scoreDelta).toBe(4);
    expect(moved).toBe(true);
  });

  test("moveLeft does not merge when no adjacent equal tiles", () => {
    const board = [
      [2, 4, 8, 16],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ];
    const { board: newBoard, scoreDelta, moved } = moveLeft(board);
    expect(newBoard[0]).toEqual([2, 4, 8, 16]);
    expect(scoreDelta).toBe(0);
    expect(moved).toBe(false);
  });

  test("hasMovesLeft returns false when board is full and no merges possible", () => {
    const board = [
      [2, 4, 8, 16],
      [32, 64, 128, 256],
      [512, 1024, 2, 4],
      [8, 16, 32, 64],
    ];
    expect(hasMovesLeft(board)).toBe(false);
  });

  test("hasMovesLeft returns true when merge is possible", () => {
    const board = [
      [2, 2, 4, 8],
      [16, 32, 64, 128],
      [256, 512, 1024, 2],
      [4, 8, 16, 32],
    ];
    expect(hasMovesLeft(board)).toBe(true);
  });
});
