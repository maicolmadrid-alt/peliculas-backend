const Director = require('../models/Director');
const verificarUsoEnMedia = require('../helpers/verificarUsoEnMedia');

const listarDirectores = async (req, res, next) => {
  try {
    const directores = await Director.find().sort({ fechaCreacion: -1 });

    res.status(200).json({
      ok: true,
      total: directores.length,
      data: directores
    });
  } catch (error) {
    next(error);
  }
};

const obtenerDirectorPorId = async (req, res, next) => {
  try {
    const director = await Director.findById(req.params.id);

    if (!director) {
      return res.status(404).json({
        ok: false,
        message: 'Director no encontrado'
      });
    }

    res.status(200).json({
      ok: true,
      data: director
    });
  } catch (error) {
    next(error);
  }
};

const crearDirector = async (req, res, next) => {
  try {
    const director = await Director.create({
      nombres: req.body.nombres,
      estado: req.body.estado
    });

    res.status(201).json({
      ok: true,
      message: 'Director creado correctamente',
      data: director
    });
  } catch (error) {
    next(error);
  }
};

const actualizarDirector = async (req, res, next) => {
  try {
    const director = await Director.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!director) {
      return res.status(404).json({
        ok: false,
        message: 'Director no encontrado'
      });
    }

    res.status(200).json({
      ok: true,
      message: 'Director actualizado correctamente',
      data: director
    });
  } catch (error) {
    next(error);
  }
};

const eliminarDirector = async (req, res, next) => {
  try {
    const director = await Director.findById(req.params.id);

    if (!director) {
      return res.status(404).json({
        ok: false,
        message: 'Director no encontrado'
      });
    }

    const estaEnUso = await verificarUsoEnMedia(
      'director',
      req.params.id
    );

    if (estaEnUso) {
      return res.status(409).json({
        ok: false,
        message:
          'No se puede eliminar el director porque está asociado a una producción'
      });
    }

    await director.deleteOne();

    res.status(200).json({
      ok: true,
      message: 'Director eliminado correctamente'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listarDirectores,
  obtenerDirectorPorId,
  crearDirector,
  actualizarDirector,
  eliminarDirector
};