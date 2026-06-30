const conexion = require("../config/database");

const obtenerClientes = (callback) => {
  conexion.query("SELECT * FROM clientes ORDER BY id DESC", callback);
};

const crearCliente = (cliente, callback) => {
  const sql =
    "INSERT INTO clientes (nombre, telefono, email, direccion) VALUES (?, ?, ?, ?)";

  conexion.query(
    sql,
    [cliente.nombre, cliente.telefono, cliente.email, cliente.direccion],
    callback
  );
};

const actualizarCliente = (id, cliente, callback) => {
  const sql =
    "UPDATE clientes SET nombre=?, telefono=?, email=?, direccion=? WHERE id=?";

  conexion.query(
    sql,
    [cliente.nombre, cliente.telefono, cliente.email, cliente.direccion, id],
    callback
  );
};

const eliminarCliente = (id, callback) => {
  conexion.query("DELETE FROM clientes WHERE id=?", [id], callback);
};

module.exports = {
  obtenerClientes,
  crearCliente,
  actualizarCliente,
  eliminarCliente,
};