const mongoose = require('mongoose');

const EpisodeSchema = new mongoose.Schema({
    numero: {
        type: Number,
        required: [true, 'Por favor, informe o número do episódio']
    },
    nome: {
        type: String,
        required: [true, 'Por favor, informe o nome do episódio'],
        trim: true,
        maxlength: [200, 'Nome não pode ter mais de 200 caracteres']
    },
    descricao: {
        type: String,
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
        match: [
            /^https?:\/\/.+/,
            'Por favor, informe uma URL válida'
        ]
    },
    duracao: {
        type: Number, // em minutos
        min: [1, 'Duração deve ser maior que 0']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const SeasonSchema = new mongoose.Schema({
    numero: {
        type: Number,
        required: [true, 'Por favor, informe o número da temporada']
    },
    nome: {
        type: String,
        trim: true,
        maxlength: [200, 'Nome não pode ter mais de 200 caracteres']
    },
    descricao: {
        type: String,
        maxlength: [2000, 'Descrição não pode ter mais de 2000 caracteres']
    },
    episodios: [EpisodeSchema],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const SerieSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: [true, 'Por favor, informe o nome da série'],
        trim: true,
        maxlength: [200, 'Nome não pode ter mais de 200 caracteres']
    },
    descricao: {
        type: String,
        required: [true, 'Por favor, informe a descrição'],
        maxlength: [2000, 'Descrição não pode ter mais de 2000 caracteres']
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
    temporadas: [SeasonSchema],
    anoLancamento: {
        type: Number,
        min: [1900, 'Ano deve ser maior que 1900'],
        max: [new Date().getFullYear() + 5, 'Ano não pode ser muito no futuro']
    },
    emAndamento: {
        type: Boolean,
        default: true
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
SerieSchema.pre('save', function (next) {
    this.updatedAt = Date.now();
    next();
});

// Virtual para total de temporadas
SerieSchema.virtual('totalTemporadas').get(function () {
    return this.temporadas.length;
});

// Virtual para total de episódios
SerieSchema.virtual('totalEpisodios').get(function () {
    return this.temporadas.reduce((total, temporada) => {
        return total + temporada.episodios.length;
    }, 0);
});

// Incluir virtuals no JSON
SerieSchema.set('toJSON', { virtuals: true });
SerieSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Serie', SerieSchema);
