API: <br />
<br />
Item de exemplo: <br />
{ "id": 1, "nomeartista": "", "nomemusica": "", "genero": "", "duracao": } <br />
<br />
Rotas: 
GET /api/musica recebe nada, responde 200 e um array com todas as músicas <br />
POST /api/musica recebe o nome do artista, o nome da música, o género e a duração e responde 201 com a música criada e o seu id <br />
DELETE /api/musica/:id recebe o id especificado, responde 204 e mostra ao utilizador o item com o id especificado apagado <br />

Como executar:
<br />
Fazer git clone do projeto.<br />
Abrir duas terminais na pasta do projeto, uma no client e outra no server.<br />
Fazer o comando npm install nas duas terminais.<br />
Correr npm run dev no client e node --watch server.js no server.<br />
<br />
Features:
<br />
Feature A:<br />
Uma função que possibilita a adição de itens novos e customizáveis na lista de músicas, a validar o nome de música, nome de artista, género e tempo de duração.<br />
Confirmando que todos os campos estão preenchidos, o programa salva a música nova e coloca ela no ficheiro musicas.json.<br />

<br />
Feature B:<br />
Função para apagar itens existentes na lista de música. O item é procurado no ficheiro musicas.json e apagado; nem refresh na página, nem reiniciar o servidor recupera itens apagados. <br />
Se o item não for encontrado por seu id, não é apagado.<br />
Também é adicionado uma barra de pesquisa que filtra pelo nome de música ou artista.
