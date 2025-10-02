const { pool } = require('../config/database');

class StructureAppointment {
  static async getAll() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          sa.id_structureappointment,
          sa.id_appointment_structureappointment,
          sa.id_user_structureappointment,
          sa.id_patient_structureappointment,
          sa.id_schedule_structureappointment,
          sa.id_week_structureappointment,
          sa.active_structureappointment,
          a.date_appointment,
          u.name_user,
          p.firstname_patient,
          p.lastname_patient,
          s.hour_schedule,
          w.name_week,
          sa.createdate_structureappointment,
          sa.updatedate_structureappointment
        FROM structureappointments sa
        LEFT JOIN appointments a ON sa.id_appointment_structureappointment = a.id_appointment
        LEFT JOIN users u ON sa.id_user_structureappointment = u.id_user
        LEFT JOIN patients p ON sa.id_patient_structureappointment = p.id_patient
        LEFT JOIN schedules s ON sa.id_schedule_structureappointment = s.id_schedule
        LEFT JOIN weeks w ON sa.id_week_structureappointment = w.id_week
        ORDER BY w.id_week ASC, s.hour_schedule ASC
      `);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getById(id) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          sa.id_structureappointment,
          sa.id_appointment_structureappointment,
          sa.id_user_structureappointment,
          sa.id_patient_structureappointment,
          sa.id_schedule_structureappointment,
          sa.id_week_structureappointment,
          sa.active_structureappointment,
          a.date_appointment,
          u.name_user,
          p.firstname_patient,
          p.lastname_patient,
          s.hour_schedule,
          w.name_week,
          sa.createdate_structureappointment,
          sa.updatedate_structureappointment
        FROM structureappointments sa
        LEFT JOIN appointments a ON sa.id_appointment_structureappointment = a.id_appointment
        LEFT JOIN users u ON sa.id_user_structureappointment = u.id_user
        LEFT JOIN patients p ON sa.id_patient_structureappointment = p.id_patient
        LEFT JOIN schedules s ON sa.id_schedule_structureappointment = s.id_schedule
        LEFT JOIN weeks w ON sa.id_week_structureappointment = w.id_week
        WHERE sa.id_structureappointment = ?
      `, [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async getByWeek(weekId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          sa.id_structureappointment,
          sa.id_appointment_structureappointment,
          sa.id_user_structureappointment,
          sa.id_patient_structureappointment,
          sa.id_schedule_structureappointment,
          sa.id_week_structureappointment,
          sa.active_structureappointment,
          a.date_appointment,
          u.name_user,
          p.firstname_patient,
          p.lastname_patient,
          s.hour_schedule,
          w.name_week,
          sa.createdate_structureappointment,
          sa.updatedate_structureappointment
        FROM structureappointments sa
        LEFT JOIN appointments a ON sa.id_appointment_structureappointment = a.id_appointment
        LEFT JOIN users u ON sa.id_user_structureappointment = u.id_user
        LEFT JOIN patients p ON sa.id_patient_structureappointment = p.id_patient
        LEFT JOIN schedules s ON sa.id_schedule_structureappointment = s.id_schedule
        LEFT JOIN weeks w ON sa.id_week_structureappointment = w.id_week
        WHERE sa.id_week_structureappointment = ?
        ORDER BY s.hour_schedule ASC
      `, [weekId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getByUser(userId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          sa.id_structureappointment,
          sa.id_appointment_structureappointment,
          sa.id_user_structureappointment,
          sa.id_patient_structureappointment,
          sa.id_schedule_structureappointment,
          sa.id_week_structureappointment,
          sa.active_structureappointment,
          a.date_appointment,
          p.firstname_patient,
          p.lastname_patient,
          s.hour_schedule,
          w.name_week,
          sa.createdate_structureappointment,
          sa.updatedate_structureappointment
        FROM structureappointments sa
        LEFT JOIN appointments a ON sa.id_appointment_structureappointment = a.id_appointment
        LEFT JOIN patients p ON sa.id_patient_structureappointment = p.id_patient
        LEFT JOIN schedules s ON sa.id_schedule_structureappointment = s.id_schedule
        LEFT JOIN weeks w ON sa.id_week_structureappointment = w.id_week
        WHERE sa.id_user_structureappointment = ?
        ORDER BY w.id_week ASC, s.hour_schedule ASC
      `, [userId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getByPatient(patientId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          sa.id_structureappointment,
          sa.id_appointment_structureappointment,
          sa.id_user_structureappointment,
          sa.id_patient_structureappointment,
          sa.id_schedule_structureappointment,
          sa.id_week_structureappointment,
          sa.active_structureappointment,
          a.date_appointment,
          u.name_user,
          s.hour_schedule,
          w.name_week,
          sa.createdate_structureappointment,
          sa.updatedate_structureappointment
        FROM structureappointments sa
        LEFT JOIN appointments a ON sa.id_appointment_structureappointment = a.id_appointment
        LEFT JOIN users u ON sa.id_user_structureappointment = u.id_user
        LEFT JOIN schedules s ON sa.id_schedule_structureappointment = s.id_schedule
        LEFT JOIN weeks w ON sa.id_week_structureappointment = w.id_week
        WHERE sa.id_patient_structureappointment = ?
        ORDER BY w.id_week ASC, s.hour_schedule ASC
      `, [patientId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getScheduleMatrix() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          sa.id_structureappointment,
          sa.id_appointment_structureappointment,
          sa.id_user_structureappointment,
          sa.id_patient_structureappointment,
          sa.id_schedule_structureappointment,
          sa.id_week_structureappointment,
          sa.active_structureappointment,
          u.name_user,
          p.firstname_patient,
          p.lastname_patient,
          s.hour_schedule,
          w.name_week,
          w.id_week
        FROM structureappointments sa
        LEFT JOIN users u ON sa.id_user_structureappointment = u.id_user
        LEFT JOIN patients p ON sa.id_patient_structureappointment = p.id_patient
        LEFT JOIN schedules s ON sa.id_schedule_structureappointment = s.id_schedule
        LEFT JOIN weeks w ON sa.id_week_structureappointment = w.id_week
        WHERE sa.active_structureappointment = 1
        ORDER BY w.id_week ASC, s.hour_schedule ASC
      `);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async create(structureData) {
    try {
      const { 
        id_appointment_structureappointment,
        id_user_structureappointment,
        id_patient_structureappointment,
        id_schedule_structureappointment,
        id_week_structureappointment,
        active_structureappointment = true,
        idcreate_user_structureappointment 
      } = structureData;
      
      const [result] = await pool.execute(`
        INSERT INTO structureappointments (
          id_appointment_structureappointment,
          id_user_structureappointment,
          id_patient_structureappointment,
          id_schedule_structureappointment,
          id_week_structureappointment,
          active_structureappointment,
          idcreate_user_structureappointment,
          idupdater_user_structureappointment
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        id_appointment_structureappointment,
        id_user_structureappointment,
        id_patient_structureappointment,
        id_schedule_structureappointment,
        id_week_structureappointment,
        active_structureappointment,
        idcreate_user_structureappointment, 
        idcreate_user_structureappointment
      ]);

      return await this.getById(result.insertId);
    } catch (error) {
      throw error;
    }
  }

  static async update(id, structureData) {
    try {
      const { 
        id_appointment_structureappointment,
        id_user_structureappointment,
        id_patient_structureappointment,
        id_schedule_structureappointment,
        id_week_structureappointment,
        active_structureappointment,
        idupdater_user_structureappointment 
      } = structureData;
      
      await pool.execute(`
        UPDATE structureappointments 
        SET 
          id_appointment_structureappointment = ?,
          id_user_structureappointment = ?,
          id_patient_structureappointment = ?,
          id_schedule_structureappointment = ?,
          id_week_structureappointment = ?,
          active_structureappointment = ?,
          idupdater_user_structureappointment = ?
        WHERE id_structureappointment = ?
      `, [
        id_appointment_structureappointment,
        id_user_structureappointment,
        id_patient_structureappointment,
        id_schedule_structureappointment,
        id_week_structureappointment,
        active_structureappointment,
        idupdater_user_structureappointment, 
        id
      ]);

      return await this.getById(id);
    } catch (error) {
      throw error;
    }
  }

  static async toggleActive(id, updaterId) {
    try {
      await pool.execute(`
        UPDATE structureappointments 
        SET 
          active_structureappointment = NOT active_structureappointment,
          idupdater_user_structureappointment = ?
        WHERE id_structureappointment = ?
      `, [updaterId, id]);

      return await this.getById(id);
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.execute(`
        DELETE FROM structureappointments 
        WHERE id_structureappointment = ?
      `, [id]);
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async checkAvailability(scheduleId, weekId, excludeId = null) {
    try {
      let query = `
        SELECT COUNT(*) as count
        FROM structureappointments 
        WHERE id_schedule_structureappointment = ? 
          AND id_week_structureappointment = ?
          AND active_structureappointment = 1
      `;
      let params = [scheduleId, weekId];
      
      if (excludeId) {
        query += ' AND id_structureappointment != ?';
        params.push(excludeId);
      }
      
      const [rows] = await pool.execute(query, params);
      return rows[0].count === 0;
    } catch (error) {
      throw error;
    }
  }

  static formatStructureAppointment(structure) {
    return {
      id: structure.id_structureappointment,
      appointmentId: structure.id_appointment_structureappointment,
      userId: structure.id_user_structureappointment,
      patientId: structure.id_patient_structureappointment,
      scheduleId: structure.id_schedule_structureappointment,
      weekId: structure.id_week_structureappointment,
      active: structure.active_structureappointment,
      appointmentDate: structure.date_appointment,
      userName: structure.name_user,
      patientName: structure.firstname_patient ? `${structure.firstname_patient} ${structure.lastname_patient}` : null,
      scheduleHour: structure.hour_schedule,
      weekName: structure.name_week,
      createdAt: structure.createdate_structureappointment,
      updatedAt: structure.updatedate_structureappointment
    };
  }
}

module.exports = StructureAppointment;
