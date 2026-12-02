const express = require("express");
const tarefaRoutes = require("./tarefaRoutes");
<<<<<<< HEAD
const categoriaRoutes = require("./categoriasRoutes");
=======
>>>>>>> 06207be0a03751c1e745d41ed71eb9c67fca379b

const router = express.Router();

router.use("/tarefas", tarefaRoutes);
<<<<<<< HEAD
router.use("/categorias", categoriaRoutes);
=======
// Sprint 2: a rota de /categorias entra aqui.
>>>>>>> 06207be0a03751c1e745d41ed71eb9c67fca379b

module.exports = router;
