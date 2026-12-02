<<<<<<< HEAD
=======
// CONTROLLER: recebe da rota, chama o service e devolve a resposta.

>>>>>>> 06207be0a03751c1e745d41ed71eb9c67fca379b
const tarefaService = require("../services/tarefaService");

async function listar(req, res) {
  const tarefas = await tarefaService.listarTarefas(req.query);
  res.status(200).json(tarefas);
}

async function buscarPorId(req, res) {
  const tarefa = await tarefaService.buscarTarefaPorId(req.params.id);
  if (!tarefa) {
    res.status(404).json({ erro: "Tarefa nao encontrada" });
    return;
  }
  res.status(200).json(tarefa);
}

async function criar(req, res) {
  const erro = tarefaService.validarTarefa(req.body, true);
  if (erro) {
    res.status(400).json({ erro: erro });
    return;
  }

  const novaTarefa = await tarefaService.criarTarefa(req.body);
  res.status(201).json(novaTarefa);
}

async function atualizar(req, res) {
  const erro = tarefaService.validarTarefa(req.body, true);
  if (erro) {
    res.status(400).json({ erro: erro });
    return;
  }

<<<<<<< HEAD
  const tarefaAtualizada = await tarefaService.atualizarTarefa(
    req.params.id,
    req.body
  );
  if (!tarefaAtualizada) {
    res.status(404).json({ erro: "Tarefa nao encontrada" });
    return;
  }
  res.status(200).json(tarefaAtualizada);
=======
  const tarefa = await tarefaService.atualizarTarefa(req.params.id, req.body);
  if (!tarefa) {
    res.status(404).json({ erro: "Tarefa nao encontrada" });
    return;
  }
  res.status(200).json(tarefa);
>>>>>>> 06207be0a03751c1e745d41ed71eb9c67fca379b
}

async function atualizarParcial(req, res) {
  const erro = tarefaService.validarTarefa(req.body, false);
  if (erro) {
    res.status(400).json({ erro: erro });
    return;
  }

<<<<<<< HEAD
  const tarefaAtualizada = await tarefaService.atualizarParcialTarefa(
    req.params.id,
    req.body
  );
  if (!tarefaAtualizada) {
    res.status(404).json({ erro: "Tarefa nao encontrada" });
    return;
  }
  res.status(200).json(tarefaAtualizada);
}

async function deletar(req, res) {
  const apagou = await tarefaService.deletarTarefa(req.params.id);
  if (!apagou) {
=======
  const tarefa = await tarefaService.atualizarParcialTarefa(
    req.params.id,
    req.body,
  );
  if (!tarefa) {
    res.status(404).json({ erro: "Tarefa nao encontrada" });
    return;
  }
  res.status(200).json(tarefa);
}

async function deletar(req, res) {
  const deletado = await tarefaService.deletarTarefa(req.params.id);
  if (!deletado) {
>>>>>>> 06207be0a03751c1e745d41ed71eb9c67fca379b
    res.status(404).json({ erro: "Tarefa nao encontrada" });
    return;
  }
  res.status(204).send();
}

<<<<<<< HEAD
module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  atualizarParcial,
  deletar,
};
=======
module.exports = { listar, buscarPorId, atualizar, atualizarParcial, criar, deletar };

>>>>>>> 06207be0a03751c1e745d41ed71eb9c67fca379b
