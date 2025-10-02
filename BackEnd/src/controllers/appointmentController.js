const Appointment = require('../models/Appointment');

class AppointmentController {

  // GET - Obtener todas las citas
  static async getAllAppointments(req, res) {
    try {
      const { 
        patientId,
        userId,
        status,
        startDate,
        endDate,
        upcoming,
        limit = 50,
        offset = 0
      } = req.query;

      console.log('🔄 Obteniendo citas con filtros:', req.query);

      const filters = {
        patientId: patientId ? parseInt(patientId) : null,
        userId: userId ? parseInt(userId) : null,
        status: status || null,
        startDate: startDate || null,
        endDate: endDate || null,
        upcoming: upcoming === 'true',
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset)
      };

      let appointments;

      if (filters.upcoming) {
        appointments = await Appointment.getUpcomingAppointments(filters);
      } else if (filters.startDate && filters.endDate) {
        appointments = await Appointment.getByDateRange(filters.startDate, filters.endDate, filters);
      } else if (filters.patientId) {
        appointments = await Appointment.getByPatient(filters.patientId, filters);
      } else if (filters.userId) {
        appointments = await Appointment.getByUser(filters.userId, filters);
      } else if (filters.status) {
        appointments = await Appointment.getByStatus(filters.status, filters);
      } else {
        appointments = await Appointment.getAll(filters);
      }

      console.log('✅ Citas obtenidas:', { count: appointments.length });

      return res.status(200).json({
        success: true,
        message: 'Citas obtenidas exitosamente',
        data: {
          appointments,
          pagination: {
            limit: filters.limit,
            offset: filters.offset,
            count: appointments.length
          },
          filters: {
            patientId: filters.patientId,
            userId: filters.userId,
            status: filters.status,
            dateRange: filters.startDate && filters.endDate ? 
              `${filters.startDate} - ${filters.endDate}` : null,
            upcoming: filters.upcoming
          }
        }
      });

    } catch (error) {
      console.error('Error obteniendo citas:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener citas'
      });
    }
  }

  // GET - Obtener cita por ID
  static async getAppointmentById(req, res) {
    try {
      const { id } = req.params;
      const { withReports } = req.query;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID de la cita debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo cita:', id);

      const appointment = await Appointment.getById(parseInt(id));

      if (!appointment) {
        console.log('❌ Cita no encontrada:', id);
        return res.status(404).json({
          success: false,
          error: 'Cita no encontrada',
          message: `No se encontró una cita con ID ${id}`
        });
      }

      // Si se solicitan reportes, obtenerlos
      if (withReports === 'true') {
        const reports = await Appointment.getAppointmentReports(parseInt(id));
        appointment.reports = reports;
      }

      console.log('✅ Cita obtenida:', { 
        id, 
        patient: appointment.patient_name,
        date: appointment.date_appointment 
      });

      return res.status(200).json({
        success: true,
        message: 'Cita obtenida exitosamente',
        data: { appointment }
      });

    } catch (error) {
      console.error('Error obteniendo cita:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener cita'
      });
    }
  }

  // GET - Obtener citas por paciente
  static async getAppointmentsByPatient(req, res) {
    try {
      const { patientId } = req.params;
      const { status, limit = 50, offset = 0 } = req.query;

      if (!patientId || isNaN(patientId)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del paciente debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo citas del paciente:', patientId);

      const filters = {
        status: status || null,
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset)
      };

      const appointments = await Appointment.getByPatient(parseInt(patientId), filters);

      console.log('✅ Citas del paciente obtenidas:', { 
        patientId, 
        count: appointments.length 
      });

      return res.status(200).json({
        success: true,
        message: 'Citas del paciente obtenidas exitosamente',
        data: {
          patientId: parseInt(patientId),
          appointments,
          pagination: {
            limit: filters.limit,
            offset: filters.offset,
            count: appointments.length
          }
        }
      });

    } catch (error) {
      console.error('Error obteniendo citas del paciente:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener citas del paciente'
      });
    }
  }

  // GET - Obtener citas por usuario
  static async getAppointmentsByUser(req, res) {
    try {
      const { userId } = req.params;
      const { status, limit = 50, offset = 0 } = req.query;

      if (!userId || isNaN(userId)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del usuario debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo citas del usuario:', userId);

      const filters = {
        status: status || null,
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset)
      };

      const appointments = await Appointment.getByUser(parseInt(userId), filters);

      console.log('✅ Citas del usuario obtenidas:', { 
        userId, 
        count: appointments.length 
      });

      return res.status(200).json({
        success: true,
        message: 'Citas del usuario obtenidas exitosamente',
        data: {
          userId: parseInt(userId),
          appointments,
          pagination: {
            limit: filters.limit,
            offset: filters.offset,
            count: appointments.length
          }
        }
      });

    } catch (error) {
      console.error('Error obteniendo citas del usuario:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener citas del usuario'
      });
    }
  }

  // GET - Obtener citas por rango de fechas
  static async getAppointmentsByDateRange(req, res) {
    try {
      const { startDate, endDate } = req.query;
      const { status, patientId, userId, limit = 50, offset = 0 } = req.query;

      if (!startDate || !endDate) {
        return res.status(400).json({
          success: false,
          error: 'Fechas requeridas',
          message: 'Las fechas de inicio y fin son requeridas'
        });
      }

      console.log('🔄 Obteniendo citas por rango de fechas:', { startDate, endDate });

      const filters = {
        status: status || null,
        patientId: patientId ? parseInt(patientId) : null,
        userId: userId ? parseInt(userId) : null,
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset)
      };

      const appointments = await Appointment.getByDateRange(startDate, endDate, filters);

      console.log('✅ Citas por rango de fechas obtenidas:', { 
        startDate, 
        endDate, 
        count: appointments.length 
      });

      return res.status(200).json({
        success: true,
        message: 'Citas por rango de fechas obtenidas exitosamente',
        data: {
          dateRange: { startDate, endDate },
          appointments,
          pagination: {
            limit: filters.limit,
            offset: filters.offset,
            count: appointments.length
          }
        }
      });

    } catch (error) {
      console.error('Error obteniendo citas por rango de fechas:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener citas por rango de fechas'
      });
    }
  }

  // GET - Obtener citas próximas
  static async getUpcomingAppointments(req, res) {
    try {
      const { days = 7, patientId, userId, limit = 50, offset = 0 } = req.query;

      console.log('🔄 Obteniendo citas próximas:', { days });

      const filters = {
        days: parseInt(days),
        patientId: patientId ? parseInt(patientId) : null,
        userId: userId ? parseInt(userId) : null,
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset)
      };

      const appointments = await Appointment.getUpcomingAppointments(filters);

      console.log('✅ Citas próximas obtenidas:', { 
        days: filters.days, 
        count: appointments.length 
      });

      return res.status(200).json({
        success: true,
        message: 'Citas próximas obtenidas exitosamente',
        data: {
          upcomingDays: filters.days,
          appointments,
          pagination: {
            limit: filters.limit,
            offset: filters.offset,
            count: appointments.length
          }
        }
      });

    } catch (error) {
      console.error('Error obteniendo citas próximas:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener citas próximas'
      });
    }
  }

  // POST - Crear nueva cita
  static async createAppointment(req, res) {
    try {
      const { 
        date_appointment,
        time_appointment,
        id_patient_appointment,
        id_user_appointment,
        observations_appointment,
        status_appointment = 'programada'
      } = req.body;
      const userId = req.user?.id || 1;

      // Validaciones
      if (!date_appointment) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'La fecha de la cita es requerida'
        });
      }

      if (!time_appointment) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'La hora de la cita es requerida'
        });
      }

      if (!id_patient_appointment || isNaN(id_patient_appointment)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID del paciente es requerido y debe ser un número válido'
        });
      }

      if (!id_user_appointment || isNaN(id_user_appointment)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID del usuario es requerido y debe ser un número válido'
        });
      }

      // Validar formato de fecha
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!dateRegex.test(date_appointment)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'La fecha debe tener el formato YYYY-MM-DD'
        });
      }

      // Validar formato de hora
      const timeRegex = /^\d{2}:\d{2}(:\d{2})?$/;
      if (!timeRegex.test(time_appointment)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'La hora debe tener el formato HH:MM o HH:MM:SS'
        });
      }

      console.log('🔄 Creando cita:', { 
        date_appointment, 
        time_appointment,
        patient: id_patient_appointment,
        user: id_user_appointment
      });

      const appointmentData = {
        date_appointment,
        time_appointment,
        id_patient_appointment: parseInt(id_patient_appointment),
        id_user_appointment: parseInt(id_user_appointment),
        observations_appointment: observations_appointment || null,
        status_appointment,
        idcreate_user_appointment: userId
      };

      const newAppointment = await Appointment.create(appointmentData);

      console.log('✅ Cita creada:', { 
        id: newAppointment.id_appointment,
        date: newAppointment.date_appointment,
        time: newAppointment.time_appointment
      });

      return res.status(201).json({
        success: true,
        message: 'Cita creada exitosamente',
        data: { appointment: newAppointment }
      });

    } catch (error) {
      console.error('Error creando cita:', error);

      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({
          success: false,
          error: 'Referencia inválida',
          message: 'El paciente o usuario especificado no existe'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al crear cita'
      });
    }
  }

  // PUT - Actualizar cita completa
  static async updateAppointment(req, res) {
    try {
      const { id } = req.params;
      const { 
        date_appointment,
        time_appointment,
        id_patient_appointment,
        id_user_appointment,
        observations_appointment,
        status_appointment
      } = req.body;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID de la cita debe ser un número válido'
        });
      }

      // Validaciones
      if (!date_appointment) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'La fecha de la cita es requerida'
        });
      }

      if (!time_appointment) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'La hora de la cita es requerida'
        });
      }

      if (!id_patient_appointment || isNaN(id_patient_appointment)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID del paciente es requerido y debe ser un número válido'
        });
      }

      if (!id_user_appointment || isNaN(id_user_appointment)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID del usuario es requerido y debe ser un número válido'
        });
      }

      console.log('🔄 Actualizando cita:', id);

      // Verificar que existe
      const existingAppointment = await Appointment.getById(parseInt(id));
      if (!existingAppointment) {
        return res.status(404).json({
          success: false,
          error: 'Cita no encontrada',
          message: `No se encontró una cita con ID ${id}`
        });
      }

      const appointmentData = {
        date_appointment,
        time_appointment,
        id_patient_appointment: parseInt(id_patient_appointment),
        id_user_appointment: parseInt(id_user_appointment),
        observations_appointment: observations_appointment || null,
        status_appointment: status_appointment || existingAppointment.status_appointment,
        idupdater_user_appointment: userId
      };

      const updatedAppointment = await Appointment.update(parseInt(id), appointmentData);

      console.log('✅ Cita actualizada:', { 
        id, 
        date: updatedAppointment.date_appointment,
        time: updatedAppointment.time_appointment
      });

      return res.status(200).json({
        success: true,
        message: 'Cita actualizada exitosamente',
        data: { appointment: updatedAppointment }
      });

    } catch (error) {
      console.error('Error actualizando cita:', error);

      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({
          success: false,
          error: 'Referencia inválida',
          message: 'El paciente o usuario especificado no existe'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al actualizar cita'
      });
    }
  }

  // PATCH - Actualización parcial de la cita
  static async patchAppointment(req, res) {
    try {
      const { id } = req.params;
      const updates = req.body;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID de la cita debe ser un número válido'
        });
      }

      console.log('🔄 Actualizando parcialmente cita:', id);

      // Verificar que existe
      const existingAppointment = await Appointment.getById(parseInt(id));
      if (!existingAppointment) {
        return res.status(404).json({
          success: false,
          error: 'Cita no encontrada',
          message: `No se encontró una cita con ID ${id}`
        });
      }

      // Validar campos si están presentes
      if (updates.date_appointment !== undefined) {
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (!dateRegex.test(updates.date_appointment)) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'La fecha debe tener el formato YYYY-MM-DD'
          });
        }
      }

      if (updates.time_appointment !== undefined) {
        const timeRegex = /^\d{2}:\d{2}(:\d{2})?$/;
        if (!timeRegex.test(updates.time_appointment)) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'La hora debe tener el formato HH:MM o HH:MM:SS'
          });
        }
      }

      if (updates.id_patient_appointment !== undefined) {
        if (!updates.id_patient_appointment || isNaN(updates.id_patient_appointment)) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El ID del paciente debe ser un número válido'
          });
        }
        updates.id_patient_appointment = parseInt(updates.id_patient_appointment);
      }

      if (updates.id_user_appointment !== undefined) {
        if (!updates.id_user_appointment || isNaN(updates.id_user_appointment)) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El ID del usuario debe ser un número válido'
          });
        }
        updates.id_user_appointment = parseInt(updates.id_user_appointment);
      }

      updates.idupdater_user_appointment = userId;

      const updatedAppointment = await Appointment.update(parseInt(id), {
        ...existingAppointment,
        ...updates
      });

      console.log('✅ Cita actualizada parcialmente:', { 
        id, 
        date: updatedAppointment.date_appointment 
      });

      return res.status(200).json({
        success: true,
        message: 'Cita actualizada exitosamente',
        data: { appointment: updatedAppointment }
      });

    } catch (error) {
      console.error('Error actualizando cita:', error);

      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({
          success: false,
          error: 'Referencia inválida',
          message: 'El paciente o usuario especificado no existe'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al actualizar cita'
      });
    }
  }

  // PATCH - Actualizar estado de la cita
  static async updateAppointmentStatus(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID de la cita debe ser un número válido'
        });
      }

      if (!status) {
        return res.status(400).json({
          success: false,
          error: 'Estado requerido',
          message: 'El estado de la cita es requerido'
        });
      }

      const validStatuses = ['programada', 'confirmada', 'en_proceso', 'completada', 'cancelada', 'no_asistio'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          error: 'Estado inválido',
          message: `El estado debe ser uno de: ${validStatuses.join(', ')}`
        });
      }

      console.log('🔄 Actualizando estado de cita:', { id, status });

      // Verificar que existe
      const appointment = await Appointment.getById(parseInt(id));
      if (!appointment) {
        return res.status(404).json({
          success: false,
          error: 'Cita no encontrada',
          message: `No se encontró una cita con ID ${id}`
        });
      }

      const updatedAppointment = await Appointment.updateStatus(parseInt(id), status, userId);

      console.log('✅ Estado de cita actualizado:', { 
        id, 
        oldStatus: appointment.status_appointment,
        newStatus: status
      });

      return res.status(200).json({
        success: true,
        message: 'Estado de cita actualizado exitosamente',
        data: { 
          appointment: updatedAppointment,
          statusChange: {
            from: appointment.status_appointment,
            to: status
          }
        }
      });

    } catch (error) {
      console.error('Error actualizando estado de cita:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al actualizar estado de cita'
      });
    }
  }

  // DELETE - Eliminar cita
  static async deleteAppointment(req, res) {
    try {
      const { id } = req.params;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID de la cita debe ser un número válido'
        });
      }

      console.log('🔄 Eliminando cita:', id);

      // Verificar que existe
      const existingAppointment = await Appointment.getById(parseInt(id));
      if (!existingAppointment) {
        return res.status(404).json({
          success: false,
          error: 'Cita no encontrada',
          message: `No se encontró una cita con ID ${id}`
        });
      }

      const deleted = await Appointment.delete(parseInt(id));

      if (!deleted) {
        return res.status(500).json({
          success: false,
          error: 'Error interno',
          message: 'No se pudo eliminar la cita'
        });
      }

      console.log('✅ Cita eliminada:', { 
        id, 
        date: existingAppointment.date_appointment,
        patient: existingAppointment.patient_name
      });

      return res.status(200).json({
        success: true,
        message: 'Cita eliminada exitosamente',
        data: { 
          deletedAppointment: {
            id: parseInt(id),
            date: existingAppointment.date_appointment,
            time: existingAppointment.time_appointment,
            patient: existingAppointment.patient_name
          }
        }
      });

    } catch (error) {
      console.error('Error eliminando cita:', error);

      if (error.code === 'ER_ROW_IS_REFERENCED_2') {
        return res.status(409).json({
          success: false,
          error: 'Cita con dependencias',
          message: 'No se puede eliminar la cita porque tiene reportes asociados'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al eliminar cita'
      });
    }
  }
}

module.exports = AppointmentController;