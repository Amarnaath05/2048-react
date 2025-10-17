import React from "react";
import Game from "./components/Game";

export default function App(){
  return (
    <div className="app">
      <h1 className="title">2048 — React</h1>
      <Game />
      <footer className="footer">
        <small>Built with functional logic · Press arrows / WASD to play</small>
      </footer>
    </div>
  );
}
