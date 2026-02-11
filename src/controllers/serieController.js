const Serie = require('../models/Serie');

// @desc    Get all series
// @route   GET /api/series
// @access  Public
exports.getSeries = async (req, res, next) => {
    try {
        const { page = 1, limit = 10, categoria, emAndamento } = req.query;

        // Build query
        const query = {};
        if (categoria) {
            query.categoria = categoria;
        }
        if (emAndamento !== undefined) {
            query.emAndamento = emAndamento === 'true';
        }

        // Execute query with pagination
        const series = await Serie.find(query)
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .sort({ createdAt: -1 })
            .exec();

        // Get total documents
        const count = await Serie.countDocuments(query);

        res.status(200).json({
            success: true,
            count: series.length,
            total: count,
            totalPages: Math.ceil(count / limit),
            currentPage: parseInt(page),
            data: series
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single serie
// @route   GET /api/series/:id
// @access  Public
exports.getSerie = async (req, res, next) => {
    try {
        const serie = await Serie.findById(req.params.id);

        if (!serie) {
            return res.status(404).json({
                success: false,
                error: 'Série não encontrada'
            });
        }

        res.status(200).json({
            success: true,
            data: serie
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create new serie
// @route   POST /api/series
// @access  Private (Admin only)
exports.createSerie = async (req, res, next) => {
    try {
        const serie = await Serie.create(req.body);

        res.status(201).json({
            success: true,
            data: serie
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update serie
// @route   PUT /api/series/:id
// @access  Private (Admin only)
exports.updateSerie = async (req, res, next) => {
    try {
        const serie = await Serie.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!serie) {
            return res.status(404).json({
                success: false,
                error: 'Série não encontrada'
            });
        }

        res.status(200).json({
            success: true,
            data: serie
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete serie
// @route   DELETE /api/series/:id
// @access  Private (Admin only)
exports.deleteSerie = async (req, res, next) => {
    try {
        const serie = await Serie.findByIdAndDelete(req.params.id);

        if (!serie) {
            return res.status(404).json({
                success: false,
                error: 'Série não encontrada'
            });
        }

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Add season to serie
// @route   POST /api/series/:id/seasons
// @access  Private (Admin only)
exports.addSeason = async (req, res, next) => {
    try {
        const serie = await Serie.findById(req.params.id);

        if (!serie) {
            return res.status(404).json({
                success: false,
                error: 'Série não encontrada'
            });
        }

        serie.temporadas.push(req.body);
        await serie.save();

        res.status(201).json({
            success: true,
            data: serie
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Add episode to season
// @route   POST /api/series/:serieId/seasons/:seasonId/episodes
// @access  Private (Admin only)
exports.addEpisode = async (req, res, next) => {
    try {
        const serie = await Serie.findById(req.params.serieId);

        if (!serie) {
            return res.status(404).json({
                success: false,
                error: 'Série não encontrada'
            });
        }

        const temporada = serie.temporadas.id(req.params.seasonId);

        if (!temporada) {
            return res.status(404).json({
                success: false,
                error: 'Temporada não encontrada'
            });
        }

        temporada.episodios.push(req.body);
        await serie.save();

        res.status(201).json({
            success: true,
            data: serie
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get specific episode
// @route   GET /api/series/:serieId/seasons/:seasonNumber/episodes/:episodeNumber
// @access  Public
exports.getEpisode = async (req, res, next) => {
    try {
        const serie = await Serie.findById(req.params.serieId);

        if (!serie) {
            return res.status(404).json({
                success: false,
                error: 'Série não encontrada'
            });
        }

        const temporada = serie.temporadas.find(
            t => t.numero === parseInt(req.params.seasonNumber)
        );

        if (!temporada) {
            return res.status(404).json({
                success: false,
                error: 'Temporada não encontrada'
            });
        }

        const episodio = temporada.episodios.find(
            e => e.numero === parseInt(req.params.episodeNumber)
        );

        if (!episodio) {
            return res.status(404).json({
                success: false,
                error: 'Episódio não encontrado'
            });
        }

        res.status(200).json({
            success: true,
            data: {
                serie: {
                    id: serie._id,
                    nome: serie.nome,
                    imagemCapa: serie.imagemCapa
                },
                temporada: {
                    numero: temporada.numero,
                    nome: temporada.nome
                },
                episodio: episodio
            }
        });
    } catch (error) {
        next(error);
    }
};
