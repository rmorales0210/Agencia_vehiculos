const db = require("../config/database");

// Obtener todas las ventas
const obtenerVentas = (callback) => {
  const sql = `
    SELECT
      v.id,
      v.fecha,
      v.precio_venta,
      v.metodo_pago,
      v.clientes_id,
      v.vehiculos_id,
      v.usuarios_id,
      c.nombre AS cliente,
      CONCAT(ve.marca, ' ', ve.modelo) AS vehiculo,
      u.nombre AS usuario
    FROM ventas v
    INNER JOIN clientes c ON v.clientes_id = c.id
    INNER JOIN vehiculos ve ON v.vehiculos_id = ve.id
    INNER JOIN usuarios u ON v.usuarios_id = u.id
    ORDER BY v.fecha DESC
  `;

  db.query(sql, callback);
};

// Registrar venta
const registrarVenta = (venta, callback) => {
  const sql = `
    INSERT INTO ventas
    (fecha, precio_venta, metodo_pago, clientes_id, usuarios_id, vehiculos_id)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      venta.fecha,
      venta.precio_venta,
      venta.metodo_pago,
      venta.clientes_id,
      venta.usuarios_id,
      venta.vehiculos_id,
    ],
    callback
  );
};

// Actualizar venta
const actualizarVenta = (id, venta, callback) => {
  const sql = `
    UPDATE ventas
    SET
      fecha = ?,
      precio_venta = ?,
      metodo_pago = ?,
      clientes_id = ?,
      usuarios_id = ?,
      vehiculos_id = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [
      venta.fecha,
      venta.precio_venta,
      venta.metodo_pago,
      venta.clientes_id,
      venta.usuarios_id,
      venta.vehiculos_id,
      id,
    ],
    callback
  );
};

// Eliminar venta
const eliminarVenta = (id, callback) => {
  db.query(
    "DELETE FROM ventas WHERE id = ?",
    [id],
    callback
  );
};

module.exports = {
  obtenerVentas,
  registrarVenta,
  actualizarVenta,
  eliminarVenta,
};