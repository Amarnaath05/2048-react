import React from "react";
import Tile from "./Tile";

export default function Board({ board }){
  const size = board.length;
  return (
    <div className="board" style={{ ["--n"]: size }}>
      {board.flat().map((v, idx) => (
        <Tile key={idx} value={v} />
      ))}
    </div>
  );
}
