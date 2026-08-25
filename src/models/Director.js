const { Schema, model } = require('mongoose');

const directorSchema = new Schema(
  {
    nombres: {
      type: String,
      required: [true, 'Los nombres del director son obligatorios'],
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

directorSchema.index(
  { nombres: 1 },
  {
    unique: true,
    collation: {
      locale: 'es',
      strength: 2,
    },
  }
)

module.exports = model('Director', directorSchema);