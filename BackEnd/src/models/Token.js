const { pool } = require('../config/database');
const crypto = require('crypto');

class Token {
  static async getAll() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          t.id_token,
          t.id_user_token,
          t.token_token,
          t.created_token,
          t.expires_token,
          t.active_token,
          t.ip_token,
          u.name_user
        FROM tokens t
        LEFT JOIN users u ON t.id_user_token = u.id_user
        ORDER BY t.created_token DESC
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
          t.id_token,
          t.id_user_token,
          t.token_token,
          t.created_token,
          t.expires_token,
          t.active_token,
          t.ip_token,
          u.name_user
        FROM tokens t
        LEFT JOIN users u ON t.id_user_token = u.id_user
        WHERE t.id_token = ?
      `, [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async getByToken(token) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          t.id_token,
          t.id_user_token,
          t.token_token,
          t.created_token,
          t.expires_token,
          t.active_token,
          t.ip_token,
          u.name_user
        FROM tokens t
        LEFT JOIN users u ON t.id_user_token = u.id_user
        WHERE t.token_token = ?
      `, [token]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async getByUser(userId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          t.id_token,
          t.id_user_token,
          t.token_token,
          t.created_token,
          t.expires_token,
          t.active_token,
          t.ip_token
        FROM tokens t
        WHERE t.id_user_token = ?
        ORDER BY t.created_token DESC
      `, [userId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }



  static async getActiveTokens() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          t.id_token,
          t.id_user_token,
          t.token_token,
          t.created_token,
          t.expires_token,
          t.active_token,
          t.ip_token,
          u.name_user
        FROM tokens t
        LEFT JOIN users u ON t.id_user_token = u.id_user
        WHERE t.active_token = 1 
          AND t.expires_token > NOW()
        ORDER BY t.created_token DESC
      `);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async create(tokenData) {
    try {
      const { 
        id_user_token,
        expiry_hours = 24,
        idcreate_user_token,
        ip_token = null
      } = tokenData;
      
      // Generar token único
      const token = crypto.randomBytes(32).toString('hex');
      
      // Calcular fecha de expiración
      const expiryDate = new Date();
      expiryDate.setHours(expiryDate.getHours() + expiry_hours);
      
      const [result] = await pool.execute(`
        INSERT INTO tokens (
          id_user_token,
          token_token,
          expires_token,
          active_token,
          ip_token,
          idcreate_user_token,
          idupdater_user_token
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `, [
        id_user_token,
        token,
        expiryDate,
        true,
        ip_token,
        idcreate_user_token, 
        idcreate_user_token
      ]);

      return await this.getById(result.insertId);
    } catch (error) {
      throw error;
    }
  }

  static async createPasswordResetToken(userId, creatorId) {
    try {
      return await this.create({
        id_user_token: userId,
        expiry_hours: 2, // 2 horas para recuperación de contraseña
        idcreate_user_token: creatorId
      });
    } catch (error) {
      throw error;
    }
  }

  static async createEmailVerificationToken(userId, creatorId) {
    try {
      return await this.create({
        id_user_token: userId,
        expiry_hours: 48, // 48 horas para verificación de email
        idcreate_user_token: creatorId
      });
    } catch (error) {
      throw error;
    }
  }

  static async createAccessToken(userId, creatorId) {
    try {
      return await this.create({
        id_user_token: userId,
        expiry_hours: 24, // 24 horas para token de acceso
        idcreate_user_token: creatorId
      });
    } catch (error) {
      throw error;
    }
  }

  static async validateToken(token) {
    try {
      const tokenData = await this.getByToken(token);
      
      if (!tokenData) {
        return { valid: false, reason: 'Token not found' };
      }
      
      if (!tokenData.active_token) {
        return { valid: false, reason: 'Token is inactive' };
      }
      
      if (new Date() > new Date(tokenData.expires_token)) {
        return { valid: false, reason: 'Token expired' };
      }
      
      return { valid: true, token: tokenData };
    } catch (error) {
      throw error;
    }
  }

  static async markAsUsed(id, updaterId) {
    try {
      await pool.execute(`
        UPDATE tokens 
        SET 
          active_token = 0,
          idupdater_user_token = ?
        WHERE id_token = ?
      `, [updaterId, id]);

      return await this.getById(id);
    } catch (error) {
      throw error;
    }
  }

  static async invalidateToken(id, updaterId) {
    try {
      await pool.execute(`
        UPDATE tokens 
        SET 
          active_token = 0,
          idupdater_user_token = ?
        WHERE id_token = ?
      `, [updaterId, id]);

      return await this.getById(id);
    } catch (error) {
      throw error;
    }
  }

  static async invalidateUserTokens(userId) {
    try {
      await pool.execute(`
        UPDATE tokens 
        SET active_token = 0
        WHERE id_user_token = ? AND active_token = 1
      `, [userId]);

      return true;
    } catch (error) {
      throw error;
    }
  }

  static async cleanExpiredTokens() {
    try {
      const [result] = await pool.execute(`
        UPDATE tokens 
        SET active_token = 0
        WHERE expires_token < NOW() AND active_token = 1
      `);

      return result.affectedRows;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.execute(`
        DELETE FROM tokens 
        WHERE id_token = ?
      `, [id]);
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async getTokenStats() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          COUNT(*) as total,
          SUM(CASE WHEN active_token = 1 THEN 1 ELSE 0 END) as active,
          SUM(CASE WHEN expires_token < NOW() THEN 1 ELSE 0 END) as expired
        FROM tokens
      `);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static formatToken(token) {
    return {
      id: token.id_token,
      userId: token.id_user_token,
      token: token.token_token,
      expiryDate: token.expires_token,
      active: token.active_token,
      ipAddress: token.ip_token,
      createdAt: token.created_token,
      isExpired: new Date() > new Date(token.expires_token),
      isValid: token.active_token && new Date() <= new Date(token.expires_token)
    };
  }
}

module.exports = Token;
