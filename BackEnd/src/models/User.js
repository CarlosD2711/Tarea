const { pool } = require('../config/database');
const bcrypt = require('bcrypt');

class User {
  static async getAll() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          u.id_user,
          u.name_user,
          u.email_user,
          u.username_user,
          u.id_role_user,
          r.name_role,
          u.id_branch_user,
          b.name_branch,
          u.createdate_user,
          u.updatedate_user
        FROM users u
        LEFT JOIN roles r ON u.id_role_user = r.id_role
        LEFT JOIN branches b ON u.id_branch_user = b.id_branch
        ORDER BY u.name_user ASC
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
          u.id_user,
          u.name_user,
          u.email_user,
          u.username_user,
          u.id_role_user,
          r.name_role,
          u.id_branch_user,
          b.name_branch,
          u.createdate_user,
          u.updatedate_user
        FROM users u
        LEFT JOIN roles r ON u.id_role_user = r.id_role
        LEFT JOIN branches b ON u.id_branch_user = b.id_branch
        WHERE u.id_user = ?
      `, [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async getByEmail(email) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          u.id_user,
          u.name_user,
          u.email_user,
          u.username_user,
          u.password_user,
          u.id_role_user,
          r.name_role,
          u.id_branch_user,
          b.name_branch,
          u.createdate_user,
          u.updatedate_user
        FROM users u
        LEFT JOIN roles r ON u.id_role_user = r.id_role
        LEFT JOIN branches b ON u.id_branch_user = b.id_branch
        WHERE u.email_user = ?
      `, [email]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async getByUsername(username) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          u.id_user,
          u.name_user,
          u.email_user,
          u.username_user,
          u.password_user,
          u.id_role_user,
          r.name_role,
          u.id_branch_user,
          b.name_branch,
          u.createdate_user,
          u.updatedate_user
        FROM users u
        LEFT JOIN roles r ON u.id_role_user = r.id_role
        LEFT JOIN branches b ON u.id_branch_user = b.id_branch
        WHERE u.username_user = ?
      `, [username]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async create(userData) {
    try {
      const { 
        name_user, 
        email_user, 
        username_user, 
        password_user,
        id_role_user,
        id_branch_user,
        idcreate_user_user 
      } = userData;
      
      // Hash password
      const hashedPassword = await bcrypt.hash(password_user, 10);
      
      const [result] = await pool.execute(`
        INSERT INTO users (
          name_user,
          email_user,
          username_user,
          password_user,
          id_role_user,
          id_branch_user,
          idcreate_user_user,
          idupdater_user_user
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        name_user, 
        email_user, 
        username_user, 
        hashedPassword,
        id_role_user,
        id_branch_user,
        idcreate_user_user, 
        idcreate_user_user
      ]);

      return await this.getById(result.insertId);
    } catch (error) {
      throw error;
    }
  }

  static async update(id, userData) {
    try {
      const { 
        name_user, 
        email_user, 
        username_user,
        id_role_user,
        id_branch_user,
        idupdater_user_user 
      } = userData;
      
      await pool.execute(`
        UPDATE users 
        SET 
          name_user = ?,
          email_user = ?,
          username_user = ?,
          id_role_user = ?,
          id_branch_user = ?,
          idupdater_user_user = ?
        WHERE id_user = ?
      `, [
        name_user, 
        email_user, 
        username_user,
        id_role_user,
        id_branch_user,
        idupdater_user_user, 
        id
      ]);

      return await this.getById(id);
    } catch (error) {
      throw error;
    }
  }

  static async updatePassword(id, newPassword, updaterId) {
    try {
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      
      await pool.execute(`
        UPDATE users 
        SET 
          password_user = ?,
          idupdater_user_user = ?
        WHERE id_user = ?
      `, [hashedPassword, updaterId, id]);

      return await this.getById(id);
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.execute(`
        DELETE FROM users 
        WHERE id_user = ?
      `, [id]);
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async validatePassword(plainPassword, hashedPassword) {
    try {
      return await bcrypt.compare(plainPassword, hashedPassword);
    } catch (error) {
      throw error;
    }
  }

  static async getByRole(roleId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          u.id_user,
          u.name_user,
          u.email_user,
          u.username_user,
          u.id_role_user,
          r.name_role,
          u.id_branch_user,
          b.name_branch,
          u.createdate_user,
          u.updatedate_user
        FROM users u
        LEFT JOIN roles r ON u.id_role_user = r.id_role
        LEFT JOIN branches b ON u.id_branch_user = b.id_branch
        WHERE u.id_role_user = ?
        ORDER BY u.name_user ASC
      `, [roleId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getByBranch(branchId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          u.id_user,
          u.name_user,
          u.email_user,
          u.username_user,
          u.id_role_user,
          r.name_role,
          u.id_branch_user,
          b.name_branch,
          u.createdate_user,
          u.updatedate_user
        FROM users u
        LEFT JOIN roles r ON u.id_role_user = r.id_role
        LEFT JOIN branches b ON u.id_branch_user = b.id_branch
        WHERE u.id_branch_user = ?
        ORDER BY u.name_user ASC
      `, [branchId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static formatUser(user) {
    return {
      id: user.id_user,
      name: user.name_user,
      email: user.email_user,
      username: user.username_user,
      roleId: user.id_role_user,
      roleName: user.name_role,
      branchId: user.id_branch_user,
      branchName: user.name_branch,
      createdAt: user.createdate_user,
      updatedAt: user.updatedate_user
    };
  }
}

module.exports = User;
