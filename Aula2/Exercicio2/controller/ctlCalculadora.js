// arquivo: controller/ctlHello.js

const calcular = (req, res) =>
  (async () => {
    res.json({ status: "ok", mensagem: "Olá segundo!" });
  })();

const calcularNum = (request, res) =>
  (async () => {
    const { n1 } = request.body;
    const { n2 } = request.body;
    const { operacao } = request.body;
    if (operacao == "+") {
      res.json({ status: "ok", resultado: n1 + n2 });
    }
    if (operacao == "-") {
      res.json({ status: "ok", resultado: n1 - n2 });
    }
    if (operacao == "/") {
      res.json({ status: "ok", resultado: n1 / n2 });
    }

  })();

module.exports = {
  calcular,
  calcularNum,
};
