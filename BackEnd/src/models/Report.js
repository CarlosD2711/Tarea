const { pool } = require('../config/database');

class Report {
  static async getAll() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          ar.id_appointmentreport,
          ar.id_archive_appointmentreport,
          ar.id_appointment_appointmentreport,
          ar.objective_appointmentreport,
          ar.observations_appointmentreport,
          ar.height_appointmentreport,
          ar.weight_appointmentreport,
          a.date_appointment,
          p.firstname_patient,
          p.lastname_patient,
          ar.createdate_appointmentreport,
          ar.updatedate_appointmentreport
        FROM appointmentreports ar
        LEFT JOIN appointments a ON ar.id_appointment_appointmentreport = a.id_appointment
        LEFT JOIN structureappointments sa ON a.id_appointment = sa.id_appointment_structureappointment
        LEFT JOIN patients p ON sa.id_patient_structureappointment = p.id_patient
        LEFT JOIN archives arch ON ar.id_archive_appointmentreport = arch.id_archive
        ORDER BY ar.createdate_appointmentreport DESC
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
          ar.id_appointmentreport,
          ar.id_archive_appointmentreport,
          ar.id_appointment_appointmentreport,
          ar.objective_appointmentreport,
          ar.observations_appointmentreport,
          ar.height_appointmentreport,
          ar.weight_appointmentreport,
          a.date_appointment,
          p.firstname_patient,
          p.lastname_patient,
          ar.createdate_appointmentreport,
          ar.updatedate_appointmentreport
        FROM appointmentreports ar
        LEFT JOIN appointments a ON ar.id_appointment_appointmentreport = a.id_appointment
        LEFT JOIN structureappointments sa ON a.id_appointment = sa.id_appointment_structureappointment
        LEFT JOIN patients p ON sa.id_patient_structureappointment = p.id_patient
        LEFT JOIN archives arch ON ar.id_archive_appointmentreport = arch.id_archive
        WHERE ar.id_appointmentreport = ?
      `, [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async getByAppointment(appointmentId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          ar.id_appointmentreport,
          ar.id_archive_appointmentreport,
          ar.id_appointment_appointmentreport,
          ar.objective_appointmentreport,
          ar.observations_appointmentreport,
          ar.height_appointmentreport,
          ar.weight_appointmentreport,
          ar.createdate_appointmentreport,
          ar.updatedate_appointmentreport
        FROM appointmentreports ar
        LEFT JOIN archives arch ON ar.id_archive_appointmentreport = arch.id_archive
        WHERE ar.id_appointment_appointmentreport = ?
        ORDER BY ar.createdate_appointmentreport DESC
      `, [appointmentId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getByUser(userId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          ar.id_appointmentreport,
          ar.id_archive_appointmentreport,
          ar.id_appointment_appointmentreport,
          ar.objective_appointmentreport,
          ar.observations_appointmentreport,
          ar.height_appointmentreport,
          ar.weight_appointmentreport,
          a.date_appointment,
          p.firstname_patient,
          p.lastname_patient,
          ar.createdate_appointmentreport,
          ar.updatedate_appointmentreport
        FROM appointmentreports ar
        LEFT JOIN appointments a ON ar.id_appointment_appointmentreport = a.id_appointment
        LEFT JOIN structureappointments sa ON a.id_appointment = sa.id_appointment_structureappointment
        LEFT JOIN patients p ON sa.id_patient_structureappointment = p.id_patient
        WHERE ar.idcreate_user_appointmentreport = ?
        ORDER BY ar.createdate_appointmentreport DESC
      `, [userId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getByDateRange(startDate, endDate) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          ar.id_appointmentreport,
          ar.id_archive_appointmentreport,
          ar.id_appointment_appointmentreport,
          ar.objective_appointmentreport,
          ar.observations_appointmentreport,
          ar.height_appointmentreport,
          ar.weight_appointmentreport,
          a.date_appointment,
          p.firstname_patient,
          p.lastname_patient,
          ar.createdate_appointmentreport,
          ar.updatedate_appointmentreport
        FROM appointmentreports ar
        LEFT JOIN appointments a ON ar.id_appointment_appointmentreport = a.id_appointment
        LEFT JOIN structureappointments sa ON a.id_appointment = sa.id_appointment_structureappointment
        LEFT JOIN patients p ON sa.id_patient_structureappointment = p.id_patient
        WHERE ar.createdate_appointmentreport BETWEEN ? AND ?
        ORDER BY ar.createdate_appointmentreport DESC
      `, [startDate, endDate]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async searchByContent(searchTerm) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          ar.id_appointmentreport,
          ar.id_archive_appointmentreport,
          ar.id_appointment_appointmentreport,
          ar.objective_appointmentreport,
          ar.observations_appointmentreport,
          ar.height_appointmentreport,
          ar.weight_appointmentreport,
          a.date_appointment,
          p.firstname_patient,
          p.lastname_patient,
          ar.createdate_appointmentreport,
          ar.updatedate_appointmentreport
        FROM appointmentreports ar
        LEFT JOIN appointments a ON ar.id_appointment_appointmentreport = a.id_appointment
        LEFT JOIN structureappointments sa ON a.id_appointment = sa.id_appointment_structureappointment
        LEFT JOIN patients p ON sa.id_patient_structureappointment = p.id_patient
        WHERE ar.objective_appointmentreport LIKE ? 
           OR ar.observations_appointmentreport LIKE ?
           OR p.firstname_patient LIKE ?
           OR p.lastname_patient LIKE ?
        ORDER BY ar.createdate_appointmentreport DESC
      `, [`%${searchTerm}%`, `%${searchTerm}%`, `%${searchTerm}%`, `%${searchTerm}%`]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async create(reportData) {
    try {
      const {
        id_archive_appointmentreport,
        id_appointment_appointmentreport,
        objective_appointmentreport,
        observations_appointmentreport,
        height_appointmentreport,
        weight_appointmentreport,
        idcreate_user_appointmentreport,
        idupdater_user_appointmentreport
      } = reportData;

      const [result] = await pool.execute(`
        INSERT INTO appointmentreports (
          id_archive_appointmentreport,
          id_appointment_appointmentreport,
          objective_appointmentreport,
          observations_appointmentreport,
          height_appointmentreport,
          weight_appointmentreport,
          idcreate_user_appointmentreport,
          idupdater_user_appointmentreport,
          createdate_appointmentreport,
          updatedate_appointmentreport
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
      `, [
        id_archive_appointmentreport,
        id_appointment_appointmentreport,
        objective_appointmentreport,
        observations_appointmentreport,
        height_appointmentreport,
        weight_appointmentreport,
        idcreate_user_appointmentreport,
        idupdater_user_appointmentreport
      ]);

      return { id: result.insertId, ...reportData };
    } catch (error) {
      throw error;
    }
  }

  static async update(id, reportData) {
    try {
      const {
        id_archive_appointmentreport,
        id_appointment_appointmentreport,
        objective_appointmentreport,
        observations_appointmentreport,
        height_appointmentreport,
        weight_appointmentreport,
        idupdater_user_appointmentreport
      } = reportData;

      const [result] = await pool.execute(`
        UPDATE appointmentreports SET
          id_archive_appointmentreport = ?,
          id_appointment_appointmentreport = ?,
          objective_appointmentreport = ?,
          observations_appointmentreport = ?,
          height_appointmentreport = ?,
          weight_appointmentreport = ?,
          idupdater_user_appointmentreport = ?,
          updatedate_appointmentreport = NOW()
        WHERE id_appointmentreport = ?
      `, [
        id_archive_appointmentreport,
        id_appointment_appointmentreport,
        objective_appointmentreport,
        observations_appointmentreport,
        height_appointmentreport,
        weight_appointmentreport,
        idupdater_user_appointmentreport,
        id
      ]);

      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.execute(`
        DELETE FROM appointmentreports WHERE id_appointmentreport = ?
      `, [id]);

      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Report;
