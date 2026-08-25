const { Schema, model } = require('mongoose');

const productoraSchema = new Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre de la productora es obligatorio'],
      trim: true
    },

    estado: {
      type: String,
      required: true,
      enum: {
        values: ['Activo', 'Inactivo'],
        message: 'El estado debe ser Activo o Inactivo'
      },
      default: 'Activo'
    },

    slogan: {
      type: String,
      required: [true, 'El slogan de la productora es obligatorio'],
      trim: true
    },

    descripcion: {
      type: String,
      required: [true, 'La descripción de la productora es obligatoria'],
      trim: true
    }
  },
  {
    timestamps: {
      createdAt: 'fechaCreacion',
      updatedAt: 'fechaActualizacion'
    },
    versionKey: false
  }
);

productoraSchema.index(
  { nombre: 1 },
  {
    unique: true,
    collation: {
      locale: 'es',
      strength: 2,
    },
  }
)

module.exports = model('Productora', productoraSchema);