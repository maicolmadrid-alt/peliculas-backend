const { Schema, model } = require('mongoose');

const mediaSchema = new Schema(
  {
    serial: {
      type: String,
      required: [true, 'El serial es obligatorio'],
      unique: true,
      trim: true
    },

    titulo: {
      type: String,
      required: [true, 'El título es obligatorio'],
      trim: true
    },

    sinopsis: {
      type: String,
      required: [true, 'La sinopsis es obligatoria'],
      trim: true
    },

    url: {
      type: String,
      required: [true, 'La URL de la producción es obligatoria'],
      unique: true,
      trim: true
    },

    imagen: {
      type: String,
      required: [true, 'La imagen de portada es obligatoria'],
      trim: true
    },

    anioEstreno: {
      type: Number,
      required: [true, 'El año de estreno es obligatorio']
    },

    genero: {
      type: Schema.Types.ObjectId,
      ref: 'Genero',
      required: [true, 'El género es obligatorio']
    },

    director: {
      type: Schema.Types.ObjectId,
      ref: 'Director',
      required: [true, 'El director es obligatorio']
    },

    productora: {
      type: Schema.Types.ObjectId,
      ref: 'Productora',
      required: [true, 'La productora es obligatoria']
    },

    tipo: {
      type: Schema.Types.ObjectId,
      ref: 'Tipo',
      required: [true, 'El tipo es obligatorio']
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

module.exports = model('Media', mediaSchema);