const conexion = require("../config/database");

const crearUsuario = (usuario, callback) => {
    const sql = `
        INSERT INTO usuarios
        (nombre, telefono, email, password, rol)
        VALUES (?, ?, ?, ?, ?)
    `;

    conexion.query(sql, [
        usuario.nombre,
        usuario.telefono,
        usuario.email,
        usuario.password,
        usuario.rol
    ], callback);
};

const buscarUsuarioPorEmail = (email, callback) => {
    const sql = "SELECT * FROM usuarios WHERE email = ?";

    conexion.query(sql, [email], callback);
};

module.exports = {
    crearUsuario,
    buscarUsuarioPorEmail
};