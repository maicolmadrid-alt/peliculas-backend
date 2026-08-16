const { body, param } = require('express-validator');

const idGeneroValidator = [
  param('id')
    .isMongoId()
    .withMessage('El identificador del género no es válido')
];

const crearGeneroValidators = [
  body('nombre')
    .trim()
    .notEmpty()
    .withMessage('El nombre del género es obligatorio'),

  body('estado')
    .notEmpty()
    .withMessage('El estado del género es obligatorio')
    .isIn(['Activo', 'Inactivo'])
    .withMessage('El estado debe ser Activo o Inactivo'),

  body('descripcion')
    .trim()
    .notEmpty()
    .withMessage('La descripción del género es obligatoria')
];

const actualizarGeneroValidators = [
  body().custom((value, { req }) => {
    const camposPermitidos = ['nombre', 'estado', 'descripcion'];

    const existeCampo = camposPermitidos.some((campo) =>
      Object.prototype.hasOwnProperty.call(req.body, campo)
    );

    if (!existeCampo) {
      throw new Error('Debe enviar al menos un campo para actualizar');
    }

    return true;
  }),

  body('nombre')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('El nombre no puede estar vacío'),

  body('estado')
    .optional()
    .isIn(['Activo', 'Inactivo'])
    .withMessage('El estado debe ser Activo o Inactivo'),

  body('descripcion')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('La descripción no puede estar vacía')
];

module.exports = {
  idGeneroValidator,
  crearGeneroValidators,
  actualizarGeneroValidators
};