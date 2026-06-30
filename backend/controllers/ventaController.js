const {
  obtenerVentas,
  registrarVenta,
  actualizarVenta,
  eliminarVenta,
} = require("../models/ventaModel");

const conexion = require("../config/database");

// Obtener ventas
const getVentas = (req, res) => {
  obtenerVentas((error, resultados) => {
    if (error) {
      return res.status(500).json(error);
    }

    res.json(resultados);
  });
};

// Registrar venta
const postVenta = (req, res) => {
  registrarVenta(req.body, (error) => {
    if (error) {
      return res.status(500).json(error);
    }

    conexion.query(
      "UPDATE vehiculos SET estado = 'Vendido' WHERE id = ?",
      [req.body.vehiculos_id],
      (errorUpdate) => {
        if (errorUpdate) {
          return res.status(500).json(errorUpdate);
        }

        res.status(201).json({
          mensaje: "Venta registrada correctamente",
        });
      }
    );
  });
};

// Actualizar venta
const putVenta = (req, res) => {
  const ventaId = req.params.id;
  const nuevoVehiculoId = req.body.vehiculos_id;

  // 1. Buscar cuál vehículo tenía antes esa venta
  conexion.query(
    "SELECT vehiculos_id FROM ventas WHERE id = ?",
    [ventaId],
    (errorBuscar, resultados) => {
      if (errorBuscar) {
        return res.status(500).json(errorBuscar);
      }

      if (resultados.length === 0) {
        return res.status(404).json({
          mensaje: "Venta no encontrada",
        });
      }

      const vehiculoAnteriorId = resultados[0].vehiculos_id;

      // 2. Actualizar la venta
      actualizarVenta(ventaId, req.body, (errorActualizar) => {
        if (errorActualizar) {
          return res.status(500).json(errorActualizar);
        }

        // 3. Si cambió el vehículo, liberar el anterior
        if (Number(vehiculoAnteriorId) !== Number(nuevoVehiculoId)) {
          conexion.query(
            "UPDATE vehiculos SET estado = 'Disponible' WHERE id = ?",
            [vehiculoAnteriorId],
            (errorLiberar) => {
              if (errorLiberar) {
                return res.status(500).json(errorLiberar);
              }

              // 4. Marcar el nuevo como vendido
              conexion.query(
                "UPDATE vehiculos SET estado = 'Vendido' WHERE id = ?",
                [nuevoVehiculoId],
                (errorVender) => {
                  if (errorVender) {
                    return res.status(500).json(errorVender);
                  }

                  res.json({
                    mensaje: "Venta actualizada correctamente",
                  });
                }
              );
            }
          );
        } else {
          res.json({
            mensaje: "Venta actualizada correctamente",
          });
        }
      });
    }
  );
};

// Eliminar venta
const deleteVenta = (req, res) => {
  const ventaId = req.params.id;

  // 1. Buscar el vehículo asociado a la venta
  conexion.query(
    "SELECT vehiculos_id FROM ventas WHERE id = ?",
    [ventaId],
    (errorBuscar, resultados) => {
      if (errorBuscar) {
        return res.status(500).json(errorBuscar);
      }

      if (resultados.length === 0) {
        return res.status(404).json({
          mensaje: "Venta no encontrada",
        });
      }

      const vehiculoId = resultados[0].vehiculos_id;

      // 2. Eliminar la venta
      eliminarVenta(ventaId, (errorEliminar) => {
        if (errorEliminar) {
          return res.status(500).json(errorEliminar);
        }

        // 3. Devolver el vehículo a Disponible
        conexion.query(
          "UPDATE vehiculos SET estado = 'Disponible' WHERE id = ?",
          [vehiculoId],
          (errorUpdate) => {
            if (errorUpdate) {
              return res.status(500).json(errorUpdate);
            }

            res.json({
              mensaje: "Venta eliminada correctamente",
            });
          }
        );
      });
    }
  );
};

module.exports = {
  getVentas,
  postVenta,
  putVenta,
  deleteVenta,
};