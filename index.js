const express = require('express');
const app = express();
app.use(express.json());

const jogos = [
    { id: 1, titulo: "Jogão", genero: "Comédia", anoLancamento: 2021, plataforma: "Xbox" },
    { id: 2, titulo: "The new baby's", genero: "RPG", anoLancamento: 2019, plataforma: "PlayStation" },
    { id: 3, titulo: "Vanpire", genero: "Horror", anoLancamento: 2018, plataforma: "Microsoft Store" },
    { id: 4, titulo: "Fire in the house", genero: "Terror", anoLancamento: 2014, plataforma: "Mobile" },
    { id: 5, titulo: "Fortune fairy", genero: "Ficção", anoLancamento: 2022, plataforma: "PC" },
    { id: 6, titulo: "Princess moster", genero: "Suspense", anoLancamento: 2011, plataforma: "PlayStation 5" }
];

app.get('/', (req, res) => {
    res.send("API está funcionando!");
});

app.get('/jogos', (req, res) => {
    res.json(jogos);
});

app.get('/jogos/:id', (req, res) => {
    const id_ = Number(req.params.id);

    if(isNaN(id_)) {
        return res.status(400).json({ erro: "ID inválido. O ID deve ser numérico." })
    }

    const id_Jogos = jogos.find( j => j.id === id_);
    if(!id_Jogos) {
        return res.status(404).json({ erro: "ID não encontrado." })
    }

    res.json(id_Jogos);
});

app.get('/jogos/genero/:genero', (req, res) => {
    const genero_ = req.params.genero.toLowerCase();
    const genero_Jogos = jogos.filter( g => g.genero.toLowerCase().includes(genero_))
    if(genero_Jogos.length === 0) {
        return res.status(404).json({ erro: "Gênero não encontrado." })
    }

    res.json(genero_Jogos);
});

app.get('/jogos/plataforma/:plataforma', (req, res) => {
    const plataforma_ = req.params.plataforma.toLowerCase();
    const plataforma_Jogos = jogos.filter( p => p.plataforma.toLowerCase().includes(plataforma_));
    if(plataforma_Jogos.length === 0) {
        return res.status(404).json({ erro: "Plataforma não encontrata" })
    }
    res.json(plataforma_Jogos);
});

const PORT = process.env.PORT || 9000;
app.listen(PORT, () => {
    const data = new Date();
    console.log(`O servidor está rodando na PORTA: ${PORT} - ` + data);
})

