const { body, param } = require('express-validator');

const idProductoraValidator = [
  param('id')
    .isMongoId()
    .withMessage('El identificador de la productora no es válido')
];

const crearProductoraValidators = [
  body('nombre')
    .trim()
    .notEmpty()
    .withMessage('El nombre de la productora es obligatorio'),

  body('estado')
    .notEmpty()
    .withMessage('El estado de la productora es obligatorio')
    .isIn(['Activo', 'Inactivo'])
    .withMessage('El estado debe ser Activo o Inactivo'),

  body('slogan')
    .trim()
    .notEmpty()
    .withMessage('El slogan es obligatorio'),

  body('descripcion')
    .trim()
    .notEmpty()
    .withMessage('La descripción es obligatoria')
];

const actualizarProductoraValidators = [
  body().custom((value, { req }) => {
    const permitidos = ['nombre', 'estado', 'slogan', 'descripcion'];

    if (!permitidos.some((campo) =>
      Object.prototype.hasOwnProperty.call(req.body, campo)
    )) {
      throw new Error('Debe enviar al menos un campo para actualizar');
    }

    return true;
  }),

  body('nombre').optional().trim().notEmpty(),
  body('estado')
    .optional()
    .isIn(['Activo', 'Inactivo'])
    .withMessage('El estado debe ser Activo o Inactivo'),
  body('slogan').optional().trim().notEmpty(),
  body('descripcion').optional().trim().notEmpty()
];

module.exports = {
  idProductoraValidator,
  crearProductoraValidators,
  actualizarProductoraValidators
};