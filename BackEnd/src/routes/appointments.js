const express = require('express');
const AppointmentController = require('../controllers/appointmentController');
const { sanitizeStrings } = require('../middleware/validation');

const router = express.Router();

/**
 * @route   GET /api/appointments
 * @desc    Obtener todas las citas con filtros opcionales
 * @access  Public
 * @query   {
 *   patientId?: number,
 *   userId?: number,
 *   status?: string,
 *   startDate?: string,
 *   endDate?: string,
 *   upcoming?: boolean,
 *   withReports?: boolean,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/', sanitizeStrings, AppointmentController.getAllAppointments);

/**
 * @route   GET /api/appointments/upcoming
 * @desc    Obtener citas próximas
 * @access  Public
 * @query   {
 *   days?: number,
 *   patientId?: number,
 *   userId?: number,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/upcoming', AppointmentController.getUpcomingAppointments);

/**
 * @route   GET /api/appointments/date-range
 * @desc    Obtener citas en un rango de fechas
 * @access  Public
 * @query   {
 *   startDate: string (required),
 *   endDate: string (required),
 *   status?: string,
 *   patientId?: number,
 *   userId?: number,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/date-range', sanitizeStrings, AppointmentController.getAppointmentsByDateRange);

/**
 * @route   GET /api/appointments/patient/:patientId
 * @desc    Obtener citas de un paciente específico
 * @access  Public
 * @params  patientId: number
 * @query   {
 *   status?: string,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/patient/:patientId', AppointmentController.getAppointmentsByPatient);

/**
 * @route   GET /api/appointments/user/:userId
 * @desc    Obtener citas de un usuario específico
 * @access  Public
 * @params  userId: number
 * @query   {
 *   status?: string,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/user/:userId', AppointmentController.getAppointmentsByUser);

/**
 * @route   GET /api/appointments/:id
 * @desc    Obtener una cita específica por ID
 * @access  Public
 * @params  id: number
 * @query   withReports?: boolean
 */
router.get('/:id', AppointmentController.getAppointmentById);

/**
 * @route   POST /api/appointments
 * @desc    Crear una nueva cita
 * @access  Public
 * @body    {
 *   patientId: number (required),
 *   userId: number (required),
 *   appointmentDate: string (required),
 *   appointmentTime: string (required),
 *   reason?: string,
 *   notes?: string,
 *   status?: string
 * }
 */
router.post('/', sanitizeStrings, AppointmentController.createAppointment);

/**
 * @route   PUT /api/appointments/:id
 * @desc    Actualizar completamente una cita
 * @access  Public
 * @params  id: number
 * @body    {
 *   patientId: number (required),
 *   userId: number (required),
 *   appointmentDate: string (required),
 *   appointmentTime: string (required),
 *   reason?: string,
 *   notes?: string,
 *   status?: string
 * }
 */
router.put('/:id', sanitizeStrings, AppointmentController.updateAppointment);

/**
 * @route   PATCH /api/appointments/:id
 * @desc    Actualizar parcialmente una cita
 * @access  Public
 * @params  id: number
 * @body    {
 *   patientId?: number,
 *   userId?: number,
 *   appointmentDate?: string,
 *   appointmentTime?: string,
 *   reason?: string,
 *   notes?: string,
 *   status?: string
 * }
 */
router.patch('/:id', sanitizeStrings, AppointmentController.patchAppointment);

/**
 * @route   PATCH /api/appointments/:id/status
 * @desc    Actualizar el estado de una cita
 * @access  Public
 * @params  id: number
 * @body    {
 *   status: string (required)
 * }
 */
router.patch('/:id/status', sanitizeStrings, AppointmentController.updateAppointmentStatus);

/**
 * @route   DELETE /api/appointments/:id
 * @desc    Eliminar una cita
 * @access  Public
 * @params  id: number
 */
router.delete('/:id', AppointmentController.deleteAppointment);

module.exports = router;