const Media = require('../models/Media');
const validarReferenciasMedia = require('../helpers/validarReferenciasMedia');

const populateMedia = [
  {
    path: 'genero',
    select: 'nombre estado descripcion'
  },
  {
    path: 'director',
    select: 'nombres estado'
  },
  {
    path: 'productora',
    select: 'nombre estado slogan descripcion'
  },
  {
    path: 'tipo',
    select: 'nombre descripcion'
  }
];

const listarMedia = async (req, res, next) => {
  try {
    const producciones = await Media.find()
      .populate(populateMedia)
      .sort({ fechaCreacion: -1 });

    res.status(200).json({
      ok: true,
      total: producciones.length,
      data: producciones
    });
  } catch (error) {
    next(error);
  }
};

const obtenerMediaPorId = async (req, res, next) => {
  try {
    const produccion = await Media.findById(req.params.id)
      .populate(populateMedia);

    if (!produccion) {
      return res.status(404).json({
        ok: false,
        message: 'Producción no encontrada'
      });
    }

    res.status(200).json({
      ok: true,
      data: produccion
    });
  } catch (error) {
    next(error);
  }
};

const crearMedia = async (req, res, next) => {
  try {
    const errorReferencia = await validarReferenciasMedia({
      genero: req.body.genero,
      director: req.body.director,
      productora: req.body.productora,
      tipo: req.body.tipo
    });

    if (errorReferencia) {
      return res.status(errorReferencia.status).json({
        ok: false,
        message: errorReferencia.message
      });
    }

    const produccion = await Media.create({
      serial: req.body.serial,
      titulo: req.body.titulo,
      sinopsis: req.body.sinopsis,
      url: req.body.url,
      imagen: req.body.imagen,
      anioEstreno: req.body.anioEstreno,
      genero: req.body.genero,
      director: req.body.director,
      productora: req.body.productora,
      tipo: req.body.tipo
    });

    const produccionCompleta = await Media.findById(produccion._id)
      .populate(populateMedia);

    res.status(201).json({
      ok: true,
      message: 'Producción creada correctamente',
      data: produccionCompleta
    });
  } catch (error) {
    next(error);
  }
};

const actualizarMedia = async (req, res, next) => {
  try {
    const produccionExistente = await Media.findById(req.params.id);

    if (!produccionExistente) {
      return res.status(404).json({
        ok: false,
        message: 'Producción no encontrada'
      });
    }

    const errorReferencia = await validarReferenciasMedia({
      genero: req.body.genero,
      director: req.body.director,
      productora: req.body.productora,
      tipo: req.body.tipo
    });

    if (errorReferencia) {
      return res.status(errorReferencia.status).json({
        ok: false,
        message: errorReferencia.message
      });
    }

    const camposPermitidos = [
      'serial',
      'titulo',
      'sinopsis',
      'url',
      'imagen',
      'anioEstreno',
      'genero',
      'director',
      'productora',
      'tipo'
    ];

    const cambios = {};

    camposPermitidos.forEach((campo) => {
      if (Object.prototype.hasOwnProperty.call(req.body, campo)) {
        cambios[campo] = req.body[campo];
      }
    });

    const produccion = await Media.findByIdAndUpdate(
      req.params.id,
      cambios,
      {
        new: true,
        runValidators: true
      }
    ).populate(populateMedia);

    res.status(200).json({
      ok: true,
      message: 'Producción actualizada correctamente',
      data: produccion
    });
  } catch (error) {
    next(error);
  }
};

const eliminarMedia = async (req, res, next) => {
  try {
    const produccion = await Media.findByIdAndDelete(req.params.id);

    if (!produccion) {
      return res.status(404).json({
        ok: false,
        message: 'Producción no encontrada'
      });
    }

    res.status(200).json({
      ok: true,
      message: 'Producción eliminada correctamente'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listarMedia,
  obtenerMediaPorId,
  crearMedia,
  actualizarMedia,
  eliminarMedia
};