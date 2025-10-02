const { pool } = require('../config/database');

class PatientArea {
  static async getAll() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          pa.id_patientarea,
          pa.id_patient_patientarea,
          pa.id_area_patientarea,
          pa.active_patientarea,
          p.name_patient,
          p.lastname_patient,
          p.cedula_patient,
          a.name_area,
          a.description_area,
          pa.createdate_patientarea,
          pa.updatedate_patientarea
        FROM patientareas pa
        LEFT JOIN patients p ON pa.id_patient_patientarea = p.id_patient
        LEFT JOIN areas a ON pa.id_area_patientarea = a.id_area
        ORDER BY p.name_patient ASC, a.name_area ASC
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
          pa.id_patientarea,
          pa.id_patient_patientarea,
          pa.id_area_patientarea,
          pa.active_patientarea,
          p.name_patient,
          p.lastname_patient,
          p.cedula_patient,
          p.phone_patient,
          p.email_patient,
          a.name_area,
          a.description_area,
          a.active_area,
          pa.createdate_patientarea,
          pa.updatedate_patientarea
        FROM patientareas pa
        LEFT JOIN patients p ON pa.id_patient_patientarea = p.id_patient
        LEFT JOIN areas a ON pa.id_area_patientarea = a.id_area
        WHERE pa.id_patientarea = ?
      `, [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async getByPatient(patientId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          pa.id_patientarea,
          pa.id_patient_patientarea,
          pa.id_area_patientarea,
          pa.active_patientarea,
          a.name_area,
          a.description_area,
          a.active_area,
          pa.createdate_patientarea,
          pa.updatedate_patientarea
        FROM patientareas pa
        LEFT JOIN areas a ON pa.id_area_patientarea = a.id_area
        WHERE pa.id_patient_patientarea = ?
        ORDER BY a.name_area ASC
      `, [patientId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getByArea(areaId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          pa.id_patientarea,
          pa.id_patient_patientarea,
          pa.id_area_patientarea,
          pa.active_patientarea,
          p.name_patient,
          p.lastname_patient,
          p.cedula_patient,
          p.phone_patient,
          p.email_patient,
          p.status_patient,
          pa.createdate_patientarea,
          pa.updatedate_patientarea
        FROM patientareas pa
        LEFT JOIN patients p ON pa.id_patient_patientarea = p.id_patient
        WHERE pa.id_area_patientarea = ?
        ORDER BY p.name_patient ASC, p.lastname_patient ASC
      `, [areaId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getActiveByPatient(patientId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          pa.id_patientarea,
          pa.id_patient_patientarea,
          pa.id_area_patientarea,
          pa.active_patientarea,
          a.name_area,
          a.description_area,
          a.active_area,
          pa.createdate_patientarea,
          pa.updatedate_patientarea
        FROM patientareas pa
        LEFT JOIN areas a ON pa.id_area_patientarea = a.id_area
        WHERE pa.id_patient_patientarea = ? AND pa.active_patientarea = 1
        ORDER BY a.name_area ASC
      `, [patientId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getActiveByArea(areaId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          pa.id_patientarea,
          pa.id_patient_patientarea,
          pa.id_area_patientarea,
          pa.active_patientarea,
          p.name_patient,
          p.lastname_patient,
          p.cedula_patient,
          p.phone_patient,
          p.email_patient,
          p.status_patient,
          pa.createdate_patientarea,
          pa.updatedate_patientarea
        FROM patientareas pa
        LEFT JOIN patients p ON pa.id_patient_patientarea = p.id_patient
        WHERE pa.id_area_patientarea = ? AND pa.active_patientarea = 1
        ORDER BY p.name_patient ASC, p.lastname_patient ASC
      `, [areaId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async create(patientAreaData) {
    try {
      const { 
        id_patient_patientarea,
        id_area_patientarea,
        active_patientarea = true,
        idcreate_user_patientarea 
      } = patientAreaData;
      
      // Verificar si ya existe la relación
      const existing = await this.findByPatientAndArea(id_patient_patientarea, id_area_patientarea);
      if (existing) {
        throw new Error('La relación entre el paciente y el área ya existe');
      }
      
      const [result] = await pool.execute(`
        INSERT INTO patientareas (
          id_patient_patientarea,
          id_area_patientarea,
          active_patientarea,
          idcreate_user_patientarea,
          idupdater_user_patientarea
        ) VALUES (?, ?, ?, ?, ?)
      `, [
        id_patient_patientarea,
        id_area_patientarea,
        active_patientarea,
        idcreate_user_patientarea, 
        idcreate_user_patientarea
      ]);

      return await this.getById(result.insertId);
    } catch (error) {
      throw error;
    }
  }

  static async update(id, patientAreaData) {
    try {
      const { 
        id_patient_patientarea,
        id_area_patientarea,
        active_patientarea,
        idupdater_user_patientarea 
      } = patientAreaData;
      
      // Verificar si ya existe otra relación con los mismos datos
      const existing = await this.findByPatientAndArea(id_patient_patientarea, id_area_patientarea, id);
      if (existing) {
        throw new Error('Ya existe otra relación entre el paciente y el área');
      }
      
      await pool.execute(`
        UPDATE patientareas 
        SET 
          id_patient_patientarea = ?,
          id_area_patientarea = ?,
          active_patientarea = ?,
          idupdater_user_patientarea = ?
        WHERE id_patientarea = ?
      `, [
        id_patient_patientarea,
        id_area_patientarea,
        active_patientarea,
        idupdater_user_patientarea, 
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
        UPDATE patientareas 
        SET 
          active_patientarea = NOT active_patientarea,
          idupdater_user_patientarea = ?
        WHERE id_patientarea = ?
      `, [updaterId, id]);

      return await this.getById(id);
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.execute(`
        DELETE FROM patientareas 
        WHERE id_patientarea = ?
      `, [id]);
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async findByPatientAndArea(patientId, areaId, excludeId = null) {
    try {
      let query = `
        SELECT id_patientarea
        FROM patientareas 
        WHERE id_patient_patientarea = ? AND id_area_patientarea = ?
      `;
      let params = [patientId, areaId];
      
      if (excludeId) {
        query += ' AND id_patientarea != ?';
        params.push(excludeId);
      }
      
      const [rows] = await pool.execute(query, params);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async assignPatientToArea(patientId, areaId, creatorId) {
    try {
      return await this.create({
        id_patient_patientarea: patientId,
        id_area_patientarea: areaId,
        active_patientarea: true,
        idcreate_user_patientarea: creatorId
      });
    } catch (error) {
      throw error;
    }
  }

  static async removePatientFromArea(patientId, areaId) {
    try {
      const [result] = await pool.execute(`
        DELETE FROM patientareas 
        WHERE id_patient_patientarea = ? AND id_area_patientarea = ?
      `, [patientId, areaId]);
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async getPatientAreasCount() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          a.name_area,
          COUNT(pa.id_patientarea) as total_patients,
          COUNT(CASE WHEN pa.active_patientarea = 1 THEN 1 END) as active_patients
        FROM areas a
        LEFT JOIN patientareas pa ON a.id_area = pa.id_area_patientarea
        GROUP BY a.id_area, a.name_area
        ORDER BY total_patients DESC
      `);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getPatientsByAreaStatus() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          a.name_area,
          p.status_patient,
          COUNT(*) as count
        FROM patientareas pa
        JOIN areas a ON pa.id_area_patientarea = a.id_area
        JOIN patients p ON pa.id_patient_patientarea = p.id_patient
        WHERE pa.active_patientarea = 1
        GROUP BY a.id_area, a.name_area, p.status_patient
        ORDER BY a.name_area ASC, p.status_patient ASC
      `);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static formatPatientArea(patientArea) {
    return {
      id: patientArea.id_patientarea,
      patientId: patientArea.id_patient_patientarea,
      areaId: patientArea.id_area_patientarea,
      active: patientArea.active_patientarea,
      patient: patientArea.name_patient ? {
        name: patientArea.name_patient,
        lastname: patientArea.lastname_patient,
        fullName: `${patientArea.name_patient} ${patientArea.lastname_patient}`,
        cedula: patientArea.cedula_patient,
        phone: patientArea.phone_patient,
        email: patientArea.email_patient,
        status: patientArea.status_patient
      } : null,
      area: patientArea.name_area ? {
        name: patientArea.name_area,
        description: patientArea.description_area,
        active: patientArea.active_area
      } : null,
      createdAt: patientArea.createdate_patientarea,
      updatedAt: patientArea.updatedate_patientarea
    };
  }
}

module.exports = PatientArea;
