const { body, param } = require('express-validator');

const idDirectorValidator = [
  param('id')
    .isMongoId()
    .withMessage('El identificador del director no es válido')
];

const crearDirectorValidators = [
  body('nombres')
    .trim()
    .notEmpty()
    .withMessage('Los nombres del director son obligatorios'),

  body('estado')
    .notEmpty()
    .withMessage('El estado del director es obligatorio')
    .isIn(['Activo', 'Inactivo'])
    .withMessage('El estado debe ser Activo o Inactivo')
];

const actualizarDirectorValidators = [
  body().custom((value, { req }) => {
    const permitidos = ['nombres', 'estado'];

    if (!permitidos.some((campo) =>
      Object.prototype.hasOwnProperty.call(req.body, campo)
    )) {
      throw new Error('Debe enviar al menos un campo para actualizar');
    }

    return true;
  }),

  body('nombres')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Los nombres no pueden estar vacíos'),

  body('estado')
    .optional()
    .isIn(['Activo', 'Inactivo'])
    .withMessage('El estado debe ser Activo o Inactivo')
];

module.exports = {
  idDirectorValidator,
  crearDirectorValidators,
  actualizarDirectorValidators
};