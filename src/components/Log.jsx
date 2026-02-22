import React from 'react'

function Log({turns,playerNames}) {
  
  return (

      
      <ol id="log">
        {turns.map((turn,turnIndex)=>{
          return (
          <li key={turnIndex}>{playerNames[turn.player]} Selected {turn.row},{turn.col}</li>

          )
        })}
      </ol>
  
  )
}

export default Log