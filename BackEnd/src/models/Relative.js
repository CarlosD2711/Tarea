const { pool } = require('../config/database');

class Relative {
  static async getAll() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          r.id_relative,
          r.idprincipal_patient_relative,
          r.idsecondary_patient_relative,
          r.relationship_relative,
          p1.firstname_patient as principal_patient_name,
          p1.lastname_patient as principal_patient_lastname,
          p2.firstname_patient as secondary_patient_name,
          p2.lastname_patient as secondary_patient_lastname,
          r.createdate_relative,
          r.updatedate_relative
        FROM relatives r
        LEFT JOIN patients p1 ON r.idprincipal_patient_relative = p1.id_patient
        LEFT JOIN patients p2 ON r.idsecondary_patient_relative = p2.id_patient
        ORDER BY r.id_relative ASC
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
          r.id_relative,
          r.idprincipal_patient_relative,
          r.idsecondary_patient_relative,
          r.relationship_relative,
          p1.firstname_patient as principal_patient_name,
          p1.lastname_patient as principal_patient_lastname,
          p2.firstname_patient as secondary_patient_name,
          p2.lastname_patient as secondary_patient_lastname,
          r.createdate_relative,
          r.updatedate_relative
        FROM relatives r
        LEFT JOIN patients p1 ON r.idprincipal_patient_relative = p1.id_patient
        LEFT JOIN patients p2 ON r.idsecondary_patient_relative = p2.id_patient
        WHERE r.id_relative = ?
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
          r.id_relative,
          r.idprincipal_patient_relative,
          r.idsecondary_patient_relative,
          r.relationship_relative,
          p1.firstname_patient as principal_patient_name,
          p1.lastname_patient as principal_patient_lastname,
          p2.firstname_patient as secondary_patient_name,
          p2.lastname_patient as secondary_patient_lastname,
          r.createdate_relative,
          r.updatedate_relative
        FROM relatives r
        LEFT JOIN patients p1 ON r.idprincipal_patient_relative = p1.id_patient
        LEFT JOIN patients p2 ON r.idsecondary_patient_relative = p2.id_patient
        WHERE r.idprincipal_patient_relative = ? OR r.idsecondary_patient_relative = ?
        ORDER BY r.id_relative ASC
      `, [patientId, patientId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async create(relativeData) {
    try {
      const { 
        idprincipal_patient_relative, 
        idsecondary_patient_relative, 
        relationship_relative,
        idcreate_user_relative,
        idupdater_user_relative
      } = relativeData;

      const [result] = await pool.execute(`
        INSERT INTO relatives (
          idprincipal_patient_relative, 
          idsecondary_patient_relative, 
          relationship_relative,
          idcreate_user_relative,
          idupdater_user_relative
        ) VALUES (?, ?, ?, ?, ?)
      `, [
        idprincipal_patient_relative, 
        idsecondary_patient_relative, 
        relationship_relative,
        idcreate_user_relative || 1,
        idupdater_user_relative || 1
      ]);

      return await this.getById(result.insertId);
    } catch (error) {
      throw error;
    }
  }

  static async update(id, relativeData) {
    try {
      const { 
        idprincipal_patient_relative, 
        idsecondary_patient_relative, 
        relationship_relative,
        idupdater_user_relative
      } = relativeData;

      await pool.execute(`
        UPDATE relatives SET 
          idprincipal_patient_relative = ?, 
          idsecondary_patient_relative = ?, 
          relationship_relative = ?,
          idupdater_user_relative = ?
        WHERE id_relative = ?
      `, [
        idprincipal_patient_relative, 
        idsecondary_patient_relative, 
        relationship_relative,
        idupdater_user_relative || 1,
        id
      ]);

      return await this.getById(id);
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const relative = await this.getById(id);
      if (!relative) {
        throw new Error('Familiar no encontrado');
      }

      await pool.execute('DELETE FROM relatives WHERE id_relative = ?', [id]);
      return relative;
    } catch (error) {
      throw error;
    }
  }

  static async getByPatient(patientId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          r.id_relative,
          r.idprincipal_patient_relative,
          r.idsecondary_patient_relative,
          r.relationship_relative,
          p1.name_patient as principal_patient_name,
          p1.lastname_patient as principal_patient_lastname,
          p2.name_patient as secondary_patient_name,
          p2.lastname_patient as secondary_patient_lastname,
          r.createdate_relative,
          r.updatedate_relative
        FROM relatives r
        LEFT JOIN patients p1 ON r.idprincipal_patient_relative = p1.id_patient
        LEFT JOIN patients p2 ON r.idsecondary_patient_relative = p2.id_patient
        WHERE r.idprincipal_patient_relative = ? OR r.idsecondary_patient_relative = ?
        ORDER BY r.id_relative ASC
      `, [patientId, patientId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static formatRelative(relative) {
    if (!relative) return null;
    
    return {
      id: relative.id_relative,
      principalPatientId: relative.idprincipal_patient_relative,
      secondaryPatientId: relative.idsecondary_patient_relative,
      relationship: relative.relationship_relative,
      principalPatient: {
        name: relative.principal_patient_name,
        lastname: relative.principal_patient_lastname
      },
      secondaryPatient: {
        name: relative.secondary_patient_name,
        lastname: relative.secondary_patient_lastname
      },
      createdAt: relative.createdate_relative,
      updatedAt: relative.updatedate_relative
    };
  }
}

module.exports = Relative;
