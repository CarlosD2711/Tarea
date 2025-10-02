const { pool } = require('../config/database');

class Department {
  static async getAll() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          id_department,
          name_department,
          createdate_department,
          updatedate_department
        FROM departments 
        ORDER BY name_department ASC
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
          id_department,
          name_department,
          createdate_department,
          updatedate_department
        FROM departments 
        WHERE id_department = ?
      `, [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async create(departmentData) {
    try {
      const { name_department, idcreate_user_department } = departmentData;
      
      const [result] = await pool.execute(`
        INSERT INTO departments (
          name_department,
          idcreate_user_department,
          idupdater_user_department
        ) VALUES (?, ?, ?)
      `, [name_department, idcreate_user_department, idcreate_user_department]);

      return await this.getById(result.insertId);
    } catch (error) {
      throw error;
    }
  }

  static async update(id, departmentData) {
    try {
      const { name_department, idupdater_user_department } = departmentData;
      
      await pool.execute(`
        UPDATE departments 
        SET 
          name_department = ?,
          idupdater_user_department = ?
        WHERE id_department = ?
      `, [name_department, idupdater_user_department, id]);

      return await this.getById(id);
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.execute(`
        DELETE FROM departments 
        WHERE id_department = ?
      `, [id]);
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async getMunicipalities(id) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          m.id_municipality,
          m.name_municipality,
          m.id_department_municipality,
          m.createdate_municipality,
          m.updatedate_municipality
        FROM municipalities m
        WHERE m.id_department_municipality = ?
        ORDER BY m.name_municipality ASC
      `, [id]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static formatDepartment(department) {
    return {
      id: department.id_department,
      name: department.name_department,
      createdAt: department.createdate_department,
      updatedAt: department.updatedate_department
    };
  }
}

module.exports = Department;
