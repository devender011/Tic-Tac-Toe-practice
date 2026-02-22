import { useState } from "react";
import Player from "./components/Player";
import Gameboard from "./components/Gameboard";
import Log from "./components/Log";
import GameOver from "./components/GameOver";

function getActivePlayer(state) {
  let currentPlayer = "X";
  if (state.length > 0 && state[0].player === "X") {
    currentPlayer = "O";
  }
  return currentPlayer;
}
const initialGameboard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];
const winnerCombination = [
  [
    { row: 0, col: 0 },
    { row: 0, col: 1 },
    { row: 0, col: 2 },
  ],
  [
    { row: 1, col: 0 },
    { row: 1, col: 1 },
    { row: 1, col: 2 },
  ],
  [
    { row: 2, col: 0 },
    { row: 2, col: 1 },
    { row: 2, col: 2 },
  ],
  [
    { row: 0, col: 0 },
    { row: 1, col: 0 },
    { row: 2, col: 0 },
  ],
  [
    { row: 0, col: 1 },
    { row: 1, col: 1 },
    { row: 2, col: 1 },
  ],
  [
    { row: 0, col: 2 },
    { row: 1, col: 2 },
    { row: 2, col: 2 },
  ],
  [
    { row: 0, col: 0 },
    { row: 1, col: 1 },
    { row: 2, col: 2 },
  ],
];
function setWinnerFromCombination(gameboard, playerNames) {
  let winnerSymbol;
  for (const combination of winnerCombination) {
    let firstComb = gameboard[combination[0].row][combination[0].col];
    let secondComb = gameboard[combination[1].row][combination[1].col];
    let thirdComb = gameboard[combination[2].row][combination[2].col];
    if (firstComb && firstComb === secondComb && firstComb === thirdComb) {
       winnerSymbol = playerNames[firstComb];
    }
  }
  return winnerSymbol
}
function setGameboard(gameTurn){
 let gameboard = [...initialGameboard.map((arr) => [...arr])];
  for (const turns of gameTurn) {
    const { row, col, player } = turns;
    gameboard[row][col] = player;
  }
  return gameboard
}
function App() {
  const [gameTurn, setGameTurn] = useState([]);
  const [playerNames, setPlayerNames] = useState({
    X: "Player 1",
    O: "Player 2",
  });
  function onNameChange(symbol, newName) {
    setPlayerNames((prevName) => ({
      ...prevName,
      [symbol]: newName,
    }));
  }
  function handelRematch() {
    
    setGameTurn([]);
    console.log("rematch");
    
  }
  let gameboard=setGameboard(gameTurn)
  let winner = setWinnerFromCombination(gameboard, playerNames);
  console.log(winner)

  if (gameTurn.length === 9 && winner ===undefined) {
    console.log("here")
    winner = "Draw";
  }
  // const [activePlayer, setActivePlayer] = useState("X");
  let currentActivePlayer = getActivePlayer(gameTurn);

  function handelActivePlayerSymbol(rowIndex, colIndex) {
    // setActivePlayer((currentActivePlayer) =>
    //   currentActivePlayer === "X" ? "O" : "X",
    // );
    //updating and getting turn value from the btn clicked in gameboard.jsx

    setGameTurn((prevTurn) => {
      let currentPlayer = getActivePlayer(prevTurn);
      
      const currentTurn = [
        { row: rowIndex, col: colIndex, player: currentPlayer },
        ...prevTurn,
      ];

      return currentTurn;
    });
  }
  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player
            name={playerNames.X}
            symbol="X"
            activePlayer={currentActivePlayer === "X"}
            onNameChange={onNameChange}
          />
          <Player
            name={playerNames.O}
            symbol="O"
            activePlayer={currentActivePlayer === "O"}
            onNameChange={onNameChange}
          />
        </ol>
        <Gameboard
          handelActivePlayerSymbol={handelActivePlayerSymbol}
          turn={gameTurn}
          gameboard={gameboard}
        />
        {winner ? (
          <GameOver winner={winner} handelRematch={handelRematch} />
        ) : null}
      </div>
      <Log turns={gameTurn} playerNames={playerNames} />
    </main>
  );
}

export default App;
