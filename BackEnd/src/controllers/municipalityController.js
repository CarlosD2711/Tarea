const Municipality = require('../models/Municipality');

class MunicipalityController {

  // GET - Obtener todos los municipios
  static async getAllMunicipalities(req, res) {
    try {
      const { 
        active,
        departmentId,
        limit = 50,
        offset = 0
      } = req.query;

      console.log('🔄 Obteniendo municipios con filtros:', req.query);

      const filters = {
        active: active !== undefined ? active === 'true' : null,
        departmentId: departmentId ? parseInt(departmentId) : null,
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset)
      };

      const municipalities = await Municipality.getAll(filters);

      console.log('✅ Municipios obtenidos:', { count: municipalities.length });

      return res.status(200).json({
        success: true,
        message: 'Municipios obtenidos exitosamente',
        data: {
          municipalities,
          pagination: {
            limit: filters.limit,
            offset: filters.offset,
            count: municipalities.length
          }
        }
      });

    } catch (error) {
      console.error('Error obteniendo municipios:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener municipios'
      });
    }
  }

  // GET - Obtener municipio por ID
  static async getMunicipalityById(req, res) {
    try {
      const { id } = req.params;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del municipio debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo municipio:', id);

      const municipality = await Municipality.getById(parseInt(id));

      if (!municipality) {
        console.log('❌ Municipio no encontrado:', id);
        return res.status(404).json({
          success: false,
          error: 'Municipio no encontrado',
          message: `No se encontró un municipio con ID ${id}`
        });
      }

      console.log('✅ Municipio obtenido:', { id, name: municipality.name_municipality });

      return res.status(200).json({
        success: true,
        message: 'Municipio obtenido exitosamente',
        data: { municipality }
      });

    } catch (error) {
      console.error('Error obteniendo municipio:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener municipio'
      });
    }
  }

  // GET - Obtener municipios por departamento
  static async getMunicipalitiesByDepartment(req, res) {
    try {
      const { departmentId } = req.params;
      const { active } = req.query;

      if (!departmentId || isNaN(departmentId)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del departamento debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo municipios del departamento:', departmentId);

      const filters = {
        active: active !== undefined ? active === 'true' : null
      };

      const municipalities = await Municipality.getByDepartment(parseInt(departmentId), filters);

      console.log('✅ Municipios obtenidos:', { 
        departmentId, 
        count: municipalities.length 
      });

      return res.status(200).json({
        success: true,
        message: 'Municipios obtenidos exitosamente',
        data: {
          departmentId: parseInt(departmentId),
          municipalities
        }
      });

    } catch (error) {
      console.error('Error obteniendo municipios por departamento:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener municipios del departamento'
      });
    }
  }

  // POST - Crear nuevo municipio
  static async createMunicipality(req, res) {
    try {
      const { 
        name_municipality, 
        id_department_municipality,
        active_municipality = true 
      } = req.body;
      const userId = req.user?.id || 1;

      // Validaciones
      if (!name_municipality || name_municipality.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre del municipio es requerido'
        });
      }

      if (!id_department_municipality || isNaN(id_department_municipality)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID del departamento es requerido y debe ser un número válido'
        });
      }

      if (name_municipality.length > 100) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre del municipio no puede exceder 100 caracteres'
        });
      }

      console.log('🔄 Creando municipio:', { name_municipality, departmentId: id_department_municipality });

      const municipalityData = {
        name_municipality: name_municipality.trim(),
        id_department_municipality: parseInt(id_department_municipality),
        active_municipality,
        idcreate_user_municipality: userId
      };

      const newMunicipality = await Municipality.create(municipalityData);

      console.log('✅ Municipio creado:', { 
        id: newMunicipality.id_municipality, 
        name: newMunicipality.name_municipality 
      });

      return res.status(201).json({
        success: true,
        message: 'Municipio creado exitosamente',
        data: { municipality: newMunicipality }
      });

    } catch (error) {
      console.error('Error creando municipio:', error);

      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
          success: false,
          error: 'Municipio duplicado',
          message: 'Ya existe un municipio con ese nombre en el departamento'
        });
      }

      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({
          success: false,
          error: 'Departamento inválido',
          message: 'El departamento especificado no existe'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al crear municipio'
      });
    }
  }

  // PUT - Actualizar municipio completo
  static async updateMunicipality(req, res) {
    try {
      const { id } = req.params;
      const { 
        name_municipality, 
        id_department_municipality,
        active_municipality 
      } = req.body;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del municipio debe ser un número válido'
        });
      }

      // Validaciones
      if (!name_municipality || name_municipality.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre del municipio es requerido'
        });
      }

      if (!id_department_municipality || isNaN(id_department_municipality)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID del departamento es requerido y debe ser un número válido'
        });
      }

      if (name_municipality.length > 100) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre del municipio no puede exceder 100 caracteres'
        });
      }

      console.log('🔄 Actualizando municipio:', id);

      // Verificar que existe
      const existingMunicipality = await Municipality.getById(parseInt(id));
      if (!existingMunicipality) {
        return res.status(404).json({
          success: false,
          error: 'Municipio no encontrado',
          message: `No se encontró un municipio con ID ${id}`
        });
      }

      const municipalityData = {
        name_municipality: name_municipality.trim(),
        id_department_municipality: parseInt(id_department_municipality),
        active_municipality: active_municipality !== undefined ? active_municipality : existingMunicipality.active_municipality,
        idupdater_user_municipality: userId
      };

      const updatedMunicipality = await Municipality.update(parseInt(id), municipalityData);

      console.log('✅ Municipio actualizado:', { 
        id, 
        name: updatedMunicipality.name_municipality 
      });

      return res.status(200).json({
        success: true,
        message: 'Municipio actualizado exitosamente',
        data: { municipality: updatedMunicipality }
      });

    } catch (error) {
      console.error('Error actualizando municipio:', error);

      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
          success: false,
          error: 'Municipio duplicado',
          message: 'Ya existe un municipio con ese nombre en el departamento'
        });
      }

      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({
          success: false,
          error: 'Departamento inválido',
          message: 'El departamento especificado no existe'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al actualizar municipio'
      });
    }
  }

  // PATCH - Actualización parcial del municipio
  static async patchMunicipality(req, res) {
    try {
      const { id } = req.params;
      const updates = req.body;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del municipio debe ser un número válido'
        });
      }

      console.log('🔄 Actualizando parcialmente municipio:', id);

      // Verificar que existe
      const existingMunicipality = await Municipality.getById(parseInt(id));
      if (!existingMunicipality) {
        return res.status(404).json({
          success: false,
          error: 'Municipio no encontrado',
          message: `No se encontró un municipio con ID ${id}`
        });
      }

      // Validar campos si están presentes
      if (updates.name_municipality !== undefined) {
        if (!updates.name_municipality || updates.name_municipality.trim().length === 0) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El nombre del municipio no puede estar vacío'
          });
        }
        if (updates.name_municipality.length > 100) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El nombre del municipio no puede exceder 100 caracteres'
          });
        }
        updates.name_municipality = updates.name_municipality.trim();
      }

      if (updates.id_department_municipality !== undefined) {
        if (!updates.id_department_municipality || isNaN(updates.id_department_municipality)) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El ID del departamento debe ser un número válido'
          });
        }
        updates.id_department_municipality = parseInt(updates.id_department_municipality);
      }

      updates.idupdater_user_municipality = userId;

      const updatedMunicipality = await Municipality.update(parseInt(id), {
        ...existingMunicipality,
        ...updates
      });

      console.log('✅ Municipio actualizado parcialmente:', { 
        id, 
        name: updatedMunicipality.name_municipality 
      });

      return res.status(200).json({
        success: true,
        message: 'Municipio actualizado exitosamente',
        data: { municipality: updatedMunicipality }
      });

    } catch (error) {
      console.error('Error actualizando municipio:', error);

      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
          success: false,
          error: 'Municipio duplicado',
          message: 'Ya existe un municipio con ese nombre en el departamento'
        });
      }

      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({
          success: false,
          error: 'Departamento inválido',
          message: 'El departamento especificado no existe'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al actualizar municipio'
      });
    }
  }

  // DELETE - Eliminar municipio
  static async deleteMunicipality(req, res) {
    try {
      const { id } = req.params;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del municipio debe ser un número válido'
        });
      }

      console.log('🔄 Eliminando municipio:', id);

      // Verificar que existe
      const existingMunicipality = await Municipality.getById(parseInt(id));
      if (!existingMunicipality) {
        return res.status(404).json({
          success: false,
          error: 'Municipio no encontrado',
          message: `No se encontró un municipio con ID ${id}`
        });
      }

      const deleted = await Municipality.delete(parseInt(id));

      if (!deleted) {
        return res.status(500).json({
          success: false,
          error: 'Error interno',
          message: 'No se pudo eliminar el municipio'
        });
      }

      console.log('✅ Municipio eliminado:', { 
        id, 
        name: existingMunicipality.name_municipality 
      });

      return res.status(200).json({
        success: true,
        message: 'Municipio eliminado exitosamente',
        data: { 
          deletedMunicipality: {
            id: parseInt(id),
            name: existingMunicipality.name_municipality
          }
        }
      });

    } catch (error) {
      console.error('Error eliminando municipio:', error);

      if (error.code === 'ER_ROW_IS_REFERENCED_2') {
        return res.status(409).json({
          success: false,
          error: 'Municipio con dependencias',
          message: 'No se puede eliminar el municipio porque tiene registros asociados'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al eliminar municipio'
      });
    }
  }

  // PATCH - Activar/Desactivar municipio
  static async toggleMunicipalityStatus(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del municipio debe ser un número válido'
        });
      }

      console.log('🔄 Cambiando estado del municipio:', id);

      const municipality = await Municipality.getById(parseInt(id));
      if (!municipality) {
        return res.status(404).json({
          success: false,
          error: 'Municipio no encontrado',
          message: `No se encontró un municipio con ID ${id}`
        });
      }

      const updatedMunicipality = await Municipality.update(parseInt(id), {
        ...municipality,
        active_municipality: !municipality.active_municipality,
        idupdater_user_municipality: userId
      });

      console.log('✅ Estado del municipio cambiado:', { 
        id, 
        active: updatedMunicipality.active_municipality 
      });

      return res.status(200).json({
        success: true,
        message: `Municipio ${updatedMunicipality.active_municipality ? 'activado' : 'desactivado'} exitosamente`,
        data: { municipality: updatedMunicipality }
      });

    } catch (error) {
      console.error('Error cambiando estado del municipio:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al cambiar estado del municipio'
      });
    }
  }
}

module.exports = MunicipalityController;