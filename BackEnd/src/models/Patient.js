const { pool } = require('../config/database');

class Patient {

  // Obtener todos los pacientes con filtros avanzados
  static async getAll(filters = {}) {
    try {
      const {
        available,
        branch,
        area,
        gender,
        minAge,
        maxAge,
        department,
        municipality,
        search,
        limit = 20,
        offset = 0
      } = filters;

      let query = `
        SELECT 
          p.id_patient,
          p.firstname_patient,
          p.lastname_patient,
          p.age_patient,
          p.gender_patient,
          p.photo_url_patient,
          p.status_patient,
          p.createdate_patient,
          p.updatedate_patient,
          
          b.id_branch,
          b.name_branch,
          
          a.id_area,
          a.name_area,
          a.description_area,
          
          d.id_department,
          d.name_department,
          
          m.id_municipality,
          m.name_municipality,
          
          -- Estadísticas del paciente
          COALESCE(donation_stats.total_donations, 0) as total_donations,
          COALESCE(donation_stats.total_amount, 0) as total_amount_received,
          0 as has_active_sponsorship
          
        FROM patients p
        LEFT JOIN branches b ON p.id_branch_patient = b.id_branch
        LEFT JOIN patientareas pa ON p.id_patient = pa.id_patient_patientarea
        LEFT JOIN areas a ON pa.id_area_patientarea = a.id_area
        LEFT JOIN departments d ON b.id_department_branch = d.id_department
        LEFT JOIN municipalities m ON b.id_municipality_branch = m.id_municipality
        
        -- Subconsulta para estadísticas de donaciones
        LEFT JOIN (
          SELECT 
            don.id_patient_donations,
            COUNT(*) as total_donations,
            SUM(don.amount_donation) as total_amount
          FROM donations don
          WHERE don.id_patient_donations IS NOT NULL
          GROUP BY don.id_patient_donations
        ) donation_stats ON p.id_patient = donation_stats.id_patient_donations
        
        WHERE 1=1
      `;

      const params = [];

      // Filtros dinámicos
      if (available !== null) {
        query += ` AND p.status_patient = ?`;
        params.push(available ? 'activo' : 'inactivo');
      }

      if (branch) {
        query += ` AND p.id_branch_patient = ?`;
        params.push(branch);
      }

      if (area) {
        query += ` AND pa.id_area_patientarea = ?`;
        params.push(area);
      }

      if (gender) {
        query += ` AND p.gender_patient = ?`;
        params.push(gender);
      }

      if (minAge) {
        query += ` AND p.age_patient >= ?`;
        params.push(minAge);
      }

      if (maxAge) {
        query += ` AND p.age_patient <= ?`;
        params.push(maxAge);
      }

      if (department) {
        query += ` AND d.id_department = ?`;
        params.push(department);
      }

      if (municipality) {
        query += ` AND m.id_municipality = ?`;
        params.push(municipality);
      }

      if (search) {
        query += ` AND (
          p.firstname_patient LIKE ? OR 
          p.lastname_patient LIKE ? OR 
          b.name_branch LIKE ? OR
          a.name_area LIKE ?
        )`;
        const searchTerm = `%${search}%`;
        params.push(searchTerm, searchTerm, searchTerm, searchTerm);
      }

      // Ordenamiento
      query += ` ORDER BY p.createdate_patient DESC`;

      // Consulta para contar total (sin LIMIT)
      let countQuery = query.replace(
        /SELECT[\s\S]*?FROM/,
        'SELECT COUNT(DISTINCT p.id_patient) as total FROM'
      ).replace(/ORDER BY.*$/, '');

      // Paginación
      query += ` LIMIT ? OFFSET ?`;
      params.push(limit, offset);

      console.log('🔍 Ejecutando consulta de pacientes:', { 
        filters, 
        paramsCount: params.length 
      });

      // Ejecutar ambas consultas
      const [patients] = await pool.execute(query, params);
      const [countResult] = await pool.execute(countQuery, params.slice(0, -2)); // Remover limit y offset

      console.log('✅ Pacientes obtenidos:', { 
        count: patients.length, 
        total: countResult[0]?.total || 0 
      });

      return {
        patients: patients.map(patient => this.formatPatient(patient)),
        total: countResult[0]?.total || 0,
        limit,
        offset
      };

    } catch (error) {
      console.error('Error obteniendo pacientes:', error);
      throw error;
    }
  }

