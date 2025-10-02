const express = require('express');
const EmployeeController = require('../controllers/employeeController');
const { sanitizeStrings } = require('../middleware/validation');

const router = express.Router();

/**
 * @route   GET /api/employees
 * @desc    Obtener todos los empleados con filtros opcionales
 * @access  Public
 * @query   {
 *   active?: boolean,
 *   branch?: number,
 *   area?: number,
 *   limit?: number,
 *   offset?: number
 * }
 */
router.get('/', sanitizeStrings, EmployeeController.getAllEmployees);

/**
 * @route   GET /api/employees/:id
 * @desc    Obtener empleado por ID
 * @access  Public
 */
router.get('/:id', EmployeeController.getEmployeeById);

/**
 * @route   POST /api/employees
 * @desc    Crear nuevo empleado
 * @access  Private
 */
router.post('/', sanitizeStrings, EmployeeController.createEmployee);

/**
 * @route   PUT /api/employees/:id
 * @desc    Actualizar empleado
 * @access  Private
 */
router.put('/:id', sanitizeStrings, EmployeeController.updateEmployee);

/**
 * @route   DELETE /api/employees/:id
 * @desc    Eliminar empleado
 * @access  Private
 */
router.delete('/:id', EmployeeController.deleteEmployee);

/**
 * @route   GET /api/employees/branch/:branchId
 * @desc    Obtener empleados por sucursal
 * @access  Public
 */
router.get('/branch/:branchId', EmployeeController.getEmployeesByBranch);

/**
 * @route   GET /api/employees/area/:areaId
 * @desc    Obtener empleados por área
 * @access  Public
 */
router.get('/area/:areaId', EmployeeController.getEmployeesByArea);

module.exports = router;