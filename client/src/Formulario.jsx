import { useState } from "react";

const generos = ["Heavy Metal", "Rock Progressivo", "Folk Rock", "Ambiente/Trilha Sonora", "Hard Rock", "Pop", "Outro"];

function Formulario({ aoAdicionar }) {
    const [nomeartista, setNomeartista] = useState("");
    const [nomemusica, setNomemusica] = useState("");
    const [genero, setGenero] = useState("");
    const [duracao, setDuracao] = useState("");
    const [enviando, setEnviando] = useState(false);
    const [erro, setErro] = useState(null);

    async function enviar(e) {
        e.preventDefault();
        setEnviando(true);
        setErro(null);
        try {
            const res = await fetch("http://localhost:3000/api/musica", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nomeartista, nomemusica, genero, duracao }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            aoAdicionar(data);
            setNomeartista("");
            setNomemusica("");
            setGenero("");
            setDuracao("");
        } catch (err) {
            setErro(err.message);
        } finally {
            setEnviando(false);
        }
    }

    return (
        <form onSubmit={enviar} noValidate>
            <input placeholder="Artista" value={nomeartista} onChange={(e) => setNomeartista(e.target.value)} />
            <input placeholder="Música" value={nomemusica} onChange={(e) => setNomemusica(e.target.value)} />
            <select value={genero} onChange={(e) => setGenero(e.target.value)}>
                <option value="">Escolhe um género</option>
                {generos.map((g) => (
                    <option key={g} value={g}>{g}</option>
                ))}
            </select>
            <input placeholder="Duração (s)" type="number" min="0" value={duracao} onChange={(e) => setDuracao(e.target.value)} />
            <button type="submit" disabled={enviando}>{enviando ? "A enviar..." : "Adicionar"}</button>
            {erro && <p>{erro}</p>}
        </form>
    );
}

export default Formulario;