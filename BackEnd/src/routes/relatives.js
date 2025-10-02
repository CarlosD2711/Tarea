const express = require('express');
const RelativeController = require('../controllers/relativeController');
const { sanitizeStrings } = require('../middleware/validation');

const router = express.Router();

/**
 * @route   GET /api/relatives
 * @desc    Obtener todos los familiares con filtros opcionales
 * @access  Public
 * @query   {
 *   patientId?: number,
 *   search?: string,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/', sanitizeStrings, RelativeController.getAllRelatives);

/**
 * @route   GET /api/relatives/search
 * @desc    Buscar familiares por nombre
 * @access  Public
 * @query   {
 *   q: string (required),
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/search', sanitizeStrings, RelativeController.searchRelatives);

/**
 * @route   GET /api/relatives/patient/:patientId
 * @desc    Obtener familiares de un paciente específico
 * @access  Public
 * @params  patientId: number
 * @query   {
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/patient/:patientId', RelativeController.getRelativesByPatient);

/**
 * @route   GET /api/relatives/:id
 * @desc    Obtener un familiar específico por ID
 * @access  Public
 * @params  id: number
 */
router.get('/:id', RelativeController.getRelativeById);

/**
 * @route   POST /api/relatives
 * @desc    Crear un nuevo familiar
 * @access  Public
 * @body    {
 *   patientId: number (required),
 *   name: string (required),
 *   lastname: string (required),
 *   relationship: string (required),
 *   phone?: string,
 *   email?: string,
 *   address?: string
 * }
 */
router.post('/', sanitizeStrings, RelativeController.createRelative);

/**
 * @route   PUT /api/relatives/:id
 * @desc    Actualizar completamente un familiar
 * @access  Public
 * @params  id: number
 * @body    {
 *   patientId: number (required),
 *   name: string (required),
 *   lastname: string (required),
 *   relationship: string (required),
 *   phone?: string,
 *   email?: string,
 *   address?: string
 * }
 */
router.put('/:id', sanitizeStrings, RelativeController.updateRelative);

/**
 * @route   PATCH /api/relatives/:id
 * @desc    Actualizar parcialmente un familiar
 * @access  Public
 * @params  id: number
 * @body    {
 *   patientId?: number,
 *   name?: string,
 *   lastname?: string,
 *   relationship?: string,
 *   phone?: string,
 *   email?: string,
 *   address?: string
 * }
 */
router.patch('/:id', sanitizeStrings, RelativeController.patchRelative);

/**
 * @route   DELETE /api/relatives/:id
 * @desc    Eliminar un familiar
 * @access  Public
 * @params  id: number
 */
router.delete('/:id', RelativeController.deleteRelative);

module.exports = router;