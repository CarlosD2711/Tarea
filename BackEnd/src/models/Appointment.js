const { pool } = require('../config/database');

class Appointment {
  static async getAll() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          a.id_appointment,
          a.date_appointment,
          a.id_employee_appointment,
          e.firstname_employee,
          e.lastname_employee,
          a.id_state_appointment,
          s.name_state,
          a.createdate_appointment,
          a.updatedate_appointment
        FROM appointments a
        LEFT JOIN employees e ON a.id_employee_appointment = e.id_employee
        LEFT JOIN states s ON a.id_state_appointment = s.id_state
        ORDER BY a.createdate_appointment DESC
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
          a.id_appointment,
          a.date_appointment,
          a.id_employee_appointment,
          e.firstname_employee,
          e.lastname_employee,
          a.id_state_appointment,
          s.name_state,
          a.createdate_appointment,
          a.updatedate_appointment
        FROM appointments a
        LEFT JOIN employees e ON a.id_employee_appointment = e.id_employee
        LEFT JOIN states s ON a.id_state_appointment = s.id_state
        WHERE a.id_appointment = ?
      `, [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async getByEmployee(employeeId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          a.id_appointment,
          a.date_appointment,
          a.id_employee_appointment,
          a.id_state_appointment,
          s.name_state,
          a.createdate_appointment,
          a.updatedate_appointment
        FROM appointments a
        LEFT JOIN states s ON a.id_state_appointment = s.id_state
        WHERE a.id_employee_appointment = ?
        ORDER BY a.createdate_appointment DESC
      `, [employeeId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getByState(stateId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          a.id_appointment,
          a.date_appointment,
          a.id_employee_appointment,
          e.firstname_employee,
          e.lastname_employee,
          a.id_state_appointment,
          s.name_state,
          a.createdate_appointment,
          a.updatedate_appointment
        FROM appointments a
        LEFT JOIN employees e ON a.id_employee_appointment = e.id_employee
        LEFT JOIN states s ON a.id_state_appointment = s.id_state
        WHERE a.id_state_appointment = ?
        ORDER BY a.createdate_appointment DESC
      `, [stateId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async create(appointmentData) {
    try {
      const { 
        date_appointment,
        id_employee_appointment,
        id_state_appointment,
        idcreate_user_appointment 
      } = appointmentData;
      
      const [result] = await pool.execute(`
        INSERT INTO appointments (
          date_appointment,
          id_employee_appointment,
          id_state_appointment,
          idcreate_user_appointment,
          idupdater_user_appointment
        ) VALUES (?, ?, ?, ?, ?)
      `, [
        date_appointment,
        id_employee_appointment,
        id_state_appointment,
        idcreate_user_appointment, 
        idcreate_user_appointment
      ]);

      return await this.getById(result.insertId);
    } catch (error) {
      throw error;
    }
  }

  static async update(id, appointmentData) {
    try {
      const { 
        date_appointment,
        id_employee_appointment,
        id_state_appointment,
        idupdater_user_appointment 
      } = appointmentData;
      
      await pool.execute(`
        UPDATE appointments 
        SET 
          date_appointment = ?,
          id_employee_appointment = ?,
          id_state_appointment = ?,
          idupdater_user_appointment = ?
        WHERE id_appointment = ?
      `, [
        date_appointment,
        id_employee_appointment,
        id_state_appointment,
        idupdater_user_appointment, 
        id
      ]);

      return await this.getById(id);
    } catch (error) {
      throw error;
    }
  }

  static async updateState(id, stateId, updaterId) {
    try {
      await pool.execute(`
        UPDATE appointments 
        SET 
          id_state_appointment = ?,
          idupdater_user_appointment = ?
        WHERE id_appointment = ?
      `, [stateId, updaterId, id]);

      return await this.getById(id);
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.execute(`
        DELETE FROM appointments 
        WHERE id_appointment = ?
      `, [id]);
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async getAppointmentReports(appointmentId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          ar.id_appointmentreport,
          ar.observations_appointmentreport,
          ar.height_appointmentreport,
          ar.weight_appointmentreport,
          ar.createdate_appointmentreport,
          ar.updatedate_appointmentreport
        FROM appointmentreports ar
        WHERE ar.id_appointment_appointmentreport = ?
        ORDER BY ar.createdate_appointmentreport DESC
      `, [appointmentId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static formatAppointment(appointment) {
    return {
      id: appointment.id_appointment,
      date: appointment.date_appointment,
      employeeId: appointment.id_employee_appointment,
      employeeName: appointment.firstname_employee ? `${appointment.firstname_employee} ${appointment.lastname_employee}` : null,
      stateId: appointment.id_state_appointment,
      stateName: appointment.name_state,
      createdAt: appointment.createdate_appointment,
      updatedAt: appointment.updatedate_appointment
    };
  }
}

module.exports = Appointment;
