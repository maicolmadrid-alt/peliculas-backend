const Genero = require('../models/Genero');
const Director = require('../models/Director');
const Productora = require('../models/Productora');
const Tipo = require('../models/Tipo');

const validarReferenciasMedia = async ({
  genero,
  director,
  productora,
  tipo
}) => {
  if (genero) {
    const generoDB = await Genero.findById(genero);

    if (!generoDB) {
      return {
        status: 400,
        message: 'El género seleccionado no existe'
      };
    }

    if (generoDB.estado !== 'Activo') {
      return {
        status: 400,
        message: 'El género seleccionado debe estar activo'
      };
    }
  }

  if (director) {
    const directorDB = await Director.findById(director);

    if (!directorDB) {
      return {
        status: 400,
        message: 'El director seleccionado no existe'
      };
    }

    if (directorDB.estado !== 'Activo') {
      return {
        status: 400,
        message: 'El director seleccionado debe estar activo'
      };
    }
  }

  if (productora) {
    const productoraDB = await Productora.findById(productora);

    if (!productoraDB) {
      return {
        status: 400,
        message: 'La productora seleccionada no existe'
      };
    }

    if (productoraDB.estado !== 'Activo') {
      return {
        status: 400,
        message: 'La productora seleccionada debe estar activa'
      };
    }
  }

  if (tipo) {
    const tipoDB = await Tipo.findById(tipo);

    if (!tipoDB) {
      return {
        status: 400,
        message: 'El tipo seleccionado no existe'
      };
    }
  }

  return null;
};

module.exports = validarReferenciasMedia;