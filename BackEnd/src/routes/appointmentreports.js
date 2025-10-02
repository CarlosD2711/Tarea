const express = require('express');
const AppointmentReportController = require('../controllers/appointmentReportController');
const { sanitizeStrings } = require('../middleware/validation');

const router = express.Router();

/**
 * @route   GET /api/appointmentreports
 * @desc    Obtener todos los reportes de citas con filtros opcionales
 * @access  Public
 * @query   {
 *   archive?: number,
 *   appointment?: number,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/', sanitizeStrings, AppointmentReportController.getAllAppointmentReports);

/**
 * @route   GET /api/appointmentreports/:id
 * @desc    Obtener reporte de cita por ID
 * @access  Public
 */
router.get('/:id', AppointmentReportController.getAppointmentReportById);

/**
 * @route   POST /api/appointmentreports
 * @desc    Crear nuevo reporte de cita
 * @access  Private
 */
router.post('/', sanitizeStrings, AppointmentReportController.createAppointmentReport);

/**
 * @route   PUT /api/appointmentreports/:id
 * @desc    Actualizar reporte de cita
 * @access  Private
 */
router.put('/:id', sanitizeStrings, AppointmentReportController.updateAppointmentReport);

/**
 * @route   DELETE /api/appointmentreports/:id
 * @desc    Eliminar reporte de cita
 * @access  Private
 */
router.delete('/:id', AppointmentReportController.deleteAppointmentReport);

/**
 * @route   GET /api/appointmentreports/archive/:archiveId
 * @desc    Obtener reportes por archivo
 * @access  Public
 */
router.get('/archive/:archiveId', AppointmentReportController.getReportsByArchive);

/**
 * @route   GET /api/appointmentreports/appointment/:appointmentId
 * @desc    Obtener reportes por cita
 * @access  Public
 */
router.get('/appointment/:appointmentId', AppointmentReportController.getReportsByAppointment);

module.exports = router;