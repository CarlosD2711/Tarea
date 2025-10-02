const express = require('express');
const ScheduleController = require('../controllers/scheduleController');
const { sanitizeStrings } = require('../middleware/validation');

const router = express.Router();

/**
 * @route   GET /api/schedules
 * @desc    Obtener todos los horarios
 * @access  Public
 * @query   {
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/', sanitizeStrings, ScheduleController.getAllSchedules);

/**
 * @route   GET /api/schedules/:id
 * @desc    Obtener horario por ID
 * @access  Public
 */
router.get('/:id', ScheduleController.getScheduleById);

/**
 * @route   POST /api/schedules
 * @desc    Crear nuevo horario
 * @access  Private
 */
router.post('/', sanitizeStrings, ScheduleController.createSchedule);

/**
 * @route   PUT /api/schedules/:id
 * @desc    Actualizar horario
 * @access  Private
 */
router.put('/:id', sanitizeStrings, ScheduleController.updateSchedule);

/**
 * @route   DELETE /api/schedules/:id
 * @desc    Eliminar horario
 * @access  Private
 */
router.delete('/:id', ScheduleController.deleteSchedule);

/**
 * @route   GET /api/schedules/available
 * @desc    Obtener horarios disponibles
 * @access  Public
 */
router.get('/available', ScheduleController.getAvailableSchedules);

module.exports = router;