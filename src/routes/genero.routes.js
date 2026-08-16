const express = require('express');

const {
  listarGeneros,
  obtenerGeneroPorId,
  crearGenero,
  actualizarGenero,
  eliminarGenero
} = require('../controllers/genero.controller');

const {
  idGeneroValidator,
  crearGeneroValidators,
  actualizarGeneroValidators
} = require('../validators/genero.validators');

const validateRequest = require('../middlewares/validation.middleware');

const router = express.Router();

router.get('/', listarGeneros);

router.get(
  '/:id',
  idGeneroValidator,
  validateRequest,
  obtenerGeneroPorId
);

router.post(
  '/',
  crearGeneroValidators,
  validateRequest,
  crearGenero
);

router.put(
  '/:id',
  idGeneroValidator,
  actualizarGeneroValidators,
  validateRequest,
  actualizarGenero
);

router.delete(
  '/:id',
  idGeneroValidator,
  validateRequest,
  eliminarGenero
);

module.exports = router;