const AppointmentReport = require('../models/AppointmentReport');

class AppointmentReportController {
  static async getAllAppointmentReports(req, res) {
    try {
      const { archive, appointment, limit = 20, offset = 0 } = req.query;
      const filters = { archive: archive ? parseInt(archive) : null, appointment: appointment ? parseInt(appointment) : null, limit: Math.min(parseInt(limit), 100), offset: parseInt(offset) };
      const result = await AppointmentReport.getAll(filters);
      return res.status(200).json({ success: true, message: 'Reportes de citas obtenidos exitosamente', data: { appointmentreports: result.appointmentreports || result } });
    } catch (error) {
      console.error('Error obteniendo reportes de citas:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async getAppointmentReportById(req, res) {
    try {
      const { id } = req.params;
      const appointmentreport = await AppointmentReport.getById(parseInt(id));
      if (!appointmentreport) return res.status(404).json({ success: false, message: 'Reporte de cita no encontrado' });
      return res.status(200).json({ success: true, message: 'Reporte de cita obtenido exitosamente', data: { appointmentreport } });
    } catch (error) {
      console.error('Error obteniendo reporte de cita:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async createAppointmentReport(req, res) {
    try {
      const appointmentreportId = await AppointmentReport.create(req.body);
      return res.status(201).json({ success: true, message: 'Reporte de cita creado exitosamente', data: { id: appointmentreportId } });
    } catch (error) {
      console.error('Error creando reporte de cita:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async updateAppointmentReport(req, res) {
    try {
      const { id } = req.params;
      const updated = await AppointmentReport.update(parseInt(id), req.body);
      if (!updated) return res.status(404).json({ success: false, message: 'Reporte de cita no encontrado' });
      return res.status(200).json({ success: true, message: 'Reporte de cita actualizado exitosamente' });
    } catch (error) {
      console.error('Error actualizando reporte de cita:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async deleteAppointmentReport(req, res) {
    try {
      const { id } = req.params;
      const deleted = await AppointmentReport.delete(parseInt(id));
      if (!deleted) return res.status(404).json({ success: false, message: 'Reporte de cita no encontrado' });
      return res.status(200).json({ success: true, message: 'Reporte de cita eliminado exitosamente' });
    } catch (error) {
      console.error('Error eliminando reporte de cita:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async getReportsByArchive(req, res) {
    try {
      const { archiveId } = req.params;
      const appointmentreports = await AppointmentReport.getByArchive(parseInt(archiveId));
      return res.status(200).json({ success: true, message: 'Reportes por archivo obtenidos exitosamente', data: { appointmentreports } });
    } catch (error) {
      console.error('Error obteniendo reportes por archivo:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async getReportsByAppointment(req, res) {
    try {
      const { appointmentId } = req.params;
      const appointmentreports = await AppointmentReport.getByAppointment(parseInt(appointmentId));
      return res.status(200).json({ success: true, message: 'Reportes por cita obtenidos exitosamente', data: { appointmentreports } });
    } catch (error) {
      console.error('Error obteniendo reportes por cita:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }
}

module.exports = AppointmentReportController;