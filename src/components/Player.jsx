import React, { useState } from "react";

function Player({ name, symbol ,activePlayer,onNameChange,}) {
  const [playerName1, setPlayerName] = useState(name);
  const [isEditing, setIsEditing] = useState(false);
  function handelEditClick() {
    setIsEditing((val)=>!val);
    if(isEditing===true){
      onNameChange(symbol,playerName1)
    }
  }
  function handelChange(e){
    setPlayerName(e.target.value);
  }
  let playerDisplayHtml = <span className="player-name">{playerName1} </span>;


  if (isEditing) {
    playerDisplayHtml = (
      <input
        type="text"
        defaultValue={playerName1}
        onChange={handelChange
        }
      />
    );
  }


  return (
    <>
      <li className={activePlayer?'active':undefined}>
        <span className="player">
          {playerDisplayHtml}
          <span className="player-symbol">{symbol}</span>
        </span>
        <button onClick={handelEditClick}>{isEditing ? "Save" : "Edit"}</button>
      </li>
    </>
  );
}

export default Player;
