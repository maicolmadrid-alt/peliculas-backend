const express = require('express');

const {
  listarTipos,
  obtenerTipoPorId,
  crearTipo,
  actualizarTipo,
  eliminarTipo
} = require('../controllers/tipo.controller');

const {
  idTipoValidator,
  crearTipoValidators,
  actualizarTipoValidators
} = require('../validators/tipo.validators');

const validateRequest = require('../middlewares/validation.middleware');

const router = express.Router();

router.get('/', listarTipos);

router.get('/:id', idTipoValidator, validateRequest, obtenerTipoPorId);

router.post('/', crearTipoValidators, validateRequest, crearTipo);

router.put(
  '/:id',
  idTipoValidator,
  actualizarTipoValidators,
  validateRequest,
  actualizarTipo
);

router.delete('/:id', idTipoValidator, validateRequest, eliminarTipo);

module.exports = router;