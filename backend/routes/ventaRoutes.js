const express = require("express");
const router = express.Router();

const {
  getVentas,
  postVenta,
  putVenta,
  deleteVenta,
} = require("../controllers/ventaController");

router.get("/", getVentas);
router.post("/", postVenta);
router.put("/:id", putVenta);
router.delete("/:id", deleteVenta);

module.exports = router;