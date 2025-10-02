const { pool } = require('../config/database');

class Week {
  static async getAll() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          id_week,
          name_week
        FROM weeks 
        ORDER BY id_week ASC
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
          id_week,
          name_week
        FROM weeks 
        WHERE id_week = ?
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
          id_week,
          name_week
        FROM weeks 
        WHERE name_week = ?
      `, [name]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async create(weekData) {
    try {
      const { name_week } = weekData;
      
      const [result] = await pool.execute(`
        INSERT INTO weeks (name_week) VALUES (?)
      `, [name_week]);

      return await this.getById(result.insertId);
    } catch (error) {
      throw error;
    }
  }

  static async update(id, weekData) {
    try {
      const { name_week } = weekData;
      
      await pool.execute(`
        UPDATE weeks 
        SET name_week = ?
        WHERE id_week = ?
      `, [name_week, id]);

      return await this.getById(id);
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.execute(`
        DELETE FROM weeks 
        WHERE id_week = ?
      `, [id]);
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async getWeekSchedules(weekId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          sa.id_structureappointment,
          sa.id_appointment_structureappointment,
          sa.id_user_structureappointment,
          sa.id_patient_structureappointment,
          sa.id_schedule_structureappointment,
          s.hour_schedule,
          u.name_user,
          p.name_patient,
          p.lastname_patient,
          sa.active_structureappointment
        FROM structureappointments sa
        LEFT JOIN schedules s ON sa.id_schedule_structureappointment = s.id_schedule
        LEFT JOIN users u ON sa.id_user_structureappointment = u.id_user
        LEFT JOIN patients p ON sa.id_patient_structureappointment = p.id_patient
        WHERE sa.id_week_structureappointment = ?
        ORDER BY s.hour_schedule ASC
      `, [weekId]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async initializeDefaultWeeks() {
    try {
      const defaultWeeks = [
        'Lunes',
        'Martes',
        'Miércoles',
        'Jueves',
        'Viernes',
        'Sábado',
        'Domingo'
      ];

      const results = [];
      for (const weekName of defaultWeeks) {
        const existing = await this.getByName(weekName);
        if (!existing) {
          const created = await this.create({ name_week: weekName });
          results.push(created);
        } else {
          results.push(existing);
        }
      }
      
      return results;
    } catch (error) {
      throw error;
    }
  }

  static formatWeek(week) {
    return {
      id: week.id_week,
      name: week.name_week,
      dayNumber: this.getDayNumber(week.name_week)
    };
  }

  static getDayNumber(weekName) {
    const dayMap = {
      'Lunes': 1,
      'Martes': 2,
      'Miércoles': 3,
      'Jueves': 4,
      'Viernes': 5,
      'Sábado': 6,
      'Domingo': 0
    };
    return dayMap[weekName] || null;
  }
}

module.exports = Week;
