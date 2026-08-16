const Tipo = require('../models/Tipo');
const verificarUsoEnMedia = require('../helpers/verificarUsoEnMedia');

const listarTipos = async (req, res, next) => {
  try {
    const tipos = await Tipo.find().sort({ fechaCreacion: -1 });

    res.status(200).json({
      ok: true,
      total: tipos.length,
      data: tipos
    });
  } catch (error) {
    next(error);
  }
};

const obtenerTipoPorId = async (req, res, next) => {
  try {
    const tipo = await Tipo.findById(req.params.id);

    if (!tipo) {
      return res.status(404).json({
        ok: false,
        message: 'Tipo no encontrado'
      });
    }

    res.status(200).json({
      ok: true,
      data: tipo
    });
  } catch (error) {
    next(error);
  }
};

const crearTipo = async (req, res, next) => {
  try {
    const tipo = await Tipo.create({
      nombre: req.body.nombre,
      descripcion: req.body.descripcion
    });

    res.status(201).json({
      ok: true,
      message: 'Tipo creado correctamente',
      data: tipo
    });
  } catch (error) {
    next(error);
  }
};

const actualizarTipo = async (req, res, next) => {
  try {
    const tipo = await Tipo.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        returnDocument: 'after',
        runValidators: true
      }
    );

    if (!tipo) {
      return res.status(404).json({
        ok: false,
        message: 'Tipo no encontrado'
      });
    }

    res.status(200).json({
      ok: true,
      message: 'Tipo actualizado correctamente',
      data: tipo
    });
  } catch (error) {
    next(error);
  }
};

const eliminarTipo = async (req, res, next) => {
  try {
    const tipo = await Tipo.findById(req.params.id);

    if (!tipo) {
      return res.status(404).json({
        ok: false,
        message: 'Tipo no encontrado'
      });
    }

    const estaEnUso = await verificarUsoEnMedia(
      'tipo',
      req.params.id
    );

    if (estaEnUso) {
      return res.status(409).json({
        ok: false,
        message:
          'No se puede eliminar el tipo porque está asociado a una producción'
      });
    }

    await tipo.deleteOne();

    res.status(200).json({
      ok: true,
      message: 'Tipo eliminado correctamente'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listarTipos,
  obtenerTipoPorId,
  crearTipo,
  actualizarTipo,
  eliminarTipo
};