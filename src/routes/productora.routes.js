const express = require('express');

const {
  listarProductoras,
  obtenerProductoraPorId,
  crearProductora,
  actualizarProductora,
  eliminarProductora
} = require('../controllers/productora.controller');

const {
  idProductoraValidator,
  crearProductoraValidators,
  actualizarProductoraValidators
} = require('../validators/productora.validators');

const validateRequest = require('../middlewares/validation.middleware');

const router = express.Router();

router.get('/', listarProductoras);

router.get('/:id', idProductoraValidator, validateRequest, obtenerProductoraPorId);

router.post('/', crearProductoraValidators, validateRequest, crearProductora);

router.put(
  '/:id',
  idProductoraValidator,
  actualizarProductoraValidators,
  validateRequest,
  actualizarProductora
);

router.delete('/:id', idProductoraValidator, validateRequest, eliminarProductora);

module.exports = router;