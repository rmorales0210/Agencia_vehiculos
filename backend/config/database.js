const mysql = require("mysql2");

const conexion = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "mydb",
    port: 3307
});

conexion.connect((error) => {
    if (error) {
        console.log("❌ Error al conectar la base de datos");
        console.log(error);
    } else {
        console.log("✅ Base de datos conectada correctamente");
    }
});

module.exports = conexion;