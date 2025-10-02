const { pool } = require('../config/database');

class Role {
  static async getAll() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          id_role,
          name_role,
          description_role,
          createdate_role,
          updatedate_role
        FROM roles 
        ORDER BY name_role ASC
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
          id_role,
          name_role,
          description_role,
          createdate_role,
          updatedate_role
        FROM roles 
        WHERE id_role = ?
      `, [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async getByName(name) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          id_role,
          name_role,
          description_role,
          createdate_role,
          updatedate_role
        FROM roles 
        WHERE name_role = ?
      `, [name]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async create(roleData) {
    try {
      const { name_role, description_role, idcreate_user_role } = roleData;
      
      const [result] = await pool.execute(`
        INSERT INTO roles (
          name_role,
          description_role,
          idcreate_user_role,
          idupdater_user_role
        ) VALUES (?, ?, ?, ?)
      `, [name_role, description_role, idcreate_user_role, idcreate_user_role]);

      return await this.getById(result.insertId);
    } catch (error) {
      throw error;
    }
  }

  static async update(id, roleData) {
    try {
      const { name_role, description_role, idupdater_user_role } = roleData;
      
      await pool.execute(`
        UPDATE roles 
        SET 
          name_role = ?,
          description_role = ?,
          idupdater_user_role = ?
        WHERE id_role = ?
      `, [name_role, description_role, idupdater_user_role, id]);

      return await this.getById(id);
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.execute(`
        DELETE FROM roles 
        WHERE id_role = ?
      `, [id]);
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async getUsersByRole(roleId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          u.id_user,
          u.name_user,
          u.email_user,
          u.username_user,
          u.createdate_user
        FROM users u
        WHERE u.id_role_user = ?
        ORDER BY u.name_user ASC
      `, [roleId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static formatRole(role) {
    return {
      id: role.id_role,
      name: role.name_role,
      description: role.description_role,
      createdAt: role.createdate_role,
      updatedAt: role.updatedate_role
    };
  }
}

module.exports = Role;
