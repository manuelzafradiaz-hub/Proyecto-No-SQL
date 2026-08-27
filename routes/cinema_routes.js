const express = require('express');
const Cinema = require('../models/Cinema');

const router = express.Router();

// GET - Todos los cines (poblando el array de películas)
router.get('/', async (req, res, next) => {
  try {
    const cinemas = await Cinema.find().populate('movies');
    return res.status(200).json(cinemas);
  } catch (err) {
    return next(err);
  }
});

// POST - Crear un cine
router.post('/', async (req, res, next) => {
  try {
    const newCinema = new Cinema(req.body);
    const createdCinema = await newCinema.save();
    return res.status(201).json(createdCinema);
  } catch (err) {
    return next(err);
  }
});

// PUT - Añadir o modificar películas de un cine
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedCinema = await Cinema.findByIdAndUpdate(id, req.body, { new: true });
    return res.status(200).json(updatedCinema);
  } catch (err) {
    return next(err);
  }
});

// DELETE - Eliminar un cine
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedCinema = await Cinema.findByIdAndDelete(id);
    return res.status(200).json({ message: 'Cine eliminado correctamente', cinema: deletedCinema });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;