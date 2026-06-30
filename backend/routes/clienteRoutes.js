const express = require("express");
const router = express.Router();

const {
    getClientes,
    postCliente,
    putCliente,
    deleteCliente
} = require("../controllers/clienteController");

router.get("/", getClientes);
router.post("/", postCliente);
router.put("/:id", putCliente);
router.delete("/:id", deleteCliente);

module.exports = router;