const express = require('express');

const {
  listarMedia,
  obtenerMediaPorId,
  crearMedia,
  actualizarMedia,
  eliminarMedia
} = require('../controllers/media.controller');

const {
  idMediaValidator,
  crearMediaValidators,
  actualizarMediaValidators
} = require('../validators/media.validators');

const validateRequest = require('../middlewares/validation.middleware');

const router = express.Router();

router.get('/', listarMedia);

router.get(
  '/:id',
  idMediaValidator,
  validateRequest,
  obtenerMediaPorId
);

router.post(
  '/',
  crearMediaValidators,
  validateRequest,
  crearMedia
);

router.put(
  '/:id',
  idMediaValidator,
  actualizarMediaValidators,
  validateRequest,
  actualizarMedia
);

router.delete(
  '/:id',
  idMediaValidator,
  validateRequest,
  eliminarMedia
);

module.exports = router;