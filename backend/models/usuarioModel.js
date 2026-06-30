const conexion = require("../config/database");

const obtenerUsuarios = (callback) => {
    conexion.query("SELECT * FROM usuarios ORDER BY id DESC", callback);
};

const crearUsuario = (usuario, callback) => {
  const sql = `
    INSERT INTO usuarios 
    (nombre, telefono, email, password, rol)
    VALUES (?, ?, ?, ?, ?)
  `;

  conexion.query(
    sql,
    [
      usuario.nombre,
      usuario.telefono,
      usuario.email,
      usuario.password,
      usuario.rol,
    ],
    callback
  );
};

const actualizarUsuario = (id, usuario, callback) => {
  const sql = `
    UPDATE usuarios 
    SET nombre=?, telefono=?, email=?, password=?, rol=?
    WHERE id=?
  `;

  conexion.query(
    sql,
    [
      usuario.nombre,
      usuario.telefono,
      usuario.email,
      usuario.password,
      usuario.rol,
      id,
    ],
    callback
  );
};

const eliminarUsuario = (id, callback) => {
  conexion.query("DELETE FROM usuarios WHERE id=?", [id], callback);
};

const buscarUsuarioPorEmail = (email, callback) => {
  conexion.query(
    "SELECT * FROM usuarios WHERE email = ?",
    [email],
    callback
  );
};


module.exports = {
  obtenerUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
  buscarUsuarioPorEmail,
};