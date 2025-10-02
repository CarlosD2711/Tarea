const express = require('express');
const PatientAreaController = require('../controllers/patientAreaController');
const { sanitizeStrings } = require('../middleware/validation');

const router = express.Router();

/**
 * @route   GET /api/patient-areas
 * @desc    Obtener todas las asignaciones paciente-área con filtros opcionales
 * @access  Public
 * @query   {
 *   patientId?: number,
 *   areaId?: number,
 *   active?: boolean,
 *   withStats?: boolean,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/', sanitizeStrings, PatientAreaController.getAllPatientAreas);

/**
 * @route   GET /api/patient-areas/stats
 * @desc    Obtener estadísticas de asignaciones paciente-área
 * @access  Public
 */
router.get('/stats', PatientAreaController.getPatientAreaStats);

/**
 * @route   GET /api/patient-areas/check
 * @desc    Verificar si existe una asignación específica paciente-área
 * @access  Public
 * @query   {
 *   patientId: number (required),
 *   areaId: number (required)
 * }
 */
router.get('/check', PatientAreaController.checkPatientAreaAssignment);

/**
 * @route   GET /api/patient-areas/patient/:patientId
 * @desc    Obtener asignaciones de un paciente específico
 * @access  Public
 * @params  patientId: number
 * @query   {
 *   active?: boolean,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/patient/:patientId', PatientAreaController.getPatientAreasByPatient);

/**
 * @route   GET /api/patient-areas/area/:areaId
 * @desc    Obtener asignaciones de un área específica
 * @access  Public
 * @params  areaId: number
 * @query   {
 *   active?: boolean,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/area/:areaId', PatientAreaController.getPatientAreasByArea);

/**
 * @route   GET /api/patient-areas/:id
 * @desc    Obtener una asignación específica por ID
 * @access  Public
 * @params  id: number
 */
router.get('/:id', PatientAreaController.getPatientAreaById);

/**
 * @route   POST /api/patient-areas
 * @desc    Crear una nueva asignación paciente-área
 * @access  Public
 * @body    {
 *   patientId: number (required),
 *   areaId: number (required),
 *   assignedDate?: string,
 *   notes?: string
 * }
 */
router.post('/', sanitizeStrings, PatientAreaController.createPatientArea);

/**
 * @route   POST /api/patient-areas/assign
 * @desc    Asignar un paciente a un área (método de conveniencia)
 * @access  Public
 * @body    {
 *   patientId: number (required),
 *   areaId: number (required),
 *   assignedDate?: string,
 *   notes?: string
 * }
 */
router.post('/assign', sanitizeStrings, PatientAreaController.assignPatientToArea);

/**
 * @route   PUT /api/patient-areas/:id
 * @desc    Actualizar completamente una asignación paciente-área
 * @access  Public
 * @params  id: number
 * @body    {
 *   patientId: number (required),
 *   areaId: number (required),
 *   assignedDate?: string,
 *   notes?: string
 * }
 */
router.put('/:id', sanitizeStrings, PatientAreaController.updatePatientArea);

/**
 * @route   PATCH /api/patient-areas/:id/toggle-status
 * @desc    Alternar el estado activo/inactivo de una asignación
 * @access  Public
 * @params  id: number
 */
router.patch('/:id/toggle-status', PatientAreaController.togglePatientAreaStatus);

/**
 * @route   DELETE /api/patient-areas/:id
 * @desc    Eliminar una asignación paciente-área por ID
 * @access  Public
 * @params  id: number
 */
router.delete('/:id', PatientAreaController.deletePatientArea);

/**
 * @route   DELETE /api/patient-areas/remove
 * @desc    Eliminar una asignación paciente-área por patientId y areaId
 * @access  Public
 * @body    {
 *   patientId: number (required),
 *   areaId: number (required)
 * }
 */
router.delete('/remove', sanitizeStrings, PatientAreaController.removePatientFromArea);

module.exports = router;