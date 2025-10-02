const Report = require('../models/Report');

class ReportController {

  // GET - Obtener todos los reportes
  static async getAllReports(req, res) {
    try {
      console.log('🔄 Obteniendo reportes');

      const reports = await Report.getAll();

      console.log('✅ Reportes obtenidos:', { count: reports.length });

      return res.status(200).json({
        success: true,
        message: 'Reportes obtenidos exitosamente',
        data: {
          reports,
          count: reports.length
        }
      });

    } catch (error) {
      console.error('Error obteniendo reportes:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener reportes'
      });
    }
  }

  // GET - Obtener reporte por ID
  static async getReportById(req, res) {
    try {
      const { id } = req.params;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del reporte debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo reporte:', id);

      const report = await Report.findByPk(parseInt(id));

      if (!report) {
        console.log('❌ Reporte no encontrado:', id);
        return res.status(404).json({
          success: false,
          error: 'Reporte no encontrado',
          message: `No se encontró un reporte con ID ${id}`
        });
      }

      console.log('✅ Reporte obtenido:', { 
        id, 
        appointmentId: report.id_appointment_appointmentreport
      });

      return res.status(200).json({
        success: true,
        message: 'Reporte obtenido exitosamente',
        data: { report }
      });

    } catch (error) {
      console.error('Error obteniendo reporte:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener reporte'
      });
    }
  }

  // GET - Obtener reportes por paciente
  static async getReportsByPatient(req, res) {
    try {
      const { patientId } = req.params;
      const { limit = 50, offset = 0, dateFrom, dateTo } = req.query;

      if (!patientId || isNaN(patientId)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del paciente debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo reportes del paciente:', patientId);

      const filters = {
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset),
        dateFrom: dateFrom || null,
        dateTo: dateTo || null
      };

      const reports = await Report.getByPatient(parseInt(patientId), filters);

      console.log('✅ Reportes del paciente obtenidos:', { 
        patientId, 
        count: reports.length 
      });

      return res.status(200).json({
        success: true,
        message: 'Reportes del paciente obtenidos exitosamente',
        data: {
          patientId: parseInt(patientId),
          reports,
          pagination: {
            limit: filters.limit,
            offset: filters.offset,
            count: reports.length
          },
          filters: {
            dateFrom: filters.dateFrom,
            dateTo: filters.dateTo
          }
        }
      });

    } catch (error) {
      console.error('Error obteniendo reportes del paciente:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener reportes del paciente'
      });
    }
  }

  // GET - Obtener reportes por cita
  static async getReportsByAppointment(req, res) {
    try {
      const { appointmentId } = req.params;

      if (!appointmentId || isNaN(appointmentId)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID de la cita debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo reportes de la cita:', appointmentId);

      const reports = await Report.getByAppointment(parseInt(appointmentId));

      console.log('✅ Reportes de la cita obtenidos:', { 
        appointmentId, 
        count: reports.length 
      });

      return res.status(200).json({
        success: true,
        message: 'Reportes de la cita obtenidos exitosamente',
        data: {
          appointmentId: parseInt(appointmentId),
          reports
        }
      });

    } catch (error) {
      console.error('Error obteniendo reportes de la cita:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener reportes de la cita'
      });
    }
  }

  // GET - Obtener reportes por usuario
  static async getReportsByUser(req, res) {
    try {
      const { userId } = req.params;
      const { limit = 50, offset = 0, dateFrom, dateTo } = req.query;

      if (!userId || isNaN(userId)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del usuario debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo reportes del usuario:', userId);

      const filters = {
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset),
        dateFrom: dateFrom || null,
        dateTo: dateTo || null
      };

      const reports = await Report.getByUser(parseInt(userId), filters);

      console.log('✅ Reportes del usuario obtenidos:', { 
        userId, 
        count: reports.length 
      });

      return res.status(200).json({
        success: true,
        message: 'Reportes del usuario obtenidos exitosamente',
        data: {
          userId: parseInt(userId),
          reports,
          pagination: {
            limit: filters.limit,
            offset: filters.offset,
            count: reports.length
          },
          filters: {
            dateFrom: filters.dateFrom,
            dateTo: filters.dateTo
          }
        }
      });

    } catch (error) {
      console.error('Error obteniendo reportes del usuario:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener reportes del usuario'
      });
    }
  }

  // GET - Buscar reportes por contenido
  static async searchReports(req, res) {
    try {
      const { query } = req.query;
      const { limit = 50, offset = 0 } = req.query;

      if (!query || query.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Consulta requerida',
          message: 'El término de búsqueda es requerido'
        });
      }

      console.log('🔄 Buscando reportes:', query);

      const filters = {
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset)
      };

      const reports = await Report.searchByContent(query.trim(), filters);

      console.log('✅ Búsqueda de reportes completada:', { 
        query, 
        count: reports.length 
      });

      return res.status(200).json({
        success: true,
        message: 'Búsqueda de reportes completada exitosamente',
        data: {
          searchQuery: query.trim(),
          reports,
          pagination: {
            limit: filters.limit,
            offset: filters.offset,
            count: reports.length
          }
        }
      });

    } catch (error) {
      console.error('Error buscando reportes:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al buscar reportes'
      });
    }
  }

  // POST - Crear nuevo reporte
  static async createReport(req, res) {
    try {
      const { 
        report_content,
        id_appointment_report,
        id_patient_report,
        id_user_report
      } = req.body;
      const userId = req.user?.id || 1;

      // Validaciones
      if (!report_content || report_content.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El contenido del reporte es requerido'
        });
      }

      if (!id_appointment_report || isNaN(id_appointment_report)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID de la cita es requerido y debe ser un número válido'
        });
      }

      if (!id_patient_report || isNaN(id_patient_report)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID del paciente es requerido y debe ser un número válido'
        });
      }

      if (!id_user_report || isNaN(id_user_report)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID del usuario es requerido y debe ser un número válido'
        });
      }

      if (report_content.trim().length < 10) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El contenido del reporte debe tener al menos 10 caracteres'
        });
      }

      console.log('🔄 Creando reporte:', { 
        appointment: id_appointment_report,
        patient: id_patient_report,
        user: id_user_report
      });

      const reportData = {
        report_content: report_content.trim(),
        id_appointment_report: parseInt(id_appointment_report),
        id_patient_report: parseInt(id_patient_report),
        id_user_report: parseInt(id_user_report),
        idcreate_user_report: userId
      };

      const newReport = await Report.create(reportData);

      console.log('✅ Reporte creado:', { 
        id: newReport.id_report,
        appointment: newReport.id_appointment_report,
        patient: newReport.id_patient_report
      });

      return res.status(201).json({
        success: true,
        message: 'Reporte creado exitosamente',
        data: { report: newReport }
      });

    } catch (error) {
      console.error('Error creando reporte:', error);

      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({
          success: false,
          error: 'Referencia inválida',
          message: 'La cita, paciente o usuario especificado no existe'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al crear reporte'
      });
    }
  }

  // PUT - Actualizar reporte completo
  static async updateReport(req, res) {
    try {
      const { id } = req.params;
      const { 
        report_content,
        id_appointment_report,
        id_patient_report,
        id_user_report
      } = req.body;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del reporte debe ser un número válido'
        });
      }

      // Validaciones
      if (!report_content || report_content.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El contenido del reporte es requerido'
        });
      }

      if (!id_appointment_report || isNaN(id_appointment_report)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID de la cita es requerido y debe ser un número válido'
        });
      }

      if (!id_patient_report || isNaN(id_patient_report)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID del paciente es requerido y debe ser un número válido'
        });
      }

      if (!id_user_report || isNaN(id_user_report)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID del usuario es requerido y debe ser un número válido'
        });
      }

      if (report_content.trim().length < 10) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El contenido del reporte debe tener al menos 10 caracteres'
        });
      }

      console.log('🔄 Actualizando reporte:', id);

      // Verificar que existe
      const existingReport = await Report.getById(parseInt(id));
      if (!existingReport) {
        return res.status(404).json({
          success: false,
          error: 'Reporte no encontrado',
          message: `No se encontró un reporte con ID ${id}`
        });
      }

      const reportData = {
        report_content: report_content.trim(),
        id_appointment_report: parseInt(id_appointment_report),
        id_patient_report: parseInt(id_patient_report),
        id_user_report: parseInt(id_user_report),
        idupdater_user_report: userId
      };

      const updatedReport = await Report.update(parseInt(id), reportData);

      console.log('✅ Reporte actualizado:', { 
        id, 
        appointment: updatedReport.id_appointment_report,
        patient: updatedReport.id_patient_report
      });

      return res.status(200).json({
        success: true,
        message: 'Reporte actualizado exitosamente',
        data: { report: updatedReport }
      });

    } catch (error) {
      console.error('Error actualizando reporte:', error);

      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({
          success: false,
          error: 'Referencia inválida',
          message: 'La cita, paciente o usuario especificado no existe'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al actualizar reporte'
      });
    }
  }

  // PATCH - Actualización parcial del reporte
  static async patchReport(req, res) {
    try {
      const { id } = req.params;
      const updates = req.body;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del reporte debe ser un número válido'
        });
      }

      console.log('🔄 Actualizando parcialmente reporte:', id);

      // Verificar que existe
      const existingReport = await Report.getById(parseInt(id));
      if (!existingReport) {
        return res.status(404).json({
          success: false,
          error: 'Reporte no encontrado',
          message: `No se encontró un reporte con ID ${id}`
        });
      }

      // Validar campos si están presentes
      if (updates.report_content !== undefined) {
        if (!updates.report_content || updates.report_content.trim().length === 0) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El contenido del reporte no puede estar vacío'
          });
        }
        if (updates.report_content.trim().length < 10) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El contenido del reporte debe tener al menos 10 caracteres'
          });
        }
        updates.report_content = updates.report_content.trim();
      }

      if (updates.id_appointment_report !== undefined) {
        if (!updates.id_appointment_report || isNaN(updates.id_appointment_report)) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El ID de la cita debe ser un número válido'
          });
        }
        updates.id_appointment_report = parseInt(updates.id_appointment_report);
      }

      if (updates.id_patient_report !== undefined) {
        if (!updates.id_patient_report || isNaN(updates.id_patient_report)) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El ID del paciente debe ser un número válido'
          });
        }
        updates.id_patient_report = parseInt(updates.id_patient_report);
      }

      if (updates.id_user_report !== undefined) {
        if (!updates.id_user_report || isNaN(updates.id_user_report)) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El ID del usuario debe ser un número válido'
          });
        }
        updates.id_user_report = parseInt(updates.id_user_report);
      }

      updates.idupdater_user_report = userId;

      const updatedReport = await Report.update(parseInt(id), {
        ...existingReport,
        ...updates
      });

      console.log('✅ Reporte actualizado parcialmente:', { 
        id, 
        appointment: updatedReport.id_appointment_report 
      });

      return res.status(200).json({
        success: true,
        message: 'Reporte actualizado exitosamente',
        data: { report: updatedReport }
      });

    } catch (error) {
      console.error('Error actualizando reporte:', error);

      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({
          success: false,
          error: 'Referencia inválida',
          message: 'La cita, paciente o usuario especificado no existe'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al actualizar reporte'
      });
    }
  }

  // DELETE - Eliminar reporte
  static async deleteReport(req, res) {
    try {
      const { id } = req.params;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del reporte debe ser un número válido'
        });
      }

      console.log('🔄 Eliminando reporte:', id);

      // Verificar que existe
      const existingReport = await Report.getById(parseInt(id));
      if (!existingReport) {
        return res.status(404).json({
          success: false,
          error: 'Reporte no encontrado',
          message: `No se encontró un reporte con ID ${id}`
        });
      }

      const deleted = await Report.delete(parseInt(id));

      if (!deleted) {
        return res.status(500).json({
          success: false,
          error: 'Error interno',
          message: 'No se pudo eliminar el reporte'
        });
      }

      console.log('✅ Reporte eliminado:', { 
        id, 
        appointment: existingReport.id_appointment_report,
        patient: existingReport.id_patient_report
      });

      return res.status(200).json({
        success: true,
        message: 'Reporte eliminado exitosamente',
        data: { 
          deletedReport: {
            id: parseInt(id),
            appointment: existingReport.id_appointment_report,
            patient: existingReport.id_patient_report,
            content: existingReport.report_content?.substring(0, 50) + '...'
          }
        }
      });

    } catch (error) {
      console.error('Error eliminando reporte:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al eliminar reporte'
      });
    }
  }
}

module.exports = ReportController;