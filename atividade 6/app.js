const express = require(`express`);
const app = express();
const PORT = 8081;

// Rota /imc
app.get("/imc", (req, res) => {
    try {
        const { peso, altura } = req.query;

        if (!peso || !altura) {
            return res.status(400).send("Parâmetros obrigatórios: peso e altura");
        }

        const pesoNum = parseFloat(peso);
        const alturaNum = parseFloat(altura);

        if (isNaN(pesoNum) || isNaN(alturaNum) || alturaNum <= 0) {
            return res.status(400).send("Parâmetros inválidos! Informe peso e altura como números válidos (altura > 0).");
        }

        const imc = pesoNum / (alturaNum * alturaNum);
        let classificacao;

        if (imc < 18.5) {
            classificacao = "Baixo peso";
            return res.status(200).send(`IMC: ${imc.toFixed(2)} - ${classificacao}`);
        }

        if (imc >= 18.5 && imc < 25) {
            classificacao = "Peso normal";
            return res.status(200).send(`IMC: ${imc.toFixed(2)} - ${classificacao}`);
        }

        if (imc >= 25 && imc < 30) {
            classificacao = "Sobrepeso";
            return res.status(200).send(`IMC: ${imc.toFixed(2)} - ${classificacao}`);
        }

        classificacao = "Obesidade";
        return res.status(200).send(`IMC: ${imc.toFixed(2)} - ${classificacao}`);

    } catch (error) {
        console.error("Erro ao calcular IMC:", error);
        res.status(500).send("Erro interno do servidor!");
    }
});

// Sempre a última linha do código
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
