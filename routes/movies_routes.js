const express = require('express');
const Movie = require('../models/movies');

const router = express.Router();

// GET - Todas las películas
router.get('/', async (req, res, next) => {
  try {
    const movies = await Movie.find();
    return res.status(200).json(movies);
  } catch (err) {
    return next(err);
  }
});

// GET - Por ID
router.get('/id/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const movie = await Movie.findById(id);
    if (!movie) return res.status(404).json({ message: 'Película no encontrada' });
    return res.status(200).json(movie);
  } catch (err) {
    return next(err);
  }
});

// GET - Por Título
router.get('/title/:title', async (req, res, next) => {
  try {
    const { title } = req.params;
    const movies = await Movie.find({ title: new RegExp(title, 'i') });
    return res.status(200).json(movies);
  } catch (err) {
    return next(err);
  }
});

// GET - Por Género
router.get('/genre/:genre', async (req, res, next) => {
  try {
    const { genre } = req.params;
    const movies = await Movie.find({ genre: new RegExp(genre, 'i') });
    return res.status(200).json(movies);
  } catch (err) {
    return next(err);
  }
});

// GET - Estrenos desde 2010
router.get('/2010', async (req, res, next) => {
  try {
    const movies = await Movie.find({ year: { $gte: 2010 } });
    return res.status(200).json(movies);
  } catch (err) {
    return next(err);
  }
});

// POST - Crear nueva película
router.post('/', async (req, res, next) => {
  try {
    const newMovie = new Movie(req.body);
    const createdMovie = await newMovie.save();
    return res.status(201).json(createdMovie);
  } catch (error) {
    return next(error);
  }
});

// PUT - Modificar película por ID
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedMovie = await Movie.findByIdAndUpdate(id, req.body, { new: true , runValidators: true});
    if (!updatedMovie) return res.status(404).json({ message: 'Película no encontrada' });
    return res.status(200).json(updatedMovie);
  } catch (err) {
    return next(err);
  }
});

// DELETE - Eliminar película por ID
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedMovie = await Movie.findByIdAndDelete(id);
    if (!deletedMovie) return res.status(404).json({ message: 'Película no encontrada' });
    return res.status(200).json({ message: 'Película eliminada correctamente', movie: deletedMovie });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;