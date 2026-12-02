const express = require("express");
const tarefaRoutes = require("./tarefaRoutes");
const categoriaRoutes = require("./categoriasRoutes");

const router = express.Router();

router.use("/tarefas", tarefaRoutes);
router.use("/categorias", categoriaRoutes);

module.exports = router;
