const express = require(`express`);
const app = express();
const PORT = 8081;

// Rota /operacao/:tipo
app.get("/operacao/:tipo", (req, res) => {
    try {
        const { tipo } = req.params; // operação (soma, subtracao, multiplicacao, divisao)
        const { numUm, numDois } = req.query; // números passados via query

        // Validações
        if (!numUm || !numDois) {
            return res.status(400).send("Parâmetros obrigatórios: numUm e numDois");
        }

        const numero1 = parseFloat(numUm);
        const numero2 = parseFloat(numDois);

        if (isNaN(numero1) || isNaN(numero2)) {
            return res.status(400).send("numUm e numDois devem ser números válidos!");
        }

        let resultado;

        switch (tipo) {
            case "soma":
                resultado = numero1 + numero2;
                break;
            case "subtracao":
                resultado = numero1 - numero2;
                break;
            case "multiplicacao":
                resultado = numero1 * numero2;
                break;
            case "divisao":
                if (numero2 === 0) {
                    return res.status(400).send("Erro: divisão por zero não é permitida!");
                }
                resultado = numero1 / numero2;
                break;
            default:
                return res.status(400).send("Operação inválida! Use: soma, subtracao, multiplicacao ou divisao.");
        }

        res.status(200).send(`Resultado: ${resultado}`);

    } catch (error) {
        console.error("Erro ao processar a operação:", error);
        res.status(500).send("Erro interno do servidor!");
    }
});

// Sempre a última linha do código
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
