const express = require('express');
const StructureAppointmentController = require('../controllers/structureAppointmentController');
const { sanitizeStrings } = require('../middleware/validation');

const router = express.Router();

/**
 * @route   GET /api/structureappointments
 * @desc    Obtener todas las estructuras de citas con filtros opcionales
 * @access  Public
 * @query   {
 *   appointment?: number,
 *   user?: number,
 *   patient?: number,
 *   active?: boolean,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/', sanitizeStrings, StructureAppointmentController.getAllStructureAppointments);

/**
 * @route   GET /api/structureappointments/:id
 * @desc    Obtener estructura de cita por ID
 * @access  Public
 */
router.get('/:id', StructureAppointmentController.getStructureAppointmentById);

/**
 * @route   POST /api/structureappointments
 * @desc    Crear nueva estructura de cita
 * @access  Private
 */
router.post('/', sanitizeStrings, StructureAppointmentController.createStructureAppointment);

/**
 * @route   PUT /api/structureappointments/:id
 * @desc    Actualizar estructura de cita
 * @access  Private
 */
router.put('/:id', sanitizeStrings, StructureAppointmentController.updateStructureAppointment);

/**
 * @route   DELETE /api/structureappointments/:id
 * @desc    Eliminar estructura de cita
 * @access  Private
 */
router.delete('/:id', StructureAppointmentController.deleteStructureAppointment);

/**
 * @route   GET /api/structureappointments/patient/:patientId
 * @desc    Obtener estructuras de citas por paciente
 * @access  Public
 */
router.get('/patient/:patientId', StructureAppointmentController.getStructureAppointmentsByPatient);

/**
 * @route   GET /api/structureappointments/user/:userId
 * @desc    Obtener estructuras de citas por usuario
 * @access  Public
 */
router.get('/user/:userId', StructureAppointmentController.getStructureAppointmentsByUser);

module.exports = router;