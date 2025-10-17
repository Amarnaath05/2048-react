import React from "react";

function classForValue(v){
  if(v === 0) return "tile empty";
  return `tile val-${v}`;
}

export default function Tile({ value }){
  return (
    <div className={classForValue(value)}>
      {value !== 0 ? <div className="tile-inner">{value}</div> : <div className="tile-empty" />}
    </div>
  );
}
