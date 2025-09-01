const express = require(`express`);
const app = express();
const PORT = 8081;

// Rota /saudacao/:nome
app.get("/saudacao/:nome", (req, res) => {
    try {
        const { nome } = req.params;
        const { hora } = req.query;

        if (!hora) {
            return res.status(400).send("O parâmetro 'hora' é obrigatório!");
        }

        const horaInt = parseInt(hora);

        if (isNaN(horaInt) || horaInt < 0 || horaInt > 23) {
            return res.status(400).send("O parâmetro 'hora' deve ser um número entre 0 e 23!");
        }

        let saudacao;

        if (horaInt >= 0 && horaInt < 12) {
            saudacao = "Bom dia";
            return res.status(200).send(`${saudacao}, ${nome}!`);
        }

        if (horaInt >= 12 && horaInt < 18) {
            saudacao = "Boa tarde";
            return res.status(200).send(`${saudacao}, ${nome}!`);
        }

        saudacao = "Boa noite";
        return res.status(200).send(`${saudacao}, ${nome}!`);

    } catch (error) {
        console.error("Erro ao gerar saudação:", error);
        res.status(500).send("Erro interno do servidor!");
    }
});

// Sempre a última linha do código
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
