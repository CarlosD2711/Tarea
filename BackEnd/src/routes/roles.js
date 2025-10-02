const express = require('express');
const RoleController = require('../controllers/roleController');
const { sanitizeStrings } = require('../middleware/validation');

const router = express.Router();

/**
 * @route   GET /api/roles
 * @desc    Obtener todos los roles con filtros opcionales
 * @access  Public
 * @query   {
 *   active?: boolean,
 *   withUsers?: boolean,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/', sanitizeStrings, RoleController.getAllRoles);

/**
 * @route   GET /api/roles/name/:name
 * @desc    Obtener un rol por su nombre
 * @access  Public
 * @params  name: string
 */
router.get('/name/:name', sanitizeStrings, RoleController.getRoleByName);

/**
 * @route   GET /api/roles/:id/users
 * @desc    Obtener usuarios asociados a un rol específico
 * @access  Public
 * @params  id: number
 * @query   {
 *   active?: boolean,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/:id/users', RoleController.getUsersByRole);

/**
 * @route   GET /api/roles/:id
 * @desc    Obtener un rol específico por ID
 * @access  Public
 * @params  id: number
 * @query   withUsers?: boolean
 */
router.get('/:id', RoleController.getRoleById);

/**
 * @route   POST /api/roles
 * @desc    Crear un nuevo rol
 * @access  Public
 * @body    {
 *   name: string (required),
 *   description?: string
 * }
 */
router.post('/', sanitizeStrings, RoleController.createRole);

/**
 * @route   PUT /api/roles/:id
 * @desc    Actualizar completamente un rol
 * @access  Public
 * @params  id: number
 * @body    {
 *   name: string (required),
 *   description?: string
 * }
 */
router.put('/:id', sanitizeStrings, RoleController.updateRole);

/**
 * @route   PATCH /api/roles/:id
 * @desc    Actualizar parcialmente un rol
 * @access  Public
 * @params  id: number
 * @body    {
 *   name?: string,
 *   description?: string
 * }
 */
router.patch('/:id', sanitizeStrings, RoleController.patchRole);

/**
 * @route   PATCH /api/roles/:id/toggle-status
 * @desc    Alternar el estado activo/inactivo de un rol
 * @access  Public
 * @params  id: number
 */
router.patch('/:id/toggle-status', RoleController.toggleRoleStatus);

/**
 * @route   DELETE /api/roles/:id
 * @desc    Eliminar un rol
 * @access  Public
 * @params  id: number
 */
router.delete('/:id', RoleController.deleteRole);

module.exports = router;