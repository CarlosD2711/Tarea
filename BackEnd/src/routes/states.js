const express = require('express');
const StateController = require('../controllers/stateController');
const { sanitizeStrings } = require('../middleware/validation');

const router = express.Router();

/**
 * @route   GET /api/states
 * @desc    Obtener todos los estados con filtros opcionales
 * @access  Public
 * @query   {
 *   active?: boolean,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/', sanitizeStrings, StateController.getAllStates);

/**
 * @route   GET /api/states/:id
 * @desc    Obtener un estado específico por ID
 * @access  Public
 * @params  id: number
 */
router.get('/:id', StateController.getStateById);

/**
 * @route   POST /api/states
 * @desc    Crear un nuevo estado
 * @access  Public
 * @body    {
 *   name: string (required),
 *   description?: string
 * }
 */
router.post('/', sanitizeStrings, StateController.createState);

/**
 * @route   PUT /api/states/:id
 * @desc    Actualizar completamente un estado
 * @access  Public
 * @params  id: number
 * @body    {
 *   name: string (required),
 *   description?: string
 * }
 */
router.put('/:id', sanitizeStrings, StateController.updateState);

/**
 * @route   PATCH /api/states/:id
 * @desc    Actualizar parcialmente un estado
 * @access  Public
 * @params  id: number
 * @body    {
 *   name?: string,
 *   description?: string
 * }
 */
router.patch('/:id', sanitizeStrings, StateController.patchState);

/**
 * @route   PATCH /api/states/:id/toggle-status
 * @desc    Alternar el estado activo/inactivo de un estado
 * @access  Public
 * @params  id: number
 */
router.patch('/:id/toggle-status', StateController.toggleStateStatus);

/**
 * @route   DELETE /api/states/:id
 * @desc    Eliminar un estado
 * @access  Public
 * @params  id: number
 */
router.delete('/:id', StateController.deleteState);

module.exports = router;