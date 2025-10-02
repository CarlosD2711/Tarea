const express = require('express');
const ReportController = require('../controllers/reportController');
const { sanitizeStrings } = require('../middleware/validation');

const router = express.Router();

/**
 * @route   GET /api/reports
 * @desc    Obtener todos los reportes con filtros opcionales
 * @access  Public
 * @query   {
 *   patientId?: number,
 *   appointmentId?: number,
 *   userId?: number,
 *   startDate?: string,
 *   endDate?: string,
 *   search?: string,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/', sanitizeStrings, ReportController.getAllReports);

/**
 * @route   GET /api/reports/search
 * @desc    Buscar reportes por contenido
 * @access  Public
 * @query   {
 *   q: string (required),
 *   patientId?: number,
 *   userId?: number,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/search', sanitizeStrings, ReportController.searchReports);

/**
 * @route   GET /api/reports/patient/:patientId
 * @desc    Obtener reportes de un paciente específico
 * @access  Public
 * @params  patientId: number
 * @query   {
 *   startDate?: string,
 *   endDate?: string,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/patient/:patientId', ReportController.getReportsByPatient);

/**
 * @route   GET /api/reports/appointment/:appointmentId
 * @desc    Obtener reportes de una cita específica
 * @access  Public
 * @params  appointmentId: number
 * @query   {
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/appointment/:appointmentId', ReportController.getReportsByAppointment);

/**
 * @route   GET /api/reports/user/:userId
 * @desc    Obtener reportes creados por un usuario específico
 * @access  Public
 * @params  userId: number
 * @query   {
 *   startDate?: string,
 *   endDate?: string,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/user/:userId', ReportController.getReportsByUser);

/**
 * @route   GET /api/reports/:id
 * @desc    Obtener un reporte específico por ID
 * @access  Public
 * @params  id: number
 */
router.get('/:id', ReportController.getReportById);

/**
 * @route   POST /api/reports
 * @desc    Crear un nuevo reporte
 * @access  Public
 * @body    {
 *   appointmentId: number (required),
 *   patientId: number (required),
 *   userId: number (required),
 *   content: string (required),
 *   diagnosis?: string,
 *   treatment?: string,
 *   observations?: string
 * }
 */
router.post('/', sanitizeStrings, ReportController.createReport);

/**
 * @route   PUT /api/reports/:id
 * @desc    Actualizar completamente un reporte
 * @access  Public
 * @params  id: number
 * @body    {
 *   appointmentId: number (required),
 *   patientId: number (required),
 *   userId: number (required),
 *   content: string (required),
 *   diagnosis?: string,
 *   treatment?: string,
 *   observations?: string
 * }
 */
router.put('/:id', sanitizeStrings, ReportController.updateReport);

/**
 * @route   PATCH /api/reports/:id
 * @desc    Actualizar parcialmente un reporte
 * @access  Public
 * @params  id: number
 * @body    {
 *   appointmentId?: number,
 *   patientId?: number,
 *   userId?: number,
 *   content?: string,
 *   diagnosis?: string,
 *   treatment?: string,
 *   observations?: string
 * }
 */
router.patch('/:id', sanitizeStrings, ReportController.patchReport);

/**
 * @route   DELETE /api/reports/:id
 * @desc    Eliminar un reporte
 * @access  Public
 * @params  id: number
 */
router.delete('/:id', ReportController.deleteReport);

module.exports = router;