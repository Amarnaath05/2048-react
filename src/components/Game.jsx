import React, { useEffect, useReducer, useCallback } from "react";
import Board from "./Board";
import {
  createEmptyBoard,
  addRandomTile,
  moveLeft,
  moveRight,
  moveUp,
  moveDown,
  hasMovesLeft
} from "../gameLogic/gameLogic";

// initial board config
const DEFAULT_SIZE = 4;

const initialState = (size = DEFAULT_SIZE) => {
  const b = createEmptyBoard(size);
  addRandomTile(b);
  addRandomTile(b);
  return { board: b, size, score: 0, gameOver: false, won: false };
};

// reducer uses pure functions; keeps score in state
function reducer(state, action) {
  switch(action.type){
    case "RESET": {
      const s = initialState(action.size || state.size);
      return { ...s, score: 0 };
    }
    case "MOVE": {
      const { direction } = action;
      let res;
      if(direction === "left") res = moveLeft(state.board);
      else if(direction === "right") res = moveRight(state.board);
      else if(direction === "up") res = moveUp(state.board);
      else if(direction === "down") res = moveDown(state.board);
      else return state;

      // if no tile changed, ignore
      if(!res.moved) return state;

      // place new tile
      addRandomTile(res.board);

      const newScore = state.score + res.scoreDelta;
      const won = res.board.flat().includes(2048);
      const gameOver = !won && !hasMovesLeft(res.board);

      return { ...state, board: res.board, score: newScore, gameOver, won };
    }
    default: return state;
  }
}

export default function Game(){
  const [state, dispatch] = useReducer(reducer, undefined, () => initialState(DEFAULT_SIZE));
  const { board, score, gameOver, won, size } = state;

  const handleKey = useCallback((e) => {
    const k = e.key;
    if(["ArrowLeft","a","A"].includes(k)) dispatch({type:"MOVE", direction:"left"});
    if(["ArrowRight","d","D"].includes(k)) dispatch({type:"MOVE", direction:"right"});
    if(["ArrowUp","w","W"].includes(k)) dispatch({type:"MOVE", direction:"up"});
    if(["ArrowDown","s","S"].includes(k)) dispatch({type:"MOVE", direction:"down"});
  }, []);

  useEffect(()=>{
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  return (
    <div className="game">
      <div className="topbar">
        <div className="score">Score: <strong>{score}</strong></div>
        <div className="controls">
          <button onClick={() => dispatch({type:"RESET"})}>Restart</button>
          <select onChange={(e)=>dispatch({type:"RESET", size: Number(e.target.value)})} defaultValue={size}>
            <option value={3}>3×3</option>
            <option value={4}>4×4</option>
            <option value={5}>5×5</option>
          </select>
        </div>
      </div>

      <Board board={board} />

      {won && <div className="overlay">You reached 2048! 🎉 <button onClick={()=>dispatch({type:"RESET"})}>Play again</button></div>}
      {gameOver && !won && <div className="overlay">Game Over 😢 <button onClick={()=>dispatch({type:"RESET"})}>Try again</button></div>}

      <div className="hint">Use arrow keys or WASD. Tiles with same value merge.</div>
    </div>
  );
}
