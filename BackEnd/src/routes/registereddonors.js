const express = require('express');
const RegisteredDonorController = require('../controllers/registeredDonorController');
const { sanitizeStrings } = require('../middleware/validation');

const router = express.Router();

/**
 * @route   GET /api/registereddonors
 * @desc    Obtener todos los donadores registrados con filtros opcionales
 * @access  Public
 * @query   {
 *   country?: string,
 *   state?: string,
 *   city?: string,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/', sanitizeStrings, RegisteredDonorController.getAllRegisteredDonors);

/**
 * @route   GET /api/registereddonors/:id
 * @desc    Obtener donador registrado por ID
 * @access  Public
 */
router.get('/:id', RegisteredDonorController.getRegisteredDonorById);

/**
 * @route   POST /api/registereddonors
 * @desc    Crear nuevo donador registrado
 * @access  Public
 */
router.post('/', sanitizeStrings, RegisteredDonorController.createRegisteredDonor);

/**
 * @route   PUT /api/registereddonors/:id
 * @desc    Actualizar donador registrado
 * @access  Private
 */
router.put('/:id', sanitizeStrings, RegisteredDonorController.updateRegisteredDonor);

/**
 * @route   DELETE /api/registereddonors/:id
 * @desc    Eliminar donador registrado
 * @access  Private
 */
router.delete('/:id', RegisteredDonorController.deleteRegisteredDonor);

/**
 * @route   POST /api/registereddonors/login
 * @desc    Login de donador registrado
 * @access  Public
 */
router.post('/login', sanitizeStrings, RegisteredDonorController.loginRegisteredDonor);

/**
 * @route   GET /api/registereddonors/stats
 * @desc    Obtener estadísticas de donadores registrados
 * @access  Public
 */
router.get('/stats', RegisteredDonorController.getRegisteredDonorStats);

module.exports = router;