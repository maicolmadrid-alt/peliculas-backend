const { body, param } = require('express-validator');

const idTipoValidator = [
  param('id')
    .isMongoId()
    .withMessage('El identificador del tipo no es válido')
];

const crearTipoValidators = [
  body('nombre')
    .trim()
    .notEmpty()
    .withMessage('El nombre del tipo es obligatorio'),

  body('descripcion')
    .trim()
    .notEmpty()
    .withMessage('La descripción del tipo es obligatoria')
];

const actualizarTipoValidators = [
  body().custom((value, { req }) => {
    const permitidos = ['nombre', 'descripcion'];

    if (!permitidos.some((campo) =>
      Object.prototype.hasOwnProperty.call(req.body, campo)
    )) {
      throw new Error('Debe enviar al menos un campo para actualizar');
    }

    return true;
  }),

  body('nombre')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('El nombre no puede estar vacío'),

  body('descripcion')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('La descripción no puede estar vacía')
];

module.exports = {
  idTipoValidator,
  crearTipoValidators,
  actualizarTipoValidators
};