const cors = require('cors');
const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 3000;


app.use(cors());
app.use(express.json());

const generos = ['Heavy Metal', 'Rock Progressivo', 'Folk Rock', 'Ambiente/Trilha Sonora', 'Hard Rock', 'Pop', 'Outro'];

let dadomusicas = [];

try{
    const conteudo = fs.readFileSync('musicas.json', 'utf-8');
    dadomusicas = JSON.parse(conteudo);
    console.log('Ficheiro lido com sucesso')
}
catch(erro)
{
    console.log('Erro ao ler o ficheiro JSON', erro.message);
}

function save(){
    try {
        fs.writeFileSync('musicas.json', JSON.stringify(dadomusicas, null, 2), 'utf-8');
        console.log('Dados guardados com sucesso');
    } catch (erro) {
        console.log('Erro ao gravar no ficheiro:', erro.message);
    }
}

app.get('/api/musica', (req, res) =>{
    res.json(dadomusicas)
})

app.post('/api/musica', (req, res) =>{
    const { nomeartista, nomemusica, genero, duracao } = req.body || {};
    if (typeof nomemusica !== 'string' || nomemusica.trim() === '') {
        return res.status(400).json({ error: 'O nome da musica e obrigatorio' });
    }
    if (!generos.includes(genero)) {
        return res.status(400).json({ error: 'Escolhe um genero valido' });
    }
    const numero = Number(duracao);
    if (duracao === '' || duracao === null || duracao === undefined || isNaN(numero) || numero < 0) {
        return res.status(400).json({ error: 'A duracao tem de ser um numero maior ou igual a 0' });
    }
    const novaMusica = {
        id: Math.max(0, ...dadomusicas.map(m => m.id)) + 1,
        nomeartista: typeof nomeartista === 'string' ? nomeartista.trim() : '',
        nomemusica: nomemusica.trim(),
        genero,
        duracao: numero
    };
    dadomusicas.push(novaMusica);
    save();
    res.status(201).json(novaMusica);
})

app.delete('/api/musica/:id', (req, res) => {

    const id = Number(req.params.id);

    const index = dadomusicas.findIndex(m => m.id === id);
    if (index === -1) {
        return res.status(404).send(`Item ${id} não encontrado.`)
    }

    dadomusicas.splice(index, 1);
    save();
    res.send(`Item ${req.params.id} removido com sucesso.`);
})
app.listen(PORT, () => {
    console.log(`servidor a rodar http://localhost:${PORT}`)
})