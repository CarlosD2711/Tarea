const Employee = require('../models/Employee');

class EmployeeController {

  // Obtener todos los empleados
  static async getAllEmployees(req, res) {
    try {
      const { 
        active,
        branch,
        area,
        limit = 20,
        offset = 0
      } = req.query;

      console.log('🔄 Obteniendo empleados con filtros:', req.query);

      const filters = {
        active: active !== undefined ? active === 'true' : null,
        branch: branch ? parseInt(branch) : null,
        area: area ? parseInt(area) : null,
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset)
      };

      const result = await Employee.getAll(filters);

      console.log('✅ Empleados obtenidos:', { 
        count: result.employees?.length || result.length 
      });

      return res.status(200).json({
        success: true,
        message: 'Empleados obtenidos exitosamente',
        data: {
          employees: result.employees || result,
          pagination: result.total ? {
            total: result.total,
            limit: filters.limit,
            offset: filters.offset,
            totalPages: Math.ceil(result.total / filters.limit),
            currentPage: Math.floor(filters.offset / filters.limit) + 1
          } : null
        }
      });

    } catch (error) {
      console.error('Error obteniendo empleados:', error);

      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  // Obtener empleado por ID
  static async getEmployeeById(req, res) {
    try {
      const { id } = req.params;
      
      console.log('🔄 Obteniendo empleado por ID:', id);

      const employee = await Employee.getById(parseInt(id));

      if (!employee) {
        return res.status(404).json({
          success: false,
          message: 'Empleado no encontrado'
        });
      }

      console.log('✅ Empleado obtenido:', { id: employee.id_employee });

      return res.status(200).json({
        success: true,
        message: 'Empleado obtenido exitosamente',
        data: { employee }
      });

    } catch (error) {
      console.error('Error obteniendo empleado:', error);

      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  // Crear empleado
  static async createEmployee(req, res) {
    try {
      console.log('🔄 Creando empleado:', req.body);

      const employeeId = await Employee.create(req.body);

      console.log('✅ Empleado creado:', { id: employeeId });

      return res.status(201).json({
        success: true,
        message: 'Empleado creado exitosamente',
        data: { id: employeeId }
      });

    } catch (error) {
      console.error('Error creando empleado:', error);

      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  // Actualizar empleado
  static async updateEmployee(req, res) {
    try {
      const { id } = req.params;
      
      console.log('🔄 Actualizando empleado:', { id, data: req.body });

      const updated = await Employee.update(parseInt(id), req.body);

      if (!updated) {
        return res.status(404).json({
          success: false,
          message: 'Empleado no encontrado'
        });
      }

      console.log('✅ Empleado actualizado:', { id });

      return res.status(200).json({
        success: true,
        message: 'Empleado actualizado exitosamente'
      });

    } catch (error) {
      console.error('Error actualizando empleado:', error);

      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  // Eliminar empleado
  static async deleteEmployee(req, res) {
    try {
      const { id } = req.params;
      
      console.log('🔄 Eliminando empleado:', id);

      const deleted = await Employee.delete(parseInt(id));

      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Empleado no encontrado'
        });
      }

      console.log('✅ Empleado eliminado:', { id });

      return res.status(200).json({
        success: true,
        message: 'Empleado eliminado exitosamente'
      });

    } catch (error) {
      console.error('Error eliminando empleado:', error);

      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  // Obtener empleados por sucursal
  static async getEmployeesByBranch(req, res) {
    try {
      const { branchId } = req.params;
      
      console.log('🔄 Obteniendo empleados por sucursal:', branchId);

      const employees = await Employee.getByBranch(parseInt(branchId));

      console.log('✅ Empleados por sucursal obtenidos:', { count: employees.length });

      return res.status(200).json({
        success: true,
        message: 'Empleados por sucursal obtenidos exitosamente',
        data: { employees }
      });

    } catch (error) {
      console.error('Error obteniendo empleados por sucursal:', error);

      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  // Obtener empleados por área
  static async getEmployeesByArea(req, res) {
    try {
      const { areaId } = req.params;
      
      console.log('🔄 Obteniendo empleados por área:', areaId);

      const employees = await Employee.getByArea(parseInt(areaId));

      console.log('✅ Empleados por área obtenidos:', { count: employees.length });

      return res.status(200).json({
        success: true,
        message: 'Empleados por área obtenidos exitosamente',
        data: { employees }
      });

    } catch (error) {
      console.error('Error obteniendo empleados por área:', error);

      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
}

module.exports = EmployeeController;