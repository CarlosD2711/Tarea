const { pool } = require('../config/database');

class Municipality {
  static async getAll() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          m.id_municipality,
          m.name_municipality,
          m.id_department_municipality,
          d.name_department,
          m.createdate_municipality,
          m.updatedate_municipality
        FROM municipalities m
        LEFT JOIN departments d ON m.id_department_municipality = d.id_department
        ORDER BY d.name_department ASC, m.name_municipality ASC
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
          m.id_municipality,
          m.name_municipality,
          m.id_department_municipality,
          d.name_department,
          m.createdate_municipality,
          m.updatedate_municipality
        FROM municipalities m
        LEFT JOIN departments d ON m.id_department_municipality = d.id_department
        WHERE m.id_municipality = ?
      `, [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async getByDepartment(departmentId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          m.id_municipality,
          m.name_municipality,
          m.id_department_municipality,
          d.name_department,
          m.createdate_municipality,
          m.updatedate_municipality
        FROM municipalities m
        LEFT JOIN departments d ON m.id_department_municipality = d.id_department
        WHERE m.id_department_municipality = ?
        ORDER BY m.name_municipality ASC
      `, [departmentId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async create(municipalityData) {
    try {
      const { 
        name_municipality, 
        id_department_municipality, 
        idcreate_user_municipality 
      } = municipalityData;
      
      const [result] = await pool.execute(`
        INSERT INTO municipalities (
          name_municipality,
          id_department_municipality,
          idcreate_user_municipality,
          idupdater_user_municipality
        ) VALUES (?, ?, ?, ?)
      `, [
        name_municipality, 
        id_department_municipality, 
        idcreate_user_municipality, 
        idcreate_user_municipality
      ]);

      return await this.getById(result.insertId);
    } catch (error) {
      throw error;
    }
  }

  static async update(id, municipalityData) {
    try {
      const { 
        name_municipality, 
        id_department_municipality, 
        idupdater_user_municipality 
      } = municipalityData;
      
      await pool.execute(`
        UPDATE municipalities 
        SET 
          name_municipality = ?,
          id_department_municipality = ?,
          idupdater_user_municipality = ?
        WHERE id_municipality = ?
      `, [
        name_municipality, 
        id_department_municipality, 
        idupdater_user_municipality, 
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
        DELETE FROM municipalities 
        WHERE id_municipality = ?
      `, [id]);
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static formatMunicipality(municipality) {
    return {
      id: municipality.id_municipality,
      name: municipality.name_municipality,
      departmentId: municipality.id_department_municipality,
      departmentName: municipality.name_department,
      createdAt: municipality.createdate_municipality,
      updatedAt: municipality.updatedate_municipality
    };
  }
}

module.exports = Municipality;