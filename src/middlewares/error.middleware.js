const errorHandler = (error, req, res, next) => {
  console.error(error);

  if (error.name === 'ValidationError') {
    return res.status(400).json({
      ok: false,
      message: 'Error de validación',
      errors: Object.values(error.errors).map((item) => ({
        field: item.path,
        message: item.message
      }))
    });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({
      ok: false,
      message: 'Identificador inválido'
    });
  }

  if (error.code === 11000) {
    const campo = Object.keys(error.keyPattern || {})[0] || 'valor';

    return res.status(409).json({
      ok: false,
      message: `Ya existe un registro con el mismo ${campo}.`
    });
  }

  res.status(500).json({
    ok: false,
    message: 'Error interno del servidor'
  });
};

module.exports = errorHandler;