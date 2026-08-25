const { Schema, model } = require('mongoose');

const tipoSchema = new Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre del tipo es obligatorio'],
      trim: true
    },

    descripcion: {
      type: String,
      required: [true, 'La descripción del tipo es obligatoria'],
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

tipoSchema.index(
  { nombre: 1 },
  {
    unique: true,
    collation: {
      locale: 'es',
      strength: 2,
    },
  }
)

module.exports = model('Tipo', tipoSchema);