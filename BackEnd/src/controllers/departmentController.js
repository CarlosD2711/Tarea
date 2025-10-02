const Department = require('../models/Department');

class DepartmentController {

  // GET - Obtener todos los departamentos
  static async getAllDepartments(req, res) {
    try {
      const { 
        active,
        withMunicipalities,
        limit = 50,
        offset = 0
      } = req.query;

      console.log('🔄 Obteniendo departamentos con filtros:', req.query);

      const filters = {
        active: active !== undefined ? active === 'true' : null,
        withMunicipalities: withMunicipalities === 'true',
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset)
      };

      const departments = await Department.getAll(filters);

      console.log('✅ Departamentos obtenidos:', { count: departments.length });

      return res.status(200).json({
        success: true,
        message: 'Departamentos obtenidos exitosamente',
        data: {
          departments,
          pagination: {
            limit: filters.limit,
            offset: filters.offset,
            count: departments.length
          }
        }
      });

    } catch (error) {
      console.error('Error obteniendo departamentos:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener departamentos'
      });
    }
  }

  // GET - Obtener departamento por ID
  static async getDepartmentById(req, res) {
    try {
      const { id } = req.params;
      const { withMunicipalities } = req.query;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del departamento debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo departamento:', id);

      const department = await Department.getById(parseInt(id));

      if (!department) {
        console.log('❌ Departamento no encontrado:', id);
        return res.status(404).json({
          success: false,
          error: 'Departamento no encontrado',
          message: `No se encontró un departamento con ID ${id}`
        });
      }

      // Si se solicitan municipios, obtenerlos
      if (withMunicipalities === 'true') {
        const municipalities = await Department.getMunicipalities(parseInt(id));
        department.municipalities = municipalities;
      }

      console.log('✅ Departamento obtenido:', { id, name: department.name_department });

      return res.status(200).json({
        success: true,
        message: 'Departamento obtenido exitosamente',
        data: { department }
      });

    } catch (error) {
      console.error('Error obteniendo departamento:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener departamento'
      });
    }
  }

  // GET - Obtener municipios de un departamento
  static async getDepartmentMunicipalities(req, res) {
    try {
      const { id } = req.params;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del departamento debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo municipios del departamento:', id);

      // Verificar que el departamento existe
      const department = await Department.getById(parseInt(id));
      if (!department) {
        return res.status(404).json({
          success: false,
          error: 'Departamento no encontrado',
          message: `No se encontró un departamento con ID ${id}`
        });
      }

      const municipalities = await Department.getMunicipalities(parseInt(id));

      console.log('✅ Municipios obtenidos:', { 
        departmentId: id, 
        count: municipalities.length 
      });

      return res.status(200).json({
        success: true,
        message: 'Municipios obtenidos exitosamente',
        data: {
          departmentId: parseInt(id),
          departmentName: department.name_department,
          municipalities
        }
      });

    } catch (error) {
      console.error('Error obteniendo municipios:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener municipios del departamento'
      });
    }
  }

  // POST - Crear nuevo departamento
  static async createDepartment(req, res) {
    try {
      const { name_department, active_department = true } = req.body;
      const userId = req.user?.id || 1; // ID del usuario autenticado

      // Validaciones
      if (!name_department || name_department.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre del departamento es requerido'
        });
      }

      if (name_department.length > 100) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre del departamento no puede exceder 100 caracteres'
        });
      }

      console.log('🔄 Creando departamento:', { name_department });

      const departmentData = {
        name_department: name_department.trim(),
        active_department,
        idcreate_user_department: userId
      };

      const newDepartment = await Department.create(departmentData);

      console.log('✅ Departamento creado:', { 
        id: newDepartment.id_department, 
        name: newDepartment.name_department 
      });

      return res.status(201).json({
        success: true,
        message: 'Departamento creado exitosamente',
        data: { department: newDepartment }
      });

    } catch (error) {
      console.error('Error creando departamento:', error);

      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
          success: false,
          error: 'Departamento duplicado',
          message: 'Ya existe un departamento con ese nombre'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al crear departamento'
      });
    }
  }

  // PUT - Actualizar departamento completo
  static async updateDepartment(req, res) {
    try {
      const { id } = req.params;
      const { name_department, active_department } = req.body;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del departamento debe ser un número válido'
        });
      }

      // Validaciones
      if (!name_department || name_department.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre del departamento es requerido'
        });
      }

      if (name_department.length > 100) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre del departamento no puede exceder 100 caracteres'
        });
      }

      console.log('🔄 Actualizando departamento:', id);

      // Verificar que existe
      const existingDepartment = await Department.getById(parseInt(id));
      if (!existingDepartment) {
        return res.status(404).json({
          success: false,
          error: 'Departamento no encontrado',
          message: `No se encontró un departamento con ID ${id}`
        });
      }

      const departmentData = {
        name_department: name_department.trim(),
        active_department: active_department !== undefined ? active_department : existingDepartment.active_department,
        idupdater_user_department: userId
      };

      const updatedDepartment = await Department.update(parseInt(id), departmentData);

      console.log('✅ Departamento actualizado:', { 
        id, 
        name: updatedDepartment.name_department 
      });

      return res.status(200).json({
        success: true,
        message: 'Departamento actualizado exitosamente',
        data: { department: updatedDepartment }
      });

    } catch (error) {
      console.error('Error actualizando departamento:', error);

      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
          success: false,
          error: 'Departamento duplicado',
          message: 'Ya existe un departamento con ese nombre'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al actualizar departamento'
      });
    }
  }

  // PATCH - Actualización parcial del departamento
  static async patchDepartment(req, res) {
    try {
      const { id } = req.params;
      const updates = req.body;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del departamento debe ser un número válido'
        });
      }

      console.log('🔄 Actualizando parcialmente departamento:', id);

      // Verificar que existe
      const existingDepartment = await Department.getById(parseInt(id));
      if (!existingDepartment) {
        return res.status(404).json({
          success: false,
          error: 'Departamento no encontrado',
          message: `No se encontró un departamento con ID ${id}`
        });
      }

      // Validar campos si están presentes
      if (updates.name_department !== undefined) {
        if (!updates.name_department || updates.name_department.trim().length === 0) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El nombre del departamento no puede estar vacío'
          });
        }
        if (updates.name_department.length > 100) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El nombre del departamento no puede exceder 100 caracteres'
          });
        }
        updates.name_department = updates.name_department.trim();
      }

      updates.idupdater_user_department = userId;

      const updatedDepartment = await Department.update(parseInt(id), {
        ...existingDepartment,
        ...updates
      });

      console.log('✅ Departamento actualizado parcialmente:', { 
        id, 
        name: updatedDepartment.name_department 
      });

      return res.status(200).json({
        success: true,
        message: 'Departamento actualizado exitosamente',
        data: { department: updatedDepartment }
      });

    } catch (error) {
      console.error('Error actualizando departamento:', error);

      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
          success: false,
          error: 'Departamento duplicado',
          message: 'Ya existe un departamento con ese nombre'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al actualizar departamento'
      });
    }
  }

  // DELETE - Eliminar departamento
  static async deleteDepartment(req, res) {
    try {
      const { id } = req.params;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del departamento debe ser un número válido'
        });
      }

      console.log('🔄 Eliminando departamento:', id);

      // Verificar que existe
      const existingDepartment = await Department.getById(parseInt(id));
      if (!existingDepartment) {
        return res.status(404).json({
          success: false,
          error: 'Departamento no encontrado',
          message: `No se encontró un departamento con ID ${id}`
        });
      }

      // Verificar si tiene municipios asociados
      const municipalities = await Department.getMunicipalities(parseInt(id));
      if (municipalities.length > 0) {
        return res.status(409).json({
          success: false,
          error: 'Departamento con dependencias',
          message: 'No se puede eliminar el departamento porque tiene municipios asociados'
        });
      }

      const deleted = await Department.delete(parseInt(id));

      if (!deleted) {
        return res.status(500).json({
          success: false,
          error: 'Error interno',
          message: 'No se pudo eliminar el departamento'
        });
      }

      console.log('✅ Departamento eliminado:', { 
        id, 
        name: existingDepartment.name_department 
      });

      return res.status(200).json({
        success: true,
        message: 'Departamento eliminado exitosamente',
        data: { 
          deletedDepartment: {
            id: parseInt(id),
            name: existingDepartment.name_department
          }
        }
      });

    } catch (error) {
      console.error('Error eliminando departamento:', error);

      if (error.code === 'ER_ROW_IS_REFERENCED_2') {
        return res.status(409).json({
          success: false,
          error: 'Departamento con dependencias',
          message: 'No se puede eliminar el departamento porque tiene registros asociados'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al eliminar departamento'
      });
    }
  }

  // PATCH - Activar/Desactivar departamento
  static async toggleDepartmentStatus(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del departamento debe ser un número válido'
        });
      }

      console.log('🔄 Cambiando estado del departamento:', id);

      const department = await Department.getById(parseInt(id));
      if (!department) {
        return res.status(404).json({
          success: false,
          error: 'Departamento no encontrado',
          message: `No se encontró un departamento con ID ${id}`
        });
      }

      const updatedDepartment = await Department.update(parseInt(id), {
        ...department,
        active_department: !department.active_department,
        idupdater_user_department: userId
      });

      console.log('✅ Estado del departamento cambiado:', { 
        id, 
        active: updatedDepartment.active_department 
      });

      return res.status(200).json({
        success: true,
        message: `Departamento ${updatedDepartment.active_department ? 'activado' : 'desactivado'} exitosamente`,
        data: { department: updatedDepartment }
      });

    } catch (error) {
      console.error('Error cambiando estado del departamento:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al cambiar estado del departamento'
      });
    }
  }
}

module.exports = DepartmentController;