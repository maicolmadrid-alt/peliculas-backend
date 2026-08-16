const Media = require('../models/Media');

const verificarUsoEnMedia = async (campo, id) => {
  const existeUso = await Media.exists({
    [campo]: id
  });

  return Boolean(existeUso);
};

module.exports = verificarUsoEnMedia;