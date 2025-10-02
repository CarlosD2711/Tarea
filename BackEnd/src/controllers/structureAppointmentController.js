const StructureAppointment = require('../models/StructureAppointment');

class StructureAppointmentController {
  static async getAllStructureAppointments(req, res) {
    try {
      const { appointment, user, patient, active, limit = 20, offset = 0 } = req.query;
      const filters = { appointment: appointment ? parseInt(appointment) : null, user: user ? parseInt(user) : null, patient: patient ? parseInt(patient) : null, active: active !== undefined ? active === 'true' : null, limit: Math.min(parseInt(limit), 100), offset: parseInt(offset) };
      const result = await StructureAppointment.getAll(filters);
      return res.status(200).json({ success: true, message: 'Estructuras de citas obtenidas exitosamente', data: { structureappointments: result.structureappointments || result } });
    } catch (error) {
      console.error('Error obteniendo estructuras de citas:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async getStructureAppointmentById(req, res) {
    try {
      const { id } = req.params;
      const structureappointment = await StructureAppointment.getById(parseInt(id));
      if (!structureappointment) return res.status(404).json({ success: false, message: 'Estructura de cita no encontrada' });
      return res.status(200).json({ success: true, message: 'Estructura de cita obtenida exitosamente', data: { structureappointment } });
    } catch (error) {
      console.error('Error obteniendo estructura de cita:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async createStructureAppointment(req, res) {
    try {
      const structureappointmentId = await StructureAppointment.create(req.body);
      return res.status(201).json({ success: true, message: 'Estructura de cita creada exitosamente', data: { id: structureappointmentId } });
    } catch (error) {
      console.error('Error creando estructura de cita:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async updateStructureAppointment(req, res) {
    try {
      const { id } = req.params;
      const updated = await StructureAppointment.update(parseInt(id), req.body);
      if (!updated) return res.status(404).json({ success: false, message: 'Estructura de cita no encontrada' });
      return res.status(200).json({ success: true, message: 'Estructura de cita actualizada exitosamente' });
    } catch (error) {
      console.error('Error actualizando estructura de cita:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async deleteStructureAppointment(req, res) {
    try {
      const { id } = req.params;
      const deleted = await StructureAppointment.delete(parseInt(id));
      if (!deleted) return res.status(404).json({ success: false, message: 'Estructura de cita no encontrada' });
      return res.status(200).json({ success: true, message: 'Estructura de cita eliminada exitosamente' });
    } catch (error) {
      console.error('Error eliminando estructura de cita:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async getStructureAppointmentsByPatient(req, res) {
    try {
      const { patientId } = req.params;
      const structureappointments = await StructureAppointment.getByPatient(parseInt(patientId));
      return res.status(200).json({ success: true, message: 'Estructuras de citas por paciente obtenidas exitosamente', data: { structureappointments } });
    } catch (error) {
      console.error('Error obteniendo estructuras de citas por paciente:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async getStructureAppointmentsByUser(req, res) {
    try {
      const { userId } = req.params;
      const structureappointments = await StructureAppointment.getByUser(parseInt(userId));
      return res.status(200).json({ success: true, message: 'Estructuras de citas por usuario obtenidas exitosamente', data: { structureappointments } });
    } catch (error) {
      console.error('Error obteniendo estructuras de citas por usuario:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }
}

module.exports = StructureAppointmentController;