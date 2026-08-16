const { body, param } = require('express-validator');

const idMediaValidator = [
  param('id')
    .isMongoId()
    .withMessage('El identificador de la producción no es válido')
];

const crearMediaValidators = [
  body('serial')
    .trim()
    .notEmpty()
    .withMessage('El serial es obligatorio'),

  body('titulo')
    .trim()
    .notEmpty()
    .withMessage('El título es obligatorio'),

  body('sinopsis')
    .trim()
    .notEmpty()
    .withMessage('La sinopsis es obligatoria'),

  body('url')
    .trim()
    .notEmpty()
    .withMessage('La URL es obligatoria')
    .isURL()
    .withMessage('La URL de la producción no es válida'),

  body('imagen')
    .trim()
    .notEmpty()
    .withMessage('La imagen es obligatoria')
    .isURL()
    .withMessage('La URL de la imagen no es válida'),

  body('anioEstreno')
    .notEmpty()
    .withMessage('El año de estreno es obligatorio')
    .isInt({ min: 1 })
    .withMessage('El año de estreno debe ser un número entero válido'),

  body('genero')
    .notEmpty()
    .withMessage('El género es obligatorio')
    .isMongoId()
    .withMessage('El género no contiene un identificador válido'),

  body('director')
    .notEmpty()
    .withMessage('El director es obligatorio')
    .isMongoId()
    .withMessage('El director no contiene un identificador válido'),

  body('productora')
    .notEmpty()
    .withMessage('La productora es obligatoria')
    .isMongoId()
    .withMessage('La productora no contiene un identificador válido'),

  body('tipo')
    .notEmpty()
    .withMessage('El tipo es obligatorio')
    .isMongoId()
    .withMessage('El tipo no contiene un identificador válido')
];

const actualizarMediaValidators = [
  body().custom((value, { req }) => {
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

    const existeCampo = camposPermitidos.some((campo) =>
      Object.prototype.hasOwnProperty.call(req.body, campo)
    );

    if (!existeCampo) {
      throw new Error('Debe enviar al menos un campo para actualizar');
    }

    return true;
  }),

  body('serial').optional().trim().notEmpty(),

  body('titulo').optional().trim().notEmpty(),

  body('sinopsis').optional().trim().notEmpty(),

  body('url')
    .optional()
    .trim()
    .isURL()
    .withMessage('La URL de la producción no es válida'),

  body('imagen')
    .optional()
    .trim()
    .isURL()
    .withMessage('La URL de la imagen no es válida'),

  body('anioEstreno')
    .optional()
    .isInt({ min: 1 })
    .withMessage('El año de estreno debe ser un número entero válido'),

  body('genero')
    .optional()
    .isMongoId()
    .withMessage('El género no contiene un identificador válido'),

  body('director')
    .optional()
    .isMongoId()
    .withMessage('El director no contiene un identificador válido'),

  body('productora')
    .optional()
    .isMongoId()
    .withMessage('La productora no contiene un identificador válido'),

  body('tipo')
    .optional()
    .isMongoId()
    .withMessage('El tipo no contiene un identificador válido')
];

module.exports = {
  idMediaValidator,
  crearMediaValidators,
  actualizarMediaValidators
};