  // Obtener paciente por ID con información completa
  static async getById(id) {
    try {
      const query = `
        SELECT 
          p.*,
          b.id_branch,
          b.name_branch,
          b.phone_branch,
          a.id_area,
          a.name_area,
          a.description_area,
          d.id_department,
          d.name_department,
          m.id_municipality,
          m.name_municipality,
          
          -- Estadísticas de donaciones
          COALESCE(stats.total_donations, 0) as total_donations,
          COALESCE(stats.total_amount, 0) as total_amount_received,
          COALESCE(stats.last_donation_date, NULL) as last_donation_date
          
        FROM patients p
        LEFT JOIN branches b ON p.id_branch_patient = b.id_branch
        LEFT JOIN patientareas pa ON p.id_patient = pa.id_patient_patientarea
        LEFT JOIN areas a ON pa.id_area_patientarea = a.id_area
        LEFT JOIN departments d ON b.id_department_branch = d.id_department
        LEFT JOIN municipalities m ON b.id_municipality_branch = m.id_municipality
        
        -- Estadísticas de donaciones
        LEFT JOIN (
          SELECT 
            don.id_patient_donations,
            COUNT(*) as total_donations,
            SUM(don.amount_donation) as total_amount,
            MAX(don.createdate_donation) as last_donation_date
          FROM donations don
          WHERE don.id_patient_donations = ?
          GROUP BY don.id_patient_donations
        ) stats ON p.id_patient = stats.id_patient_donations
        
        WHERE p.id_patient = ?
      `;

      const [rows] = await pool.execute(query, [id, id]);

      if (rows.length === 0) {
        return null;
      }

      console.log('✅ Paciente obtenido por ID:', { 
        id, 
        name: `${rows[0].firstname_patient} ${rows[0].lastname_patient}` 
      });

      return this.formatPatient(rows[0]);

    } catch (error) {
      console.error('Error obteniendo paciente por ID:', error);
      throw error;
    }
  }

  // Obtener paciente por CUI
  static async getByCUI(cui) {
    try {
      const query = `
        SELECT 
          p.*,
          b.id_branch,
          b.name_branch,
          d.id_department,
          d.name_department,
          m.id_municipality,
          m.name_municipality
        FROM patients p
        LEFT JOIN branches b ON p.id_branch_patient = b.id_branch
        LEFT JOIN departments d ON b.id_department_branch = d.id_department
        LEFT JOIN municipalities m ON b.id_municipality_branch = m.id_municipality
        WHERE p.cui_patient = ?
      `;

      const [rows] = await pool.execute(query, [cui]);

      if (rows.length === 0) {
        return null;
      }

      console.log('✅ Paciente obtenido por CUI:', { 
        cui, 
        name: `${rows[0].firstname_patient} ${rows[0].lastname_patient}` 
      });

      return this.formatPatient(rows[0]);

    } catch (error) {
      console.error('Error obteniendo paciente por CUI:', error);
      throw error;
    }
  }

