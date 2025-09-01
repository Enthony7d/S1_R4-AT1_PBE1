const express = require(`express`);
const app = express();
const PORT = 8081;

// Rota de soma
app.get("/soma/:numUm/:numDois", (req, res) => {
    try {
        const { numUm, numDois } = req.params;

        const resultado = parseFloat(numUm) + parseFloat(numDois);
        res.status(200).send(`Resultado da soma: ${resultado}`);
    } catch (error) {
        console.error(`Erro na soma: ${error}`);
        res.status(500).send("Erro ao processar a requisição!");
    }
});

// Rota de subtração
app.get("/subtracao/:numUm/:numDois", (req, res) => {
    try {
        const { numUm, numDois } = req.params;

        const resultado = parseFloat(numUm) - parseFloat(numDois);
        res.status(200).send(`Resultado da subtração: ${resultado}`);
    } catch (error) {
        console.error(`Erro na subtração: ${error}`);
        res.status(500).send("Erro ao processar a requisição!");
    }
});

// Rota de multiplicação
app.get("/multiplicacao/:numUm/:numDois", (req, res) => {
    try {
        const { numUm, numDois } = req.params;

        const resultado = parseFloat(numUm) * parseFloat(numDois);
        res.status(200).send(`Resultado da multiplicação: ${resultado}`);
    } catch (error) {
        console.error(`Erro na multiplicação: ${error}`);
        res.status(500).send("Erro ao processar a requisição!");
    }
});

// Rota de divisão
app.get("/divisao/:numUm/:numDois", (req, res) => {
    try {
        const { numUm, numDois } = req.params;

        if (parseFloat(numDois) === 0) {
            return res.status(400).send("Erro: não é possível dividir por zero!");
        }

        const resultado = parseFloat(numUm) / parseFloat(numDois);
        res.status(200).send(`Resultado da divisão: ${resultado}`);
    } catch (error) {
        console.error(`Erro na divisão: ${error}`);
        res.status(500).send("Erro ao processar a requisição!");
    }
});

// Sempre a última linha do código
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});


