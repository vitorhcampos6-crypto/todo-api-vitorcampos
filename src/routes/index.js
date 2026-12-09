const express = require("express");
const tarefaRoutes = require("./tarefaRoutes");
const categoriaRoutes = require("./categoriasRoutes");


const router = express.Router();

router.use("/tarefas", tarefaRoutes);
router.use("/categorias", categoriaRoutes);

// Sprint 2: a rota de /categorias entra aqui.


module.exports = router;
