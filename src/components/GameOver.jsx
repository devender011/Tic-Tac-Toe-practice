import React from 'react'

function GameOver({winner,handelRematch}) {
  return (
    <div id="game-over" >
        <h2>Game Over</h2>
        <p>{winner==='Draw'?'Draw':`  ${winner} Won`}</p>
        <button onClick={handelRematch}>Rematch</button>
    </div>
  )
}

export default GameOver