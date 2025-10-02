const Week = require('../models/Week');

class WeekController {
  static async getAllWeeks(req, res) {
    try {
      const result = await Week.getAll();
      return res.status(200).json({ success: true, message: 'Semanas obtenidas exitosamente', data: { weeks: result.weeks || result } });
    } catch (error) {
      console.error('Error obteniendo semanas:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async getWeekById(req, res) {
    try {
      const { id } = req.params;
      const week = await Week.getById(parseInt(id));
      if (!week) return res.status(404).json({ success: false, message: 'Semana no encontrada' });
      return res.status(200).json({ success: true, message: 'Semana obtenida exitosamente', data: { week } });
    } catch (error) {
      console.error('Error obteniendo semana:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async createWeek(req, res) {
    try {
      const weekId = await Week.create(req.body);
      return res.status(201).json({ success: true, message: 'Semana creada exitosamente', data: { id: weekId } });
    } catch (error) {
      console.error('Error creando semana:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async updateWeek(req, res) {
    try {
      const { id } = req.params;
      const updated = await Week.update(parseInt(id), req.body);
      if (!updated) return res.status(404).json({ success: false, message: 'Semana no encontrada' });
      return res.status(200).json({ success: true, message: 'Semana actualizada exitosamente' });
    } catch (error) {
      console.error('Error actualizando semana:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async deleteWeek(req, res) {
    try {
      const { id } = req.params;
      const deleted = await Week.delete(parseInt(id));
      if (!deleted) return res.status(404).json({ success: false, message: 'Semana no encontrada' });
      return res.status(200).json({ success: true, message: 'Semana eliminada exitosamente' });
    } catch (error) {
      console.error('Error eliminando semana:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }
}

module.exports = WeekController;