import { useState, useEffect } from "react";
import Musica from "./Musica.jsx";
import Formulario from "./Formulario.jsx";


function App() {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [musicas, setMusicas] = useState([]);
  const [idDelete, setIdDelete] = useState(null);
  const [pesquisa, setPesquisa] = useState('');
  const [filtro, setFiltro] = useState('');
  useEffect(() => {
    fetch("http://localhost:3000/api/musica")
      .then((res) => {
        if (!res.ok) throw new Error(`Erro HTTP: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setMusicas(data);
      })
      .catch((error) => {
        setError(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (idDelete === null) return;

    fetch(`http://localhost:3000/api/musica/${idDelete}`, { method: 'DELETE' })
      .then(res => {
        if (!res.ok) throw new Error('Não foi possível apagar.');
        setMusicas(atual => atual.filter(m => m.id !== idDelete));
      })
      .catch(e => alert(e.message))
      .finally(() => setIdDelete(null));
  }, [idDelete]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;


  const texto = pesquisa.toLowerCase();
  const visible = musicas.filter(m =>
    (filtro === '' || m.genero === filtro) &&
    (m.nomemusica.toLowerCase().includes(texto) ||
      m.nomeartista.toLowerCase().includes(texto))
  );


  return (
    <main>
      <h1>Coleção de Músicas</h1>

      <Formulario aoAdicionar={(nova) => setMusicas((prev) => [...prev, nova])} />

      <p>
        A mostrar {visible.length} de {musicas.length} músicas
      </p>

      <input
        value={pesquisa}
        onChange={(e) => setPesquisa(e.target.value)}
        placeholder="Procurar pelo nome…"
      />

      <ul>
        {visible.map(m => (
          <Musica key={m.id} {...m} onDelete={setIdDelete} />
        ))}
      </ul>
    </main>
  )
}

export default App
