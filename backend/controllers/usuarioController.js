const bcrypt = require("bcrypt");

const {
  obtenerUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
} = require("../models/usuarioModel");

const getUsuarios = (req, res) => {
  obtenerUsuarios((error, resultados) => {
    if (error) {
      return res.status(500).json(error);
    }

    res.json(resultados);
  });
};

const postUsuario = async (req, res) => {
  const { nombre, telefono, email, password, rol } = req.body;

  const passwordEncriptada = await bcrypt.hash(password, 10);

  const nuevoUsuario = {
    nombre,
    telefono,
    email,
    password: passwordEncriptada,
    rol,
  };

  crearUsuario(nuevoUsuario, (error) => {
    if (error) {
      return res.status(500).json(error);
    }

    res.status(201).json({
      mensaje: "Usuario registrado correctamente",
    });
  });
};

const putUsuario = async (req, res) => {
  const { nombre, telefono, email, password, rol } = req.body;

  const passwordEncriptada = await bcrypt.hash(password, 10);

  const usuarioActualizado = {
    nombre,
    telefono,
    email,
    password: passwordEncriptada,
    rol,
  };

  actualizarUsuario(req.params.id, usuarioActualizado, (error) => {
    if (error) {
      return res.status(500).json(error);
    }

    res.json({
      mensaje: "Usuario actualizado correctamente",
    });
  });
};

const deleteUsuario = (req, res) => {
  eliminarUsuario(req.params.id, (error) => {
    if (error) {
      return res.status(500).json(error);
    }

    res.json({
      mensaje: "Usuario eliminado correctamente",
    });
  });
};

module.exports = {
  getUsuarios,
  postUsuario,
  putUsuario,
  deleteUsuario,
};