const express = require("express");
const router = express.Router();

const {
    getVehiculos,
    postVehiculo,
    putVehiculo,
    deleteVehiculo
} = require("../controllers/vehiculoController");

router.get("/", getVehiculos);
router.post("/", postVehiculo);
router.put("/:id", putVehiculo);
router.delete("/:id", deleteVehiculo);

module.exports = router;