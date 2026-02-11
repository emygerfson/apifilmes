const express = require('express');
const {
    getSeries,
    getSerie,
    createSerie,
    updateSerie,
    deleteSerie,
    addSeason,
    addEpisode,
    getEpisode
} = require('../controllers/serieController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// Series routes
router
    .route('/')
    .get(getSeries)
    .post(protect, authorize('admin'), createSerie);

router
    .route('/:id')
    .get(getSerie)
    .put(protect, authorize('admin'), updateSerie)
    .delete(protect, authorize('admin'), deleteSerie);

// Season routes
router.post('/:id/seasons', protect, authorize('admin'), addSeason);

// Episode routes
router.post('/:serieId/seasons/:seasonId/episodes', protect, authorize('admin'), addEpisode);
router.get('/:serieId/seasons/:seasonNumber/episodes/:episodeNumber', getEpisode);

module.exports = router;
