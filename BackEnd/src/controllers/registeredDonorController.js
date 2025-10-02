const RegisteredDonor = require('../models/RegisteredDonor');

class RegisteredDonorController {
  static async getAllRegisteredDonors(req, res) {
    try {
      const { donor, active, limit = 20, offset = 0 } = req.query;
      const filters = { donor: donor ? parseInt(donor) : null, active: active !== undefined ? active === 'true' : null, limit: Math.min(parseInt(limit), 100), offset: parseInt(offset) };
      const result = await RegisteredDonor.getAll(filters);
      return res.status(200).json({ success: true, message: 'Donantes registrados obtenidos exitosamente', data: { registereddonors: result.registereddonors || result } });
    } catch (error) {
      console.error('Error obteniendo donantes registrados:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async getRegisteredDonorById(req, res) {
    try {
      const { id } = req.params;
      const registereddonor = await RegisteredDonor.getById(parseInt(id));
      if (!registereddonor) return res.status(404).json({ success: false, message: 'Donante registrado no encontrado' });
      return res.status(200).json({ success: true, message: 'Donante registrado obtenido exitosamente', data: { registereddonor } });
    } catch (error) {
      console.error('Error obteniendo donante registrado:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async createRegisteredDonor(req, res) {
    try {
      const registereddonorId = await RegisteredDonor.create(req.body);
      return res.status(201).json({ success: true, message: 'Donante registrado creado exitosamente', data: { id: registereddonorId } });
    } catch (error) {
      console.error('Error creando donante registrado:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async updateRegisteredDonor(req, res) {
    try {
      const { id } = req.params;
      const updated = await RegisteredDonor.update(parseInt(id), req.body);
      if (!updated) return res.status(404).json({ success: false, message: 'Donante registrado no encontrado' });
      return res.status(200).json({ success: true, message: 'Donante registrado actualizado exitosamente' });
    } catch (error) {
      console.error('Error actualizando donante registrado:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async deleteRegisteredDonor(req, res) {
    try {
      const { id } = req.params;
      const deleted = await RegisteredDonor.delete(parseInt(id));
      if (!deleted) return res.status(404).json({ success: false, message: 'Donante registrado no encontrado' });
      return res.status(200).json({ success: true, message: 'Donante registrado eliminado exitosamente' });
    } catch (error) {
      console.error('Error eliminando donante registrado:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async loginRegisteredDonor(req, res) {
    try {
      const { email, password } = req.body;
      const result = await RegisteredDonor.login(email, password);
      if (!result.success) return res.status(401).json({ success: false, message: 'Credenciales inválidas' });
      return res.status(200).json({ success: true, message: 'Login exitoso', data: result.data });
    } catch (error) {
      console.error('Error en login de donante registrado:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async getRegisteredDonorStats(req, res) {
    try {
      const stats = await RegisteredDonor.getStats();
      return res.status(200).json({ success: true, message: 'Estadísticas de donantes registrados obtenidas exitosamente', data: { stats } });
    } catch (error) {
      console.error('Error obteniendo estadísticas de donantes registrados:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }
}

module.exports = RegisteredDonorController;