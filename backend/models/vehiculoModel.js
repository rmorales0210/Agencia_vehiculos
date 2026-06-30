const conexion = require("../config/database");

const obtenerVehiculos = (callback) => {
    conexion.query("SELECT * FROM vehiculos ORDER BY id DESC", callback);
};

const crearVehiculo = (vehiculo, callback) => {
    const sql = `
        INSERT INTO vehiculos
        (tipo, marca, modelo, anio, color, precio, estado)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    conexion.query(sql, [
        vehiculo.tipo,
        vehiculo.marca,
        vehiculo.modelo,
        vehiculo.anio,
        vehiculo.color,
        vehiculo.precio,
        vehiculo.estado
    ], callback);
};

const actualizarVehiculo = (id, vehiculo, callback) => {
    const sql = `
        UPDATE vehiculos
        SET tipo=?, marca=?, modelo=?, anio=?, color=?, precio=?, estado=?
        WHERE id=?
    `;

    conexion.query(sql, [
        vehiculo.tipo,
        vehiculo.marca,
        vehiculo.modelo,
        vehiculo.anio,
        vehiculo.color,
        vehiculo.precio,
        vehiculo.estado,
        id
    ], callback);
};

const eliminarVehiculo = (id, callback) => {
    conexion.query("DELETE FROM vehiculos WHERE id=?", [id], callback);
};

module.exports = {
    obtenerVehiculos,
    crearVehiculo,
    actualizarVehiculo,
    eliminarVehiculo
};