const express = require('express');
const WeekController = require('../controllers/weekController');
const { sanitizeStrings } = require('../middleware/validation');

const router = express.Router();

/**
 * @route   GET /api/weeks
 * @desc    Obtener todas las semanas
 * @access  Public
 */
router.get('/', sanitizeStrings, WeekController.getAllWeeks);

/**
 * @route   GET /api/weeks/:id
 * @desc    Obtener semana por ID
 * @access  Public
 */
router.get('/:id', WeekController.getWeekById);

/**
 * @route   POST /api/weeks
 * @desc    Crear nueva semana
 * @access  Private
 */
router.post('/', sanitizeStrings, WeekController.createWeek);

/**
 * @route   PUT /api/weeks/:id
 * @desc    Actualizar semana
 * @access  Private
 */
router.put('/:id', sanitizeStrings, WeekController.updateWeek);

/**
 * @route   DELETE /api/weeks/:id
 * @desc    Eliminar semana
 * @access  Private
 */
router.delete('/:id', WeekController.deleteWeek);

module.exports = router;