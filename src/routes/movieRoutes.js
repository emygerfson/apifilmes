const express = require('express');
const {
  getMovies,
  getMovie,
  createMovie,
  updateMovie,
  deleteMovie
} = require('../controllers/movieController');
const {
  movieValidationRules,
  validateId,
  validate
} = require('../middleware/validator');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router
  .route('/')
  .get(getMovies)
  .post(protect, authorize('admin'), movieValidationRules(), validate, createMovie);

router
  .route('/:id')
  .get(validateId(), validate, getMovie)
  .put(protect, authorize('admin'), validateId(), movieValidationRules(), validate, updateMovie)
  .delete(protect, authorize('admin'), validateId(), validate, deleteMovie);

module.exports = router;