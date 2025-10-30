import React from 'react'
import Player from './Player';
import players from './Players';
const PlayersList = () => {
  return (
    <>
      {players.map((joueur,index)=>{return (
        <Player nationalite = {joueur.nationalite} age={joueur.age} equipe={joueur.equipe} name={joueur.nom} img={joueur.image}/>
      )})}
    </>)
      };

export default PlayersList;
