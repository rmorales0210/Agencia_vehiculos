// Importar librerías
const express = require("express");
const cors = require("cors");
const usuarioRoutes = require("./routes/usuarioRoutes");
require("dotenv").config();

// Crear aplicación
const app = express();

// Base de datos
require("./config/database");

// Importar rutas
const authRoutes = require("./routes/authRoutes");
const clienteRoutes = require("./routes/clienteRoutes");
const vehiculoRoutes = require("./routes/vehiculoRoutes");
const ventaRoutes = require("./routes/ventaRoutes");

// Configuración
app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/auth", authRoutes);
app.use("/api/clientes", clienteRoutes);
app.use("/api/vehiculos", vehiculoRoutes);
app.use("/api/ventas", ventaRoutes);
app.use("/api/usuarios", usuarioRoutes);

// Ruta principal
app.get("/", (req, res) => {
    res.json({
        mensaje: "🚗 API Agencia de Vehículos funcionando correctamente"
    });
});

// Puerto
const PORT = process.env.PORT || 4000;

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});