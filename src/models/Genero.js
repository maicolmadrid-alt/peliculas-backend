const { Schema, model } = require('mongoose');

const generoSchema = new Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre del género es obligatorio'],
      trim: true
    },

    estado: {
      type: String,
      required: [true, 'El estado del género es obligatorio'],
      enum: {
        values: ['Activo', 'Inactivo'],
        message: 'El estado debe ser Activo o Inactivo'
      },
      default: 'Activo'
    },

    descripcion: {
      type: String,
      required: [true, 'La descripción del género es obligatoria'],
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

generoSchema.index(
  { nombre: 1 },
  {
    unique: true,
    collation: {
      locale: 'es',
      strength: 2,
    },
  }
)
module.exports = model('Genero', generoSchema);