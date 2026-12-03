import { useState } from "react";

function Musica({ id, nomeartista, nomemusica, genero, duracao, onDelete }) {
    return (
        <li>
            <b>{nomeartista} - {nomemusica}</b> — {genero}, {duracao}
            <button onClick={() => onDelete(id)}>Apagar</button>
        </li>
    );
}

export default Musica;
