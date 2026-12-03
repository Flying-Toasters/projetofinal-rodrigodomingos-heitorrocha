API: <br />
<br />
Item de exemplo: <br />
{ "id": 1, "nomeartista": "", "nomemusica": "", "genero": "", "duracao": } <br />
<br />
Rotas: 
GET /api/musica recebe nada, responde 200 e um array com todas as músicas <br />
POST /api/musica recebe o nome do artista, o nome da música, o género e a duração e responde 201 com a música criada e o seu id <br />
DELETE /api/musica/:id recebe o id especificado, responde 204 e mostra ao utilizador o item com o id especificado apagado <br />
