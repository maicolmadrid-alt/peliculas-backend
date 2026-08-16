const Genero = require('../models/Genero');
const verificarUsoEnMedia = require('../helpers/verificarUsoEnMedia');

const listarGeneros = async (req, res, next) => {
  try {
    const generos = await Genero.find().sort({ fechaCreacion: -1 });

    res.status(200).json({
      ok: true,
      total: generos.length,
      data: generos
    });
  } catch (error) {
    next(error);
  }
};

const obtenerGeneroPorId = async (req, res, next) => {
  try {
    const genero = await Genero.findById(req.params.id);

    if (!genero) {
      return res.status(404).json({
        ok: false,
        message: 'Género no encontrado'
      });
    }

    res.status(200).json({
      ok: true,
      data: genero
    });
  } catch (error) {
    next(error);
  }
};

const crearGenero = async (req, res, next) => {
  try {
    const genero = await Genero.create({
      nombre: req.body.nombre,
      estado: req.body.estado,
      descripcion: req.body.descripcion
    });

    res.status(201).json({
      ok: true,
      message: 'Género creado correctamente',
      data: genero
    });
  } catch (error) {
    next(error);
  }
};

const actualizarGenero = async (req, res, next) => {
  try {
    const genero = await Genero.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!genero) {
      return res.status(404).json({
        ok: false,
        message: 'Género no encontrado'
      });
    }

    res.status(200).json({
      ok: true,
      message: 'Género actualizado correctamente',
      data: genero
    });
  } catch (error) {
    next(error);
  }
};

const eliminarGenero = async (req, res, next) => {
  try {
    const genero = await Genero.findById(req.params.id);

    if (!genero) {
      return res.status(404).json({
        ok: false,
        message: 'Género no encontrado'
      });
    }

    const estaEnUso = await verificarUsoEnMedia(
      'genero',
      req.params.id
    );

    if (estaEnUso) {
      return res.status(409).json({
        ok: false,
        message:
          'No se puede eliminar el género porque está asociado a una producción'
      });
    }

    await genero.deleteOne();

    res.status(200).json({
      ok: true,
      message: 'Género eliminado correctamente'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listarGeneros,
  obtenerGeneroPorId,
  crearGenero,
  actualizarGenero,
  eliminarGenero
};