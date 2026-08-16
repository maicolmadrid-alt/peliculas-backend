const Productora = require('../models/Productora');
const verificarUsoEnMedia = require('../helpers/verificarUsoEnMedia');

const listarProductoras = async (req, res, next) => {
  try {
    const productoras = await Productora.find().sort({ fechaCreacion: -1 });

    res.status(200).json({
      ok: true,
      total: productoras.length,
      data: productoras
    });
  } catch (error) {
    next(error);
  }
};

const obtenerProductoraPorId = async (req, res, next) => {
  try {
    const productora = await Productora.findById(req.params.id);

    if (!productora) {
      return res.status(404).json({
        ok: false,
        message: 'Productora no encontrada'
      });
    }

    res.status(200).json({
      ok: true,
      data: productora
    });
  } catch (error) {
    next(error);
  }
};

const crearProductora = async (req, res, next) => {
  try {
    const productora = await Productora.create({
      nombre: req.body.nombre,
      estado: req.body.estado,
      slogan: req.body.slogan,
      descripcion: req.body.descripcion
    });

    res.status(201).json({
      ok: true,
      message: 'Productora creada correctamente',
      data: productora
    });
  } catch (error) {
    next(error);
  }
};

const actualizarProductora = async (req, res, next) => {
  try {
    const productora = await Productora.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!productora) {
      return res.status(404).json({
        ok: false,
        message: 'Productora no encontrada'
      });
    }

    res.status(200).json({
      ok: true,
      message: 'Productora actualizada correctamente',
      data: productora
    });
  } catch (error) {
    next(error);
  }
};

const eliminarProductora = async (req, res, next) => {
  try {
    const productora = await Productora.findById(req.params.id);

    if (!productora) {
      return res.status(404).json({
        ok: false,
        message: 'Productora no encontrada'
      });
    }

    const estaEnUso = await verificarUsoEnMedia(
      'productora',
      req.params.id
    );

    if (estaEnUso) {
      return res.status(409).json({
        ok: false,
        message:
          'No se puede eliminar la productora porque está asociada a una producción'
      });
    }

    await productora.deleteOne();

    res.status(200).json({
      ok: true,
      message: 'Productora eliminada correctamente'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listarProductoras,
  obtenerProductoraPorId,
  crearProductora,
  actualizarProductora,
  eliminarProductora
};