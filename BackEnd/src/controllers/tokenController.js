const Token = require('../models/Token');

class TokenController {
  static async getAllTokens(req, res) {
    try {
      const { user, active, limit = 20, offset = 0 } = req.query;
      const filters = { user: user ? parseInt(user) : null, active: active !== undefined ? active === 'true' : null, limit: Math.min(parseInt(limit), 100), offset: parseInt(offset) };
      const result = await Token.getAll(filters);
      return res.status(200).json({ success: true, message: 'Tokens obtenidos exitosamente', data: { tokens: result.tokens || result } });
    } catch (error) {
      console.error('Error obteniendo tokens:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async getTokenById(req, res) {
    try {
      const { id } = req.params;
      const token = await Token.getById(parseInt(id));
      if (!token) return res.status(404).json({ success: false, message: 'Token no encontrado' });
      return res.status(200).json({ success: true, message: 'Token obtenido exitosamente', data: { token } });
    } catch (error) {
      console.error('Error obteniendo token:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async createToken(req, res) {
    try {
      const tokenId = await Token.create(req.body);
      return res.status(201).json({ success: true, message: 'Token creado exitosamente', data: { id: tokenId } });
    } catch (error) {
      console.error('Error creando token:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async updateToken(req, res) {
    try {
      const { id } = req.params;
      const updated = await Token.update(parseInt(id), req.body);
      if (!updated) return res.status(404).json({ success: false, message: 'Token no encontrado' });
      return res.status(200).json({ success: true, message: 'Token actualizado exitosamente' });
    } catch (error) {
      console.error('Error actualizando token:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async deleteToken(req, res) {
    try {
      const { id } = req.params;
      const deleted = await Token.delete(parseInt(id));
      if (!deleted) return res.status(404).json({ success: false, message: 'Token no encontrado' });
      return res.status(200).json({ success: true, message: 'Token eliminado exitosamente' });
    } catch (error) {
      console.error('Error eliminando token:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async getTokensByUser(req, res) {
    try {
      const { userId } = req.params;
      const tokens = await Token.getByUser(parseInt(userId));
      return res.status(200).json({ success: true, message: 'Tokens por usuario obtenidos exitosamente', data: { tokens } });
    } catch (error) {
      console.error('Error obteniendo tokens por usuario:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async validateToken(req, res) {
    try {
      const { token } = req.body;
      const isValid = await Token.validate(token);
      return res.status(200).json({ success: true, message: 'Token validado', data: { valid: isValid } });
    } catch (error) {
      console.error('Error validando token:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }

  static async revokeToken(req, res) {
    try {
      const { token } = req.body;
      const revoked = await Token.revoke(token);
      if (!revoked) return res.status(404).json({ success: false, message: 'Token no encontrado' });
      return res.status(200).json({ success: true, message: 'Token revocado exitosamente' });
    } catch (error) {
      console.error('Error revocando token:', error);
      return res.status(500).json({ success: false, message: 'Error interno del servidor', error: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
  }
}

module.exports = TokenController;