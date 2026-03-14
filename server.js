const express = require("express"); //importando o express

const app = express(); //criando o servidor usando o express

app.use(express.json()); //Middleware fica entre requisição e a resposta, ele interpreta em formato JSON S
//criando uma rota principal ( / )
//estrutura: servidor.verbo(""caminho", (re, res) => {função} )

//req entra no servidor
//ress sai do servidor

app.get("/", (req, res) => {
    res.send("API de Filmes")
} )

//criação da porta, definir onde o servidor vai rodar

const PORT = 3000; 
//servidor (app) escute (listen) a porta (PORT). E faça tal coisa: Mostre no local host a nossa porta 3000
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http:localhost:${PORT}`)
})

//criando um mini banco de dados, array de objetos [{}, {}, {}] - formato JSON

const filmes = [
    {
        id: 1,
        titulo: "Homem de Ferro 2",
        genero: "Ação",
    },
    {
        id: 2,
        titulo: "Os Vingadores",
        genero: "Ação",
    },
    {
        id: 3,
        titulo: "Capitão América: O Soldado Invernal",
        genero: "Ação",
    },
    { 
        id:4,
        titulo: "Vingadores: Era de Ultron",
        genero: "Ação",
    },
    {
        id:5,
        titulo: "Capitão América: Guerra Civil",
        genero: "Ação",
    },
    {
        id: 6,
        titulo: "Vingadores: Guerra Infinita",
        genero: "Ação",
    },
    {
        id: 7,
        titulo: "Capitão América: ULtimato",
        genero: "Ação",
    },
    {
        id: 8,
        titulo: "Viuva Negra",
        genero: "Ação",
    },
]

//criando uma rota para mostrar os filmes
app.get("/filmes", (req, res) => {
    res.json(filmes);
});

//verbo POST é usado para enviar dados do cliente para o servidor

console.log(filmes)

//- Parametros de rota
//ID vem da url. Tudo que é url é texto (string)

app.get("/filmes/:id", (req, res) => {

    const idQueFoiPegoNaURL = Number(req.params.id); 
    //pega id da url e converte para número
    
    const filmeEncontrado = filmes.find((filme) => filme.id === idQueFoiPegoNaURL);
    // encontra o filme com o id que foi pego na url

    //retorne em formato JSON
    res.json(filmeEncontrado);
})

// ---cadastrando um novo filme
app.post("/filmes", (req, res) => {
   const novoFilme = {
    id: filmes.length + 1, //gerar um id automático

    titulo: req.body.titulo, //pega o título do corpo da requisição
    genero: req.body.genero, //pega o gênero do corpo da requisição
    };
filmes.push(novoFilme);
//res.send(novoFilme);

res.send(`Filme ${novoFilme.titulo} cadastrado com sucesso!`);

});

//---Postman (ferramenta para testes(requisições HTTP, simula front))