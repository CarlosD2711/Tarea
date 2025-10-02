const express = require('express');
const TokenController = require('../controllers/tokenController');
const { sanitizeStrings } = require('../middleware/validation');

const router = express.Router();

/**
 * @route   GET /api/tokens
 * @desc    Obtener todos los tokens con filtros opcionales
 * @access  Private
 * @query   {
 *   user?: number,
 *   active?: boolean,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/', sanitizeStrings, TokenController.getAllTokens);

/**
 * @route   GET /api/tokens/:id
 * @desc    Obtener token por ID
 * @access  Private
 */
router.get('/:id', TokenController.getTokenById);

/**
 * @route   POST /api/tokens
 * @desc    Crear nuevo token
 * @access  Private
 */
router.post('/', sanitizeStrings, TokenController.createToken);

/**
 * @route   PUT /api/tokens/:id
 * @desc    Actualizar token
 * @access  Private
 */
router.put('/:id', sanitizeStrings, TokenController.updateToken);

/**
 * @route   DELETE /api/tokens/:id
 * @desc    Eliminar token
 * @access  Private
 */
router.delete('/:id', TokenController.deleteToken);

/**
 * @route   GET /api/tokens/user/:userId
 * @desc    Obtener tokens por usuario
 * @access  Private
 */
router.get('/user/:userId', TokenController.getTokensByUser);

/**
 * @route   POST /api/tokens/validate
 * @desc    Validar token
 * @access  Public
 */
router.post('/validate', sanitizeStrings, TokenController.validateToken);

/**
 * @route   POST /api/tokens/revoke
 * @desc    Revocar token
 * @access  Private
 */
router.post('/revoke', sanitizeStrings, TokenController.revokeToken);

module.exports = router;