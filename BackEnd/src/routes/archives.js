const express = require('express');
const ArchiveController = require('../controllers/archiveController');
const { sanitizeStrings } = require('../middleware/validation');

const router = express.Router();

/**
 * @route   GET /api/archives
 * @desc    Obtener todos los archivos con filtros opcionales
 * @access  Public
 * @query   {
 *   patient?: number,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/', sanitizeStrings, ArchiveController.getAllArchives);

/**
 * @route   GET /api/archives/:id
 * @desc    Obtener archivo por ID
 * @access  Public
 */
router.get('/:id', ArchiveController.getArchiveById);

/**
 * @route   POST /api/archives
 * @desc    Crear nuevo archivo
 * @access  Private
 */
router.post('/', sanitizeStrings, ArchiveController.createArchive);

/**
 * @route   PUT /api/archives/:id
 * @desc    Actualizar archivo
 * @access  Private
 */
router.put('/:id', sanitizeStrings, ArchiveController.updateArchive);

/**
 * @route   DELETE /api/archives/:id
 * @desc    Eliminar archivo
 * @access  Private
 */
router.delete('/:id', ArchiveController.deleteArchive);

/**
 * @route   GET /api/archives/patient/:patientId
 * @desc    Obtener archivos por paciente
 * @access  Public
 */
router.get('/patient/:patientId', ArchiveController.getArchivesByPatient);

module.exports = router;