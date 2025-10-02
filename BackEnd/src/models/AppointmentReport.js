const { pool } = require('../config/database');

class AppointmentReport {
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
          a.time_appointment,
          p.firstname_patient,
          p.lastname_patient,
          ar.createdate_appointmentreport,
          ar.updatedate_appointmentreport
        FROM appointmentreports ar
        LEFT JOIN structureappointments sa ON ar.id_appointment_appointmentreport = sa.id_appointment_structureappointment
        LEFT JOIN appointments a ON sa.id_appointment_structureappointment = a.id_appointment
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
          a.time_appointment,
          p.firstname_patient,
          p.lastname_patient,
          ar.createdate_appointmentreport,
          ar.updatedate_appointmentreport
        FROM appointmentreports ar
        LEFT JOIN structureappointments sa ON ar.id_appointment_appointmentreport = sa.id_appointment_structureappointment
        LEFT JOIN appointments a ON sa.id_appointment_structureappointment = a.id_appointment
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

  static async getByPatient(patientId) {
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
          a.time_appointment,
          ar.createdate_appointmentreport,
          ar.updatedate_appointmentreport
        FROM appointmentreports ar
        LEFT JOIN structureappointments sa ON ar.id_appointment_appointmentreport = sa.id_appointment_structureappointment
        LEFT JOIN appointments a ON sa.id_appointment_structureappointment = a.id_appointment
        LEFT JOIN archives arch ON ar.id_archive_appointmentreport = arch.id_archive
        WHERE sa.id_patient_structureappointment = ?
        ORDER BY ar.createdate_appointmentreport DESC
      `, [patientId]);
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
        idcreate_user_appointmentreport 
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
          idupdater_user_appointmentreport
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        id_archive_appointmentreport,
        id_appointment_appointmentreport,
        objective_appointmentreport,
        observations_appointmentreport,
        height_appointmentreport,
        weight_appointmentreport,
        idcreate_user_appointmentreport, 
        idcreate_user_appointmentreport
      ]);

      return await this.getById(result.insertId);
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
      
      await pool.execute(`
        UPDATE appointmentreports 
        SET 
          id_archive_appointmentreport = ?,
          id_appointment_appointmentreport = ?,
          objective_appointmentreport = ?,
          observations_appointmentreport = ?,
          height_appointmentreport = ?,
          weight_appointmentreport = ?,
          idupdater_user_appointmentreport = ?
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

      return await this.getById(id);
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.execute(`
        DELETE FROM appointmentreports 
        WHERE id_appointmentreport = ?
      `, [id]);
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async getPatientHistory(patientId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          ar.id_appointmentreport,
          ar.objective_appointmentreport,
          ar.observations_appointmentreport,
          ar.height_appointmentreport,
          ar.weight_appointmentreport,
          a.date_appointment,
          a.time_appointment,
          ar.createdate_appointmentreport
        FROM appointmentreports ar
        LEFT JOIN appointments a ON ar.id_appointment_appointmentreport = a.id_appointment
        WHERE a.id_patient_appointment = ?
        ORDER BY a.date_appointment DESC, a.time_appointment DESC
      `, [patientId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getVitalSigns(patientId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          ar.height_appointmentreport,
          ar.weight_appointmentreport,
          a.date_appointment,
          ar.createdate_appointmentreport
        FROM appointmentreports ar
        LEFT JOIN appointments a ON ar.id_appointment_appointmentreport = a.id_appointment
        WHERE a.id_patient_appointment = ?
          AND (ar.height_appointmentreport IS NOT NULL OR ar.weight_appointmentreport IS NOT NULL)
        ORDER BY a.date_appointment DESC
        LIMIT 10
      `, [patientId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async calculateBMI(height, weight) {
    if (!height || !weight || height <= 0 || weight <= 0) {
      return null;
    }
    
    // Height in meters, weight in kg
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    
    return {
      value: Math.round(bmi * 100) / 100,
      category: this.getBMICategory(bmi)
    };
  }

  static getBMICategory(bmi) {
    if (bmi < 18.5) return 'Bajo peso';
    if (bmi < 25) return 'Peso normal';
    if (bmi < 30) return 'Sobrepeso';
    return 'Obesidad';
  }

  static formatAppointmentReport(report) {
    const bmi = this.calculateBMI(report.height_appointmentreport, report.weight_appointmentreport);
    
    return {
      id: report.id_appointmentreport,
      archiveId: report.id_archive_appointmentreport,
      appointmentId: report.id_appointment_appointmentreport,
      objective: report.objective_appointmentreport,
      observations: report.observations_appointmentreport,
      height: report.height_appointmentreport,
      weight: report.weight_appointmentreport,
      bmi: bmi,
      appointmentDate: report.date_appointment,
      appointmentTime: report.time_appointment,
      patientName: report.firstname_patient ? `${report.firstname_patient} ${report.lastname_patient}` : null,
      createdAt: report.createdate_appointmentreport,
      updatedAt: report.updatedate_appointmentreport
    };
  }
}

module.exports = AppointmentReport;
