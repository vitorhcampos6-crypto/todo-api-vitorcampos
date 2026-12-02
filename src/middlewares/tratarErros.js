<<<<<<< HEAD
function tratarErros(err, req, res, next) {
  console.log("ERRO:", err.code, err.message);

  if (err.type === "entity.parse.failed") {
    res.status(400).json({ erro: "O JSON enviado esta mal escrito" });
    return;
  }

  if (err.code === "ER_NO_REFERENCED_ROW_2") {
    res.status(400).json({ erro: "A categoria informada nao existe" });
    return;
  }

  if (err.code === "ER_ROW_IS_REFERENCED_2") {
    res.status(409).json({ erro: "A categoria tem tarefas e nao pode ser apagada" });
    return;
  }
=======
// Recebe qualquer erro que aconteceu numa rota e escolhe o status certo.
// O codigo do erro aparece no terminal: e por ele que o "if" decide.

function tratarErros(err, req, res, next) {
  console.log("ERRO:", err.code, err.message);

  // Sprint 2: os "if" dos erros do banco entram aqui, ANTES do 500.
>>>>>>> 06207be0a03751c1e745d41ed71eb9c67fca379b

  res.status(500).json({ erro: "Erro interno no servidor" });
}

module.exports = tratarErros;
