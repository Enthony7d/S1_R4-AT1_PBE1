const express = require(`express`);
const app = express();
const PORT = 8081;

// Rota /ano/:ano
app.get("/ano/:ano", (req, res) => {
    try {
        const { ano } = req.params;
        const anoInt = parseInt(ano);

        if (isNaN(anoInt)) {
            return res.status(400).send("O parâmetro deve ser um número válido!");
        }

        const ehBissexto = (anoInt % 4 === 0 && anoInt % 100 !== 0) || (anoInt % 400 === 0);

        if (ehBissexto) {
            return res.status(200).send(`O ano ${anoInt} é bissexto ✅`);
        }
        
        // se não cair no if, cai aqui automaticamente
        return res.status(200).send(`O ano ${anoInt} NÃO é bissexto ❌`);

    } catch (error) {
        console.error("Erro ao verificar ano:", error);
        res.status(500).send("Erro interno do servidor!");
    }
});

// Sempre a última linha do código
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
