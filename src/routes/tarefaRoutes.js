<<<<<<< HEAD
=======
// ROTA: recebe a requisicao HTTP e chama o controller.

>>>>>>> 06207be0a03751c1e745d41ed71eb9c67fca379b
const express = require("express");
const tarefaController = require("../controllers/tarefaController");
const validarId = require("../middlewares/validarId");

const router = express.Router();

<<<<<<< HEAD
=======
// As rotas de /tarefas entram aqui. Exemplo:
>>>>>>> 06207be0a03751c1e745d41ed71eb9c67fca379b
router.get("/", tarefaController.listar);
router.get("/:id", validarId, tarefaController.buscarPorId);
router.post("/", tarefaController.criar);
router.put("/:id", validarId, tarefaController.atualizar);
router.patch("/:id", validarId, tarefaController.atualizarParcial);
<<<<<<< HEAD
router.delete("/:id", validarId, tarefaController.deletar);
=======
router.delete("/:id", validarId, tarefaController.deletar); 
>>>>>>> 06207be0a03751c1e745d41ed71eb9c67fca379b

module.exports = router;
