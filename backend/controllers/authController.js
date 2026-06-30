const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { crearUsuario, buscarUsuarioPorEmail } = require("../models/usuarioModel");

const register = async (req, res) => {
    try {
        const { nombre, telefono, email, password, rol } = req.body;

        const passwordEncriptada = await bcrypt.hash(password, 10);

        const nuevoUsuario = {
            nombre,
            telefono,
            email,
            password: passwordEncriptada,
            rol
        };

        crearUsuario(nuevoUsuario, (error) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al registrar el usuario",
                    error
                });
            }

            res.status(201).json({
                mensaje: "Usuario registrado correctamente"
            });
        });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error del servidor"
        });
    }
};

const login = (req, res) => {
    const { email, password } = req.body;

    buscarUsuarioPorEmail(email, async (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al iniciar sesión"
            });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });
        }

        const usuario = resultados[0];

        const passwordValida = await bcrypt.compare(password, usuario.password);

        if (!passwordValida) {
            return res.status(401).json({
                mensaje: "Contraseña incorrecta"
            });
        }

        const token = jwt.sign(
            {
                id: usuario.id,
                email: usuario.email,
                rol: usuario.rol
            },
            "secreto_agencia",
            { expiresIn: "2h" }
        );

        res.json({
            mensaje: "Inicio de sesión correcto",
            token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                email: usuario.email,
                rol: usuario.rol
            }
        });
    });
};

module.exports = {
    register,
    login
};