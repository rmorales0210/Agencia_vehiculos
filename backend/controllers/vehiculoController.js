const {
    obtenerVehiculos,
    crearVehiculo,
    actualizarVehiculo,
    eliminarVehiculo
} = require("../models/vehiculoModel");

// Obtener todos los vehículos
const getVehiculos = (req, res) => {
    obtenerVehiculos((error, resultados) => {
        if (error) {
            return res.status(500).json(error);
        }

        res.json(resultados);
    });
};

// Crear vehículo
const postVehiculo = (req, res) => {
    crearVehiculo(req.body, (error) => {
        if (error) {
            return res.status(500).json(error);
        }

        res.status(201).json({
            mensaje: "Vehículo registrado correctamente"
        });
    });
};

// Actualizar vehículo
const putVehiculo = (req, res) => {
    actualizarVehiculo(req.params.id, req.body, (error) => {
        if (error) {
            return res.status(500).json(error);
        }

        res.json({
            mensaje: "Vehículo actualizado correctamente"
        });
    });
};

// Eliminar vehículo
const deleteVehiculo = (req, res) => {
    eliminarVehiculo(req.params.id, (error) => {
        if (error) {
            return res.status(500).json(error);
        }

        res.json({
            mensaje: "Vehículo eliminado correctamente"
        });
    });
};

module.exports = {
    getVehiculos,
    postVehiculo,
    putVehiculo,
    deleteVehiculo
};