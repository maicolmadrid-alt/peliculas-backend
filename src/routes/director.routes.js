const express = require('express');

const {
  listarDirectores,
  obtenerDirectorPorId,
  crearDirector,
  actualizarDirector,
  eliminarDirector
} = require('../controllers/director.controller');

const {
  idDirectorValidator,
  crearDirectorValidators,
  actualizarDirectorValidators
} = require('../validators/director.validators');

const validateRequest = require('../middlewares/validation.middleware');

const router = express.Router();

router.get('/', listarDirectores);

router.get('/:id', idDirectorValidator, validateRequest, obtenerDirectorPorId);

router.post('/', crearDirectorValidators, validateRequest, crearDirector);

router.put(
  '/:id',
  idDirectorValidator,
  actualizarDirectorValidators,
  validateRequest,
  actualizarDirector
);

router.delete('/:id', idDirectorValidator, validateRequest, eliminarDirector);

module.exports = router;