  // Buscar pacientes con filtros avanzados
  static async search(searchParams) {
    try {
      const {
        query: searchQuery,
        branch,
        area,
        gender,
        minAge,
        maxAge,
        department,
        municipality,
        available,
        limit = 20,
        offset = 0
      } = searchParams;

      let query = `
        SELECT 
          p.*,
          b.name_branch,
          a.name_area,
          d.name_department,
          m.name_municipality,
          COALESCE(stats.total_donations, 0) as total_donations,
          
          -- Relevancia de búsqueda
          (
            CASE WHEN p.firstname_patient LIKE ? THEN 4 ELSE 0 END +
            CASE WHEN p.lastname_patient LIKE ? THEN 4 ELSE 0 END +
            CASE WHEN b.name_branch LIKE ? THEN 1 ELSE 0 END +
            CASE WHEN a.name_area LIKE ? THEN 1 ELSE 0 END
          ) as search_relevance
          
        FROM patients p
        LEFT JOIN branches b ON p.id_branch_patient = b.id_branch
        LEFT JOIN patientareas pa ON p.id_patient = pa.id_patient_patientarea
        LEFT JOIN areas a ON pa.id_area_patientarea = a.id_area
        LEFT JOIN departments d ON b.id_department_branch = d.id_department
        LEFT JOIN municipalities m ON b.id_municipality_branch = m.id_municipality
        LEFT JOIN (
          SELECT 
            don.id_patient_donations,
            COUNT(*) as total_donations
          FROM donations don
          WHERE don.id_patient_donations IS NOT NULL
          GROUP BY don.id_patient_donations
        ) stats ON p.id_patient = stats.id_patient_donations
        
        WHERE (
          p.firstname_patient LIKE ? OR 
          p.lastname_patient LIKE ? OR 
          b.name_branch LIKE ? OR
          a.name_area LIKE ?
        )
      `;

      const searchTerm = `%${searchQuery}%`;
      const params = [
        // Para relevancia
        searchTerm, searchTerm, searchTerm, searchTerm,
        // Para WHERE
        searchTerm, searchTerm, searchTerm, searchTerm
      ];

      // Filtros adicionales
      if (branch) {
        query += ` AND p.id_branch_patient = ?`;
        params.push(branch);
      }

      if (area) {
        query += ` AND pa.id_area_patientarea = ?`;
        params.push(area);
      }

      if (gender) {
        query += ` AND p.gender_patient = ?`;
        params.push(gender);
      }

      if (minAge) {
        query += ` AND p.age_patient >= ?`;
        params.push(minAge);
      }

      if (maxAge) {
        query += ` AND p.age_patient <= ?`;
        params.push(maxAge);
      }

      if (department) {
        query += ` AND d.id_department = ?`;
        params.push(department);
      }

      if (municipality) {
        query += ` AND m.id_municipality = ?`;
        params.push(municipality);
      }

      if (available !== null) {
        query += ` AND p.status_patient = ?`;
        params.push(available ? 'activo' : 'inactivo');
      }

      // Ordenar por relevancia y fecha
      query += ` ORDER BY search_relevance DESC, p.createdate_patient DESC`;

      // Contar total
      let countQuery = query.replace(
        /SELECT[\s\S]*?FROM/,
        'SELECT COUNT(DISTINCT p.id_patient) as total FROM'
      ).replace(/ORDER BY.*$/, '');

      // Paginación
      query += ` LIMIT ? OFFSET ?`;
      params.push(limit, offset);

      const [patients] = await pool.execute(query, params);
      const [countResult] = await pool.execute(countQuery, params.slice(0, -2));

      console.log('✅ Búsqueda de pacientes completada:', { 
        query: searchQuery, 
        results: patients.length 
      });

      return {
        patients: patients.map(patient => this.formatPatient(patient)),
        total: countResult[0]?.total || 0,
        limit,
        offset
      };

    } catch (error) {
      console.error('Error en búsqueda de pacientes:', error);
      throw error;
    }
  }

  // Obtener pacientes por sucursal
  static async getByBranch(branchId, options = {}) {
    try {
      const { limit = 20, offset = 0 } = options;

      const query = `
        SELECT 
          p.*,
          b.name_branch,
          a.name_area,
          COALESCE(stats.total_donations, 0) as total_donations
        FROM patients p
        LEFT JOIN branches b ON p.id_branch_patient = b.id_branch
        LEFT JOIN patientareas pa ON p.id_patient = pa.id_patient_patientarea
        LEFT JOIN areas a ON pa.id_area_patientarea = a.id_area
        LEFT JOIN (
          SELECT 
            don.id_patient_donations,
            COUNT(*) as total_donations
          FROM donations don
          WHERE don.id_patient_donations IS NOT NULL
          GROUP BY don.id_patient_donations
        ) stats ON p.id_patient = stats.id_patient_donations
        WHERE p.id_branch_patient = ?
        ORDER BY p.createdate_patient DESC
        LIMIT ? OFFSET ?
      `;

      const [patients] = await pool.execute(query, [branchId, limit, offset]);

      // Contar total
      const [countResult] = await pool.execute(
        'SELECT COUNT(*) as total FROM patients WHERE id_branch_patient = ?',
        [branchId]
      );

      return {
        patients: patients.map(patient => this.formatPatient(patient)),
        total: countResult[0].total,
        limit,
        offset
      };

    } catch (error) {
      console.error('Error obteniendo pacientes por sucursal:', error);
      throw error;
    }
  }

