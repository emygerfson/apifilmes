const mongoose = require('mongoose');

const MovieSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: [true, 'Por favor, informe o nome do filme'],
    trim: true,
    maxlength: [200, 'Nome não pode ter mais de 200 caracteres']
  },
  descricao: {
    type: String,
    required: [true, 'Por favor, informe a descrição'],
    maxlength: [2000, 'Descrição não pode ter mais de 2000 caracteres']
  },
  urlVideo: {
    type: String,
    required: [true, 'Por favor, informe a URL do vídeo'],
    match: [
      /^https?:\/\/.+/,
      'Por favor, informe uma URL válida'
    ]
  },
  imagemCapa: {
    type: String,
    required: [true, 'Por favor, informe a URL da imagem de capa'],
    match: [
      /^https?:\/\/.+/,
      'Por favor, informe uma URL válida'
    ]
  },
  categoria: {
    type: String,
    required: [true, 'Por favor, informe a categoria'],
    enum: {
      values: ['acao', 'comedia', 'drama', 'terror', 'ficcao', 'romance', 'documentario'],
      message: 'Categoria inválida'
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update updatedAt before saving
MovieSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Movie', MovieSchema);