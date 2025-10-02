const { pool } = require('../config/database');

class Employee {
  static async getAll(filters = {}) {
    try {
      let query = `
        SELECT 
          e.id_employee,
          e.firstname_employee,
          e.lastname_employee,
          e.phone_employee,
          e.profession_employee,
          e.id_branch_employee,
          e.id_area_employee,
          b.name_branch,
          a.name_area,
          e.id_state_employee,
          e.createdate_employee,
          e.updatedate_employee
        FROM employees e
        LEFT JOIN branches b ON e.id_branch_employee = b.id_branch
        LEFT JOIN areas a ON e.id_area_employee = a.id_area
        WHERE 1=1
      `;
      
      const params = [];
      
      // Filtro por sucursal
      if (filters.branch) {
        query += ` AND e.id_branch_employee = ?`;
        params.push(filters.branch);
      }
      
      // Filtro por área
      if (filters.area) {
        query += ` AND e.id_area_employee = ?`;
        params.push(filters.area);
      }
      
      // Filtro por estado activo (asumiendo que estado 1 = activo)
      if (filters.active !== null) {
        if (filters.active) {
          query += ` AND e.id_state_employee = 1`;
        } else {
          query += ` AND e.id_state_employee != 1`;
        }
      }
      
      query += ` ORDER BY e.firstname_employee ASC, e.lastname_employee ASC`;
      
      // Paginación
      if (filters.limit) {
        query += ` LIMIT ?`;
        params.push(filters.limit);
        
        if (filters.offset) {
          query += ` OFFSET ?`;
          params.push(filters.offset);
        }
      }
      
      const [rows] = await pool.execute(query, params);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getById(id) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          e.id_employee,
          e.firstname_employee,
          e.lastname_employee,
          e.phone_employee,
          e.profession_employee,
          e.id_branch_employee,
          b.name_branch,
          e.createdate_employee,
          e.updatedate_employee
        FROM employees e
        LEFT JOIN branches b ON e.id_branch_employee = b.id_branch
        WHERE e.id_employee = ?
      `, [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async getByBranch(branchId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          e.id_employee,
          e.firstname_employee,
          e.lastname_employee,
          e.phone_employee,
          e.profession_employee,
          e.id_branch_employee,
          b.name_branch,
          e.createdate_employee,
          e.updatedate_employee
        FROM employees e
        LEFT JOIN branches b ON e.id_branch_employee = b.id_branch
        WHERE e.id_branch_employee = ?
        ORDER BY e.firstname_employee ASC, e.lastname_employee ASC
      `, [branchId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getByPosition(position) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          e.id_employee,
          e.firstname_employee,
          e.lastname_employee,
          e.phone_employee,
          e.profession_employee,
          e.id_branch_employee,
          b.name_branch,
          e.createdate_employee,
          e.updatedate_employee
        FROM employees e
        LEFT JOIN branches b ON e.id_branch_employee = b.id_branch
        WHERE e.profession_employee = ?
        ORDER BY e.firstname_employee ASC, e.lastname_employee ASC
      `, [position]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async create(employeeData) {
    try {
      const { 
        firstname_employee,
        lastname_employee,
        phone_employee,
        profession_employee,
        id_branch_employee,
        idcreate_user_employee 
      } = employeeData;
      
      const [result] = await pool.execute(`
        INSERT INTO employees (
          firstname_employee,
          lastname_employee,
          phone_employee,
          profession_employee,
          id_branch_employee,
          idcreate_user_employee,
          idupdater_user_employee
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `, [
        firstname_employee,
        lastname_employee,
        phone_employee,
        profession_employee,
        id_branch_employee,
        idcreate_user_employee, 
        idcreate_user_employee
      ]);

      return await this.getById(result.insertId);
    } catch (error) {
      throw error;
    }
  }

  static async update(id, employeeData) {
    try {
      const { 
        firstname_employee,
        lastname_employee,
        phone_employee,
        profession_employee,
        id_branch_employee,
        idupdater_user_employee 
      } = employeeData;
      
      await pool.execute(`
        UPDATE employees 
        SET 
          firstname_employee = ?,
          lastname_employee = ?,
          phone_employee = ?,
          profession_employee = ?,
          id_branch_employee = ?,
          idupdater_user_employee = ?
        WHERE id_employee = ?
      `, [
        firstname_employee,
        lastname_employee,
        phone_employee,
        profession_employee,
        id_branch_employee,
        idupdater_user_employee, 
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
        DELETE FROM employees 
        WHERE id_employee = ?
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
          e.id_employee,
          e.firstname_employee,
          e.lastname_employee,
          e.phone_employee,
          e.profession_employee,
          e.id_branch_employee,
          b.name_branch,
          e.createdate_employee,
          e.updatedate_employee
        FROM employees e
        LEFT JOIN branches b ON e.id_branch_employee = b.id_branch
        WHERE e.firstname_employee LIKE ? 
           OR e.lastname_employee LIKE ?
           OR CONCAT(e.firstname_employee, ' ', e.lastname_employee) LIKE ?
        ORDER BY e.firstname_employee ASC, e.lastname_employee ASC
      `, [`%${searchTerm}%`, `%${searchTerm}%`, `%${searchTerm}%`]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getByArea(areaId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          e.id_employee,
          e.firstname_employee,
          e.lastname_employee,
          e.phone_employee,
          e.profession_employee,
          e.id_branch_employee,
          e.id_area_employee,
          b.name_branch,
          a.name_area,
          e.createdate_employee,
          e.updatedate_employee
        FROM employees e
        LEFT JOIN branches b ON e.id_branch_employee = b.id_branch
        LEFT JOIN areas a ON e.id_area_employee = a.id_area
        WHERE e.id_area_employee = ?
        ORDER BY e.firstname_employee ASC, e.lastname_employee ASC
      `, [areaId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getPositions() {
    try {
      const [rows] = await pool.execute(`
        SELECT DISTINCT profession_employee
        FROM employees
        WHERE profession_employee IS NOT NULL
        ORDER BY profession_employee ASC
      `);
      return rows.map(row => row.profession_employee);
    } catch (error) {
      throw error;
    }
  }

  static formatEmployee(employee) {
    return {
      id: employee.id_employee,
      firstname: employee.firstname_employee,
      lastname: employee.lastname_employee,
      fullName: `${employee.firstname_employee} ${employee.lastname_employee}`,
      phone: employee.phone_employee,
      profession: employee.profession_employee,
      branchId: employee.id_branch_employee,
      branchName: employee.name_branch,
      areaId: employee.id_area_employee,
      areaName: employee.name_area,
      stateId: employee.id_state_employee,
      createdAt: employee.createdate_employee,
      updatedAt: employee.updatedate_employee
    };
  }
}

module.exports = Employee;