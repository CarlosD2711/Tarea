const Schedule = require('../models/Schedule');

class ScheduleController {
  static async getAllSchedules(req, res) {
    try {
      const { limit = 20, offset = 0 } = req.query;
      const filters = { limit: Math.min(parseInt(limit), 100), offset: parseInt(offset) };
      const result = await Schedule.getAll(filters);
      return res.status(200).json({ success: true, message: 'Horarios obtenidos exitosamente', data: { schedules: result.schedules || result } });
    } catch (error) {
      console.error('Error obteniendo horarios:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async getScheduleById(req, res) {
    try {
      const { id } = req.params;
      const schedule = await Schedule.getById(parseInt(id));
      if (!schedule) return res.status(404).json({ success: false, message: 'Horario no encontrado' });
      return res.status(200).json({ success: true, message: 'Horario obtenido exitosamente', data: { schedule } });
    } catch (error) {
      console.error('Error obteniendo horario:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async createSchedule(req, res) {
    try {
      const scheduleId = await Schedule.create(req.body);
      return res.status(201).json({ success: true, message: 'Horario creado exitosamente', data: { id: scheduleId } });
    } catch (error) {
      console.error('Error creando horario:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async updateSchedule(req, res) {
    try {
      const { id } = req.params;
      const updated = await Schedule.update(parseInt(id), req.body);
      if (!updated) return res.status(404).json({ success: false, message: 'Horario no encontrado' });
      return res.status(200).json({ success: true, message: 'Horario actualizado exitosamente' });
    } catch (error) {
      console.error('Error actualizando horario:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async deleteSchedule(req, res) {
    try {
      const { id } = req.params;
      const deleted = await Schedule.delete(parseInt(id));
      if (!deleted) return res.status(404).json({ success: false, message: 'Horario no encontrado' });
      return res.status(200).json({ success: true, message: 'Horario eliminado exitosamente' });
    } catch (error) {
      console.error('Error eliminando horario:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async getAvailableSchedules(req, res) {
    try {
      const schedules = await Schedule.getAvailable();
      return res.status(200).json({ success: true, message: 'Horarios disponibles obtenidos exitosamente', data: { schedules } });
    } catch (error) {
      console.error('Error obteniendo horarios disponibles:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }
}

module.exports = ScheduleController;