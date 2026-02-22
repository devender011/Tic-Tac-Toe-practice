import React, { useState } from "react";

function Gameboard({  handelActivePlayerSymbol,gameboard }) {
   
   
     
   
    
//   const [currentGameBoard, setcurrentGameBoard] = useState(initialGameboard);

//   // console.log(currentGameBoard)
//   function updateGameboard(rowIndex, colIndex) {
//     setcurrentGameBoard((prevGameboard) => {
//       const updatedGameborad = [...prevGameboard];
//       updatedGameborad[rowIndex][colIndex] = activePlayer;

//       console.log(`This is current :`, currentGameBoard);
//       console.log(`This is Updated :`, updatedGameborad);

//       return updatedGameborad;
//     });
//     handelActivePlayerSymbol();
//   }
  return (
    <ol id="game-board">
      {gameboard.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {" "}
            {row.map((col, colIndex) => (
              <li key={colIndex}>
                <button
                    disabled={col==='X' || col==='O'}
                    
                    onClick={() => {

                    handelActivePlayerSymbol(rowIndex, colIndex);
                  }}
                
                  
                >
                  {col}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}

export default Gameboard;