  // Obtener pacientes similares
  static async getSimilar(patientId, limit = 5) {
    try {
      // Primero obtener el paciente de referencia
      const referencePatient = await this.getById(patientId);
      
      if (!referencePatient) {
        throw new Error('Paciente de referencia no encontrado');
      }

      const query = `
        SELECT 
          p.*,
          b.name_branch,
          a.name_area,
          
          -- Score de similitud
          (
            CASE WHEN p.gender_patient = ? THEN 2 ELSE 0 END +
            CASE WHEN pa.id_area_patientarea = ? THEN 3 ELSE 0 END +
            CASE WHEN p.id_branch_patient = ? THEN 1 ELSE 0 END +
            CASE WHEN ABS(p.age_patient - ?) <= 2 THEN 2 ELSE 0 END +
            CASE WHEN p.status_patient = ? THEN 1 ELSE 0 END
          ) as similarity_score
          
        FROM patients p
        LEFT JOIN branches b ON p.id_branch_patient = b.id_branch
        LEFT JOIN patientareas pa ON p.id_patient = pa.id_patient_patientarea
        LEFT JOIN areas a ON pa.id_area_patientarea = a.id_area
        WHERE p.id_patient != ?
          AND p.status_patient = 'activo'
        HAVING similarity_score > 0
        ORDER BY similarity_score DESC, p.createdate_patient DESC
        LIMIT ?
      `;

      const [patients] = await pool.execute(query, [
        referencePatient.gender_patient,
        referencePatient.id_area,
        referencePatient.id_branch,
        referencePatient.age_patient,
        referencePatient.status_patient,
        patientId,
        limit
      ]);

      console.log('✅ Pacientes similares obtenidos:', { 
        referenceId: patientId, 
        similar: patients.length 
      });

      return patients.map(patient => this.formatPatient(patient));

    } catch (error) {
      console.error('Error obteniendo pacientes similares:', error);
      throw error;
    }
  }

  // Obtener estadísticas generales
  static async getStats() {
    try {
      const query = `
        SELECT 
          COUNT(*) as total_patients,
          SUM(CASE WHEN p.status_patient = 'activo' THEN 1 ELSE 0 END) as available_patients,
          SUM(CASE WHEN p.gender_patient = 'M' THEN 1 ELSE 0 END) as male_patients,
          SUM(CASE WHEN p.gender_patient = 'F' THEN 1 ELSE 0 END) as female_patients,
          AVG(p.age_patient) as average_age,
          MIN(p.age_patient) as youngest_age,
          MAX(p.age_patient) as oldest_age,
          
          -- Distribución por rango de edad
          SUM(CASE WHEN p.age_patient BETWEEN 0 AND 5 THEN 1 ELSE 0 END) as age_0_5,
          SUM(CASE WHEN p.age_patient BETWEEN 6 AND 10 THEN 1 ELSE 0 END) as age_6_10,
          SUM(CASE WHEN p.age_patient BETWEEN 11 AND 15 THEN 1 ELSE 0 END) as age_11_15,
          SUM(CASE WHEN p.age_patient BETWEEN 16 AND 18 THEN 1 ELSE 0 END) as age_16_18,
          
          -- Estadísticas por sucursal
          COUNT(DISTINCT p.id_branch_patient) as total_branches_with_patients,
          
          -- Estadísticas por área
          COUNT(DISTINCT pa.id_area_patientarea) as total_areas_with_patients
          
        FROM patients p
        LEFT JOIN patientareas pa ON p.id_patient = pa.id_patient_patientarea
      `;

      const [stats] = await pool.execute(query);

      // Estadísticas adicionales por sucursal
      const [branchStats] = await pool.execute(`
        SELECT 
          b.name_branch,
          COUNT(p.id_patient) as patient_count,
          SUM(CASE WHEN p.status_patient = 'activo' THEN 1 ELSE 0 END) as available_count
        FROM branches b
        LEFT JOIN patients p ON b.id_branch = p.id_branch_patient
        GROUP BY b.id_branch, b.name_branch
        ORDER BY patient_count DESC
        LIMIT 5
      `);

      // Estadísticas por área
      const [areaStats] = await pool.execute(`
        SELECT 
          a.name_area,
          COUNT(p.id_patient) as patient_count,
          SUM(CASE WHEN p.status_patient = 'activo' THEN 1 ELSE 0 END) as available_count
        FROM areas a
        LEFT JOIN patientareas pa ON a.id_area = pa.id_area_patientarea
        LEFT JOIN patients p ON pa.id_patient_patientarea = p.id_patient
        GROUP BY a.id_area, a.name_area
        ORDER BY patient_count DESC
        LIMIT 5
      `);

      console.log('✅ Estadísticas de pacientes obtenidas');

      return {
        ...stats[0],
        topBranches: branchStats,
        topAreas: areaStats,
        calculatedAt: new Date().toISOString()
      };

    } catch (error) {
      console.error('Error obteniendo estadísticas de pacientes:', error);
      throw error;
    }
  }

