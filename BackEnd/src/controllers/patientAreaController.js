const PatientArea = require('../models/PatientArea');

class PatientAreaController {

  // GET - Obtener todas las asignaciones paciente-área
  static async getAllPatientAreas(req, res) {
    try {
      const { 
        patientId,
        areaId,
        active,
        withStats,
        limit = 50,
        offset = 0
      } = req.query;

      console.log('🔄 Obteniendo asignaciones paciente-área con filtros:', req.query);

      const filters = {
        patientId: patientId ? parseInt(patientId) : null,
        areaId: areaId ? parseInt(areaId) : null,
        active: active !== undefined ? active === 'true' : null,
        withStats: withStats === 'true',
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset)
      };

      let patientAreas;

      if (filters.patientId && filters.areaId) {
        // Buscar asignación específica
        const assignment = await PatientArea.findByPatientAndArea(filters.patientId, filters.areaId);
        patientAreas = assignment ? [assignment] : [];
      } else if (filters.patientId) {
        if (filters.active === true) {
          patientAreas = await PatientArea.getActiveByPatient(filters.patientId, filters);
        } else {
          patientAreas = await PatientArea.getByPatient(filters.patientId, filters);
        }
      } else if (filters.areaId) {
        if (filters.active === true) {
          patientAreas = await PatientArea.getActiveByArea(filters.areaId, filters);
        } else {
          patientAreas = await PatientArea.getByArea(filters.areaId, filters);
        }
      } else {
        patientAreas = await PatientArea.getAll(filters);
      }

      // Obtener estadísticas si se solicitan
      let stats = null;
      if (filters.withStats) {
        const totalCount = await PatientArea.getPatientAreasCount();
        const statusStats = await PatientArea.getPatientsByAreaStatus();
        stats = {
          totalAssignments: totalCount,
          byStatus: statusStats
        };
      }

      console.log('✅ Asignaciones paciente-área obtenidas:', { count: patientAreas.length });

      return res.status(200).json({
        success: true,
        message: 'Asignaciones paciente-área obtenidas exitosamente',
        data: {
          patientAreas,
          stats,
          pagination: {
            limit: filters.limit,
            offset: filters.offset,
            count: patientAreas.length
          },
          filters: {
            patientId: filters.patientId,
            areaId: filters.areaId,
            active: filters.active,
            withStats: filters.withStats
          }
        }
      });

    } catch (error) {
      console.error('Error obteniendo asignaciones paciente-área:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener asignaciones paciente-área'
      });
    }
  }

  // GET - Obtener asignación por ID
  static async getPatientAreaById(req, res) {
    try {
      const { id } = req.params;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID de la asignación debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo asignación paciente-área:', id);

      const patientArea = await PatientArea.getById(parseInt(id));

      if (!patientArea) {
        console.log('❌ Asignación no encontrada:', id);
        return res.status(404).json({
          success: false,
          error: 'Asignación no encontrada',
          message: `No se encontró una asignación con ID ${id}`
        });
      }

      console.log('✅ Asignación obtenida:', { 
        id, 
        patient: patientArea.patient_name,
        area: patientArea.area_name,
        active: patientArea.active_patient_area
      });

      return res.status(200).json({
        success: true,
        message: 'Asignación paciente-área obtenida exitosamente',
        data: { patientArea }
      });

    } catch (error) {
      console.error('Error obteniendo asignación paciente-área:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener asignación paciente-área'
      });
    }
  }

  // GET - Obtener asignaciones por paciente
  static async getPatientAreasByPatient(req, res) {
    try {
      const { patientId } = req.params;
      const { active, limit = 50, offset = 0 } = req.query;

      if (!patientId || isNaN(patientId)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del paciente debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo asignaciones del paciente:', patientId);

      const filters = {
        active: active !== undefined ? active === 'true' : null,
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset)
      };

      let patientAreas;
      if (filters.active === true) {
        patientAreas = await PatientArea.getActiveByPatient(parseInt(patientId), filters);
      } else {
        patientAreas = await PatientArea.getByPatient(parseInt(patientId), filters);
      }

      console.log('✅ Asignaciones del paciente obtenidas:', { 
        patientId, 
        count: patientAreas.length 
      });

      return res.status(200).json({
        success: true,
        message: 'Asignaciones del paciente obtenidas exitosamente',
        data: {
          patientId: parseInt(patientId),
          patientAreas,
          pagination: {
            limit: filters.limit,
            offset: filters.offset,
            count: patientAreas.length
          },
          filters: {
            active: filters.active
          }
        }
      });

    } catch (error) {
      console.error('Error obteniendo asignaciones del paciente:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener asignaciones del paciente'
      });
    }
  }

  // GET - Obtener asignaciones por área
  static async getPatientAreasByArea(req, res) {
    try {
      const { areaId } = req.params;
      const { active, limit = 50, offset = 0 } = req.query;

      if (!areaId || isNaN(areaId)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del área debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo asignaciones del área:', areaId);

      const filters = {
        active: active !== undefined ? active === 'true' : null,
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset)
      };

      let patientAreas;
      if (filters.active === true) {
        patientAreas = await PatientArea.getActiveByArea(parseInt(areaId), filters);
      } else {
        patientAreas = await PatientArea.getByArea(parseInt(areaId), filters);
      }

      console.log('✅ Asignaciones del área obtenidas:', { 
        areaId, 
        count: patientAreas.length 
      });

      return res.status(200).json({
        success: true,
        message: 'Asignaciones del área obtenidas exitosamente',
        data: {
          areaId: parseInt(areaId),
          patientAreas,
          pagination: {
            limit: filters.limit,
            offset: filters.offset,
            count: patientAreas.length
          },
          filters: {
            active: filters.active
          }
        }
      });

    } catch (error) {
      console.error('Error obteniendo asignaciones del área:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener asignaciones del área'
      });
    }
  }

  // GET - Verificar si existe asignación específica
  static async checkPatientAreaAssignment(req, res) {
    try {
      const { patientId, areaId } = req.params;

      if (!patientId || isNaN(patientId)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del paciente debe ser un número válido'
        });
      }

      if (!areaId || isNaN(areaId)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del área debe ser un número válido'
        });
      }

      console.log('🔄 Verificando asignación:', { patientId, areaId });

      const assignment = await PatientArea.findByPatientAndArea(parseInt(patientId), parseInt(areaId));

      console.log('✅ Verificación completada:', { 
        patientId, 
        areaId, 
        exists: !!assignment,
        active: assignment?.active_patient_area
      });

      return res.status(200).json({
        success: true,
        message: 'Verificación de asignación completada',
        data: {
          patientId: parseInt(patientId),
          areaId: parseInt(areaId),
          exists: !!assignment,
          assignment: assignment || null
        }
      });

    } catch (error) {
      console.error('Error verificando asignación:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al verificar asignación'
      });
    }
  }

  // POST - Crear nueva asignación paciente-área
  static async createPatientArea(req, res) {
    try {
      const { 
        id_patient_patient_area,
        id_area_patient_area,
        active_patient_area = true
      } = req.body;
      const userId = req.user?.id || 1;

      // Validaciones
      if (!id_patient_patient_area || isNaN(id_patient_patient_area)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID del paciente es requerido y debe ser un número válido'
        });
      }

      if (!id_area_patient_area || isNaN(id_area_patient_area)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID del área es requerido y debe ser un número válido'
        });
      }

      console.log('🔄 Creando asignación paciente-área:', { 
        patient: id_patient_patient_area,
        area: id_area_patient_area
      });

      // Verificar si ya existe la asignación
      const existingAssignment = await PatientArea.findByPatientAndArea(
        parseInt(id_patient_patient_area), 
        parseInt(id_area_patient_area)
      );

      if (existingAssignment) {
        return res.status(409).json({
          success: false,
          error: 'Asignación duplicada',
          message: 'Ya existe una asignación entre este paciente y área',
          data: { existingAssignment }
        });
      }

      const patientAreaData = {
        id_patient_patient_area: parseInt(id_patient_patient_area),
        id_area_patient_area: parseInt(id_area_patient_area),
        active_patient_area: active_patient_area === true || active_patient_area === 'true',
        idcreate_user_patient_area: userId
      };

      const newPatientArea = await PatientArea.create(patientAreaData);

      console.log('✅ Asignación paciente-área creada:', { 
        id: newPatientArea.id_patient_area,
        patient: newPatientArea.id_patient_patient_area,
        area: newPatientArea.id_area_patient_area
      });

      return res.status(201).json({
        success: true,
        message: 'Asignación paciente-área creada exitosamente',
        data: { patientArea: newPatientArea }
      });

    } catch (error) {
      console.error('Error creando asignación paciente-área:', error);

      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({
          success: false,
          error: 'Referencia inválida',
          message: 'El paciente o área especificado no existe'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al crear asignación paciente-área'
      });
    }
  }

  // POST - Asignar paciente a área (método de conveniencia)
  static async assignPatientToArea(req, res) {
    try {
      const { patientId, areaId } = req.body;
      const userId = req.user?.id || 1;

      if (!patientId || isNaN(patientId)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID del paciente es requerido y debe ser un número válido'
        });
      }

      if (!areaId || isNaN(areaId)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID del área es requerido y debe ser un número válido'
        });
      }

      console.log('🔄 Asignando paciente a área:', { patientId, areaId });

      const result = await PatientArea.assignPatientToArea(
        parseInt(patientId), 
        parseInt(areaId), 
        userId
      );

      console.log('✅ Paciente asignado a área:', { 
        patientId, 
        areaId, 
        assignmentId: result.id_patient_area
      });

      return res.status(201).json({
        success: true,
        message: 'Paciente asignado al área exitosamente',
        data: { assignment: result }
      });

    } catch (error) {
      console.error('Error asignando paciente a área:', error);

      if (error.message.includes('ya existe')) {
        return res.status(409).json({
          success: false,
          error: 'Asignación duplicada',
          message: error.message
        });
      }

      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({
          success: false,
          error: 'Referencia inválida',
          message: 'El paciente o área especificado no existe'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al asignar paciente al área'
      });
    }
  }

  // PUT - Actualizar asignación completa
  static async updatePatientArea(req, res) {
    try {
      const { id } = req.params;
      const { 
        id_patient_patient_area,
        id_area_patient_area,
        active_patient_area
      } = req.body;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID de la asignación debe ser un número válido'
        });
      }

      // Validaciones
      if (!id_patient_patient_area || isNaN(id_patient_patient_area)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID del paciente es requerido y debe ser un número válido'
        });
      }

      if (!id_area_patient_area || isNaN(id_area_patient_area)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID del área es requerido y debe ser un número válido'
        });
      }

      console.log('🔄 Actualizando asignación paciente-área:', id);

      // Verificar que existe
      const existingPatientArea = await PatientArea.getById(parseInt(id));
      if (!existingPatientArea) {
        return res.status(404).json({
          success: false,
          error: 'Asignación no encontrada',
          message: `No se encontró una asignación con ID ${id}`
        });
      }

      const patientAreaData = {
        id_patient_patient_area: parseInt(id_patient_patient_area),
        id_area_patient_area: parseInt(id_area_patient_area),
        active_patient_area: active_patient_area === true || active_patient_area === 'true',
        idupdater_user_patient_area: userId
      };

      const updatedPatientArea = await PatientArea.update(parseInt(id), patientAreaData);

      console.log('✅ Asignación paciente-área actualizada:', { 
        id, 
        patient: updatedPatientArea.id_patient_patient_area,
        area: updatedPatientArea.id_area_patient_area
      });

      return res.status(200).json({
        success: true,
        message: 'Asignación paciente-área actualizada exitosamente',
        data: { patientArea: updatedPatientArea }
      });

    } catch (error) {
      console.error('Error actualizando asignación paciente-área:', error);

      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({
          success: false,
          error: 'Referencia inválida',
          message: 'El paciente o área especificado no existe'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al actualizar asignación paciente-área'
      });
    }
  }

  // PATCH - Cambiar estado activo de la asignación
  static async togglePatientAreaStatus(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID de la asignación debe ser un número válido'
        });
      }

      console.log('🔄 Cambiando estado de asignación:', id);

      const result = await PatientArea.toggleActive(parseInt(id), userId);

      if (!result) {
        return res.status(404).json({
          success: false,
          error: 'Asignación no encontrada',
          message: `No se encontró una asignación con ID ${id}`
        });
      }

      console.log('✅ Estado de asignación cambiado:', { 
        id, 
        newStatus: result.active_patient_area
      });

      return res.status(200).json({
        success: true,
        message: `Asignación ${result.active_patient_area ? 'activada' : 'desactivada'} exitosamente`,
        data: { patientArea: result }
      });

    } catch (error) {
      console.error('Error cambiando estado de asignación:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al cambiar estado de asignación'
      });
    }
  }

  // DELETE - Eliminar asignación (remover paciente del área)
  static async removePatientFromArea(req, res) {
    try {
      const { patientId, areaId } = req.params;

      if (!patientId || isNaN(patientId)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del paciente debe ser un número válido'
        });
      }

      if (!areaId || isNaN(areaId)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del área debe ser un número válido'
        });
      }

      console.log('🔄 Removiendo paciente del área:', { patientId, areaId });

      const result = await PatientArea.removePatientFromArea(
        parseInt(patientId), 
        parseInt(areaId)
      );

      if (!result) {
        return res.status(404).json({
          success: false,
          error: 'Asignación no encontrada',
          message: 'No se encontró una asignación entre este paciente y área'
        });
      }

      console.log('✅ Paciente removido del área:', { patientId, areaId });

      return res.status(200).json({
        success: true,
        message: 'Paciente removido del área exitosamente',
        data: { 
          removedAssignment: {
            patientId: parseInt(patientId),
            areaId: parseInt(areaId)
          }
        }
      });

    } catch (error) {
      console.error('Error removiendo paciente del área:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al remover paciente del área'
      });
    }
  }

  // DELETE - Eliminar asignación por ID
  static async deletePatientArea(req, res) {
    try {
      const { id } = req.params;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID de la asignación debe ser un número válido'
        });
      }

      console.log('🔄 Eliminando asignación paciente-área:', id);

      // Verificar que existe
      const existingPatientArea = await PatientArea.getById(parseInt(id));
      if (!existingPatientArea) {
        return res.status(404).json({
          success: false,
          error: 'Asignación no encontrada',
          message: `No se encontró una asignación con ID ${id}`
        });
      }

      const deleted = await PatientArea.delete(parseInt(id));

      if (!deleted) {
        return res.status(500).json({
          success: false,
          error: 'Error interno',
          message: 'No se pudo eliminar la asignación'
        });
      }

      console.log('✅ Asignación paciente-área eliminada:', { 
        id, 
        patient: existingPatientArea.id_patient_patient_area,
        area: existingPatientArea.id_area_patient_area
      });

      return res.status(200).json({
        success: true,
        message: 'Asignación paciente-área eliminada exitosamente',
        data: { 
          deletedPatientArea: {
            id: parseInt(id),
            patientId: existingPatientArea.id_patient_patient_area,
            areaId: existingPatientArea.id_area_patient_area
          }
        }
      });

    } catch (error) {
      console.error('Error eliminando asignación paciente-área:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al eliminar asignación paciente-área'
      });
    }
  }

  // GET - Obtener estadísticas de asignaciones
  static async getPatientAreaStats(req, res) {
    try {
      console.log('🔄 Obteniendo estadísticas de asignaciones paciente-área');

      const totalCount = await PatientArea.getPatientAreasCount();
      const statusStats = await PatientArea.getPatientsByAreaStatus();

      const stats = {
        totalAssignments: totalCount,
        byStatus: statusStats,
        summary: {
          active: statusStats.filter(s => s.active_patient_area).reduce((sum, s) => sum + s.patient_count, 0),
          inactive: statusStats.filter(s => !s.active_patient_area).reduce((sum, s) => sum + s.patient_count, 0)
        }
      };

      console.log('✅ Estadísticas obtenidas:', { 
        total: totalCount,
        active: stats.summary.active,
        inactive: stats.summary.inactive
      });

      return res.status(200).json({
        success: true,
        message: 'Estadísticas de asignaciones obtenidas exitosamente',
        data: { stats }
      });

    } catch (error) {
      console.error('Error obteniendo estadísticas:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener estadísticas de asignaciones'
      });
    }
  }
}

module.exports = PatientAreaController;