const { pool } = require('../config/database');

class State {
  static async getAll() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          id_state,
          name_state
        FROM states 
        ORDER BY name_state ASC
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
          id_state,
          name_state
        FROM states 
        WHERE id_state = ?
      `, [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async create(stateData) {
    try {
      const { name_state } = stateData;
      
      const [result] = await pool.execute(`
        INSERT INTO states (
          name_state
        ) VALUES (?)
      `, [name_state]);

      return await this.getById(result.insertId);
    } catch (error) {
      throw error;
    }
  }

  static async update(id, stateData) {
    try {
      const { name_state } = stateData;
      
      await pool.execute(`
        UPDATE states 
        SET 
          name_state = ?
        WHERE id_state = ?
      `, [name_state, id]);

      return await this.getById(id);
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.execute(`
        DELETE FROM states 
        WHERE id_state = ?
      `, [id]);
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static formatState(state) {
    return {
      id: state.id_state,
      name: state.name_state
    };
  }
}

module.exports = State;
