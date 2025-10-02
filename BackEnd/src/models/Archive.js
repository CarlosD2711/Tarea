const { pool } = require('../config/database');

class Archive {
  static async getAll() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          a.id_archive,
          a.id_patient_archive,
          p.firstname_patient,
          p.lastname_patient,
          a.createdate_archive,
          a.updatedate_archive
        FROM archives a
        LEFT JOIN patients p ON a.id_patient_archive = p.id_patient
        ORDER BY a.createdate_archive DESC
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
          a.id_archive,
          a.id_patient_archive,
          p.firstname_patient,
          p.lastname_patient,
          a.createdate_archive,
          a.updatedate_archive
        FROM archives a
        LEFT JOIN patients p ON a.id_patient_archive = p.id_patient
        WHERE a.id_archive = ?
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
          a.id_archive,
          a.id_patient_archive,
          a.createdate_archive,
          a.updatedate_archive
        FROM archives a
        WHERE a.id_patient_archive = ?
        ORDER BY a.createdate_archive DESC
      `, [patientId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getByType(type) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          a.id_archive,
          a.id_patient_archive,
          p.firstname_patient,
          p.lastname_patient,
          a.createdate_archive,
          a.updatedate_archive
        FROM archives a
        LEFT JOIN patients p ON a.id_patient_archive = p.id_patient
        ORDER BY a.createdate_archive DESC
      `);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async create(archiveData) {
    try {
      const { 
        id_patient_archive,
        idcreate_user_archive 
      } = archiveData;
      
      const [result] = await pool.execute(`
        INSERT INTO archives (
          id_patient_archive,
          idcreate_user_archive,
          idupdater_user_archive
        ) VALUES (?, ?, ?)
      `, [
        id_patient_archive,
        idcreate_user_archive, 
        idcreate_user_archive
      ]);

      return await this.getById(result.insertId);
    } catch (error) {
      throw error;
    }
  }

  static async update(id, archiveData) {
    try {
      const { 
        id_patient_archive,
        idupdater_user_archive 
      } = archiveData;
      
      await pool.execute(`
        UPDATE archives 
        SET 
          id_patient_archive = ?,
          idupdater_user_archive = ?
        WHERE id_archive = ?
      `, [
        id_patient_archive,
        idupdater_user_archive, 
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
        DELETE FROM archives 
        WHERE id_archive = ?
      `, [id]);
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async searchByName(searchTerm) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          a.id_archive,
          a.id_patient_archive,
          p.firstname_patient,
          p.lastname_patient,
          a.createdate_archive,
          a.updatedate_archive
        FROM archives a
        LEFT JOIN patients p ON a.id_patient_archive = p.id_patient
        ORDER BY a.createdate_archive DESC
      `);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getFileTypes() {
    try {
      const [rows] = await pool.execute(`
        SELECT DISTINCT id_archive
        FROM archives
        ORDER BY id_archive ASC
      `);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getTotalSize() {
    try {
      const [rows] = await pool.execute(`
        SELECT COUNT(*) as total_count
        FROM archives
      `);
      return rows[0].total_count || 0;
    } catch (error) {
      throw error;
    }
  }

  static formatArchive(archive) {
    return {
      id: archive.id_archive,
      patientId: archive.id_patient_archive,
      patientName: archive.firstname_patient ? `${archive.firstname_patient} ${archive.lastname_patient}` : null,
      createdAt: archive.createdate_archive,
      updatedAt: archive.updatedate_archive
    };
  }

  static formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
}

module.exports = Archive;
