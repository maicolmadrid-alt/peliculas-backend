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

module.exports = model('Productora', productoraSchema);