const { pool } = require('../config/database');

class Schedule {
  static async getAll() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          id_schedule,
          hour_schedule,
          createdate_schedule,
          updatedate_schedule
        FROM schedules 
        ORDER BY hour_schedule ASC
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
          id_schedule,
          hour_schedule,
          createdate_schedule,
          updatedate_schedule
        FROM schedules 
        WHERE id_schedule = ?
      `, [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async getByHour(hour) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          id_schedule,
          hour_schedule,
          createdate_schedule,
          updatedate_schedule
        FROM schedules 
        WHERE hour_schedule = ?
      `, [hour]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async create(scheduleData) {
    try {
      const { hour_schedule, idcreate_user_schedule } = scheduleData;
      
      const [result] = await pool.execute(`
        INSERT INTO schedules (
          hour_schedule,
          idcreate_user_schedule,
          idupdater_user_schedule
        ) VALUES (?, ?, ?)
      `, [hour_schedule, idcreate_user_schedule, idcreate_user_schedule]);

      return await this.getById(result.insertId);
    } catch (error) {
      throw error;
    }
  }

  static async update(id, scheduleData) {
    try {
      const { hour_schedule, idupdater_user_schedule } = scheduleData;
      
      await pool.execute(`
        UPDATE schedules 
        SET 
          hour_schedule = ?,
          idupdater_user_schedule = ?
        WHERE id_schedule = ?
      `, [hour_schedule, idupdater_user_schedule, id]);

      return await this.getById(id);
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.execute(`
        DELETE FROM schedules 
        WHERE id_schedule = ?
      `, [id]);
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async getAvailableHours() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          s.id_schedule,
          s.hour_schedule,
          COUNT(sa.id_structureappointment) as appointment_count
        FROM schedules s
        LEFT JOIN structureappointments sa ON s.id_schedule = sa.id_schedule_structureappointment
          AND sa.active_structureappointment = 1
        GROUP BY s.id_schedule, s.hour_schedule
        ORDER BY s.hour_schedule ASC
      `);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getSchedulesByTimeRange(startTime, endTime) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          id_schedule,
          hour_schedule,
          createdate_schedule,
          updatedate_schedule
        FROM schedules 
        WHERE hour_schedule BETWEEN ? AND ?
        ORDER BY hour_schedule ASC
      `, [startTime, endTime]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static formatSchedule(schedule) {
    return {
      id: schedule.id_schedule,
      hour: schedule.hour_schedule,
      hourFormatted: this.formatTime(schedule.hour_schedule),
      createdAt: schedule.createdate_schedule,
      updatedAt: schedule.updatedate_schedule
    };
  }

  static formatTime(timeString) {
    if (!timeString) return null;
    
    // Convert HH:MM:SS to HH:MM AM/PM format
    const [hours, minutes] = timeString.split(':');
    const hour24 = parseInt(hours);
    const hour12 = hour24 === 0 ? 12 : hour24 > 12 ? hour24 - 12 : hour24;
    const ampm = hour24 >= 12 ? 'PM' : 'AM';
    
    return `${hour12}:${minutes} ${ampm}`;
  }
}

module.exports = Schedule;