  // Crear nuevo paciente
  static async create(patientData) {
    try {
      // Calcular edad automáticamente
      const birthDate = new Date(patientData.birthdate_patient);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      
      // Obtener el próximo ID disponible
      const [maxIdResult] = await pool.execute('SELECT COALESCE(MAX(id_patient), 0) + 1 as next_id FROM patients');
      const nextId = maxIdResult[0].next_id;

      // Preparar datos con valores por defecto
      const patientDataWithDefaults = {
        id_patient: nextId,
        cui_patient: patientData.cui_patient,
        firstname_patient: patientData.firstname_patient,
        middlename_patient: patientData.middlename_patient || null,
        thirdname_patient: patientData.thirdname_patient || null,
        lastname_patient: patientData.lastname_patient,
        secondlastname_patient: patientData.secondlastname_patient || null,
        thirdlastname_patient: patientData.thirdlastname_patient || null,
        birthdate_patient: patientData.birthdate_patient,
        idbirth_department_patient: patientData.idbirth_department_patient || 1,
        idbirth_municipality_patient: patientData.idbirth_municipality_patient || 1,
        age_patient: age,
        weight_patient: patientData.weight_patient || 0,
        schooling_patient: patientData.schooling_patient || 'No especificado',
        phone_patient: patientData.phone_patient || 'No especificado',
        id_department_patient: patientData.id_department_patient || 1,
        id_municipality_patient: patientData.id_municipality_patient,
        address_patient: patientData.address_patient || 'No especificada',
        gender_patient: patientData.gender_patient,
        religion_patient: patientData.religion_patient || 'No especificada',
        maritalstatus_patient: patientData.maritalstatus_patient || 'Soltero',
        dependentfamily_patient: patientData.dependentfamily_patient || false,
        reasonforconsultation_patient: patientData.reasonforconsultation_patient || 'Consulta general',
        referreddoctor_patient: patientData.referreddoctor_patient || 'No especificado',
        id_branch_patient: patientData.id_branch_patient,
        id_state_patient: patientData.id_state_patient || 1,
        idcreate_user_patient: patientData.idcreate_user_patient || 1,
        idupdater_user_patient: patientData.idupdater_user_patient || 1,
        photo_url_patient: patientData.photo_url_patient || null,
        status_patient: patientData.status_patient || 'available'
      };

      const query = `
        INSERT INTO patients (
          id_patient, cui_patient, firstname_patient, middlename_patient, thirdname_patient,
          lastname_patient, secondlastname_patient, thirdlastname_patient, birthdate_patient,
          idbirth_department_patient, idbirth_municipality_patient, age_patient, weight_patient,
          schooling_patient, phone_patient, id_department_patient, id_municipality_patient,
          address_patient, gender_patient, religion_patient, maritalstatus_patient,
          dependentfamily_patient, reasonforconsultation_patient, referreddoctor_patient,
          id_branch_patient, id_state_patient, idcreate_user_patient, idupdater_user_patient,
          photo_url_patient, status_patient
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      const values = [
        patientDataWithDefaults.id_patient, patientDataWithDefaults.cui_patient, 
        patientDataWithDefaults.firstname_patient, patientDataWithDefaults.middlename_patient, 
        patientDataWithDefaults.thirdname_patient, patientDataWithDefaults.lastname_patient, 
        patientDataWithDefaults.secondlastname_patient, patientDataWithDefaults.thirdlastname_patient, 
        patientDataWithDefaults.birthdate_patient, patientDataWithDefaults.idbirth_department_patient, 
        patientDataWithDefaults.idbirth_municipality_patient, patientDataWithDefaults.age_patient, 
        patientDataWithDefaults.weight_patient,
        patientDataWithDefaults.schooling_patient, patientDataWithDefaults.phone_patient, 
        patientDataWithDefaults.id_department_patient, patientDataWithDefaults.id_municipality_patient,
        patientDataWithDefaults.address_patient, patientDataWithDefaults.gender_patient, 
        patientDataWithDefaults.religion_patient, patientDataWithDefaults.maritalstatus_patient,
        patientDataWithDefaults.dependentfamily_patient, patientDataWithDefaults.reasonforconsultation_patient, 
        patientDataWithDefaults.referreddoctor_patient, patientDataWithDefaults.id_branch_patient, 
        patientDataWithDefaults.id_state_patient, patientDataWithDefaults.idcreate_user_patient, 
        patientDataWithDefaults.idupdater_user_patient, patientDataWithDefaults.photo_url_patient, 
        patientDataWithDefaults.status_patient
      ];

      const [result] = await pool.execute(query, values);
      
      if (result.affectedRows > 0) {
        // Retornar el paciente creado
        return await this.getById(patientDataWithDefaults.id_patient);
      }
      
      throw new Error('No se pudo crear el paciente');
    } catch (error) {
      console.error('Error creating patient:', error);
      throw error;
    }
  }

  // Actualizar foto del paciente (método original con JSON)
  static async updatePhoto(patientId, photoUrl) {
    try {
      const [result] = await pool.execute(`
        UPDATE patients 
        SET photo_patient = ?, updatedate_patient = NOW() 
        WHERE id_patient = ?
      `, [photoUrl, patientId]);

      console.log('✅ Foto de paciente actualizada:', { patientId, photoUrl });

      return result.affectedRows > 0;

    } catch (error) {
      console.error('Error actualizando foto de paciente:', error);
      throw error;
    }
  }

  // Actualizar path de la foto del paciente (método simplificado)
  static async updatePhotoPath(patientId, photoPath) {
    try {
      const [result] = await pool.execute(`
        UPDATE patients 
        SET photo_url_patient = ?, updatedate_patient = NOW() 
        WHERE id_patient = ?
      `, [photoPath, patientId]);

      console.log('✅ Path de foto actualizado:', { patientId, photoPath });

      return result.affectedRows > 0;

    } catch (error) {
      console.error('Error actualizando path de foto:', error);
      throw error;
    }
  }

  // Formatear datos del paciente para respuesta consistente
  static formatPatient(patient) {
    return {
      id: patient.id_patient,
      firstName: patient.firstname_patient,
      lastName: patient.lastname_patient,
      fullName: `${patient.firstname_patient} ${patient.lastname_patient || ''}`.trim(),
      age: patient.age_patient,
      gender: patient.gender_patient,
      photoUrl: patient.photo_url_patient,
      available: patient.status_patient === 'activo',
      createdAt: patient.createdate_patient,
      updatedAt: patient.updatedate_patient,
      
      branch: {
        id: patient.id_branch,
        name: patient.name_branch,
        phone: patient.phone_branch
      },
      
      area: {
        id: patient.id_area,
        name: patient.name_area,
        description: patient.description_area
      },
      
      location: {
        department: {
          id: patient.id_department,
          name: patient.name_department
        },
        municipality: {
          id: patient.id_municipality,
          name: patient.name_municipality
        }
      },
      
      stats: {
        totalDonations: patient.total_donations || 0,
        totalAmountReceived: parseFloat(patient.total_amount_received) || 0,
        lastDonationDate: patient.last_donation_date,
        hasActiveSponsorship: false
      },
      
      // Campos adicionales para búsqueda
      ...(patient.search_relevance && {
        searchRelevance: patient.search_relevance
      }),
      
      ...(patient.similarity_score && {
        similarityScore: patient.similarity_score
      })
    };
  }
}

module.exports = Patient;