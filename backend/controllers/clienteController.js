const {
    obtenerClientes,
    crearCliente,
    actualizarCliente,
    eliminarCliente
} = require("../models/clienteModel");

// Obtener todos los clientes
const getClientes = (req, res) => {
    obtenerClientes((error, resultados) => {
        if (error) {
            return res.status(500).json(error);
        }

        res.json(resultados);
    });
};

// Crear cliente
const postCliente = (req, res) => {
    crearCliente(req.body, (error) => {
        if (error) {
            return res.status(500).json(error);
        }

        res.status(201).json({
            mensaje: "Cliente registrado correctamente"
        });
    });
};

// Actualizar cliente
const putCliente = (req, res) => {
    actualizarCliente(req.params.id, req.body, (error) => {
        if (error) {
            return res.status(500).json(error);
        }

        res.json({
            mensaje: "Cliente actualizado correctamente"
        });
    });
};

// Eliminar cliente
const deleteCliente = (req, res) => {
    eliminarCliente(req.params.id, (error) => {
        if (error) {
            return res.status(500).json(error);
        }

        res.json({
            mensaje: "Cliente eliminado correctamente"
        });
    });
};

module.exports = {
    getClientes,
    postCliente,
    putCliente,
    deleteCliente
};