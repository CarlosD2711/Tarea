const Relative = require('../models/Relative');

class RelativeController {

  // GET - Obtener todos los familiares
  static async getAllRelatives(req, res) {
    try {
      const { 
        patientId,
        search,
        limit = 50,
        offset = 0
      } = req.query;

      console.log('🔄 Obteniendo familiares con filtros:', req.query);

      const filters = {
        patientId: patientId ? parseInt(patientId) : null,
        search: search || null,
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset)
      };

      let relatives;

      if (filters.search) {
        relatives = await Relative.searchByName(filters.search, filters);
      } else if (filters.patientId) {
        relatives = await Relative.getByPatient(filters.patientId, filters);
      } else {
        relatives = await Relative.getAll(filters);
      }

      console.log('✅ Familiares obtenidos:', { count: relatives.length });

      return res.status(200).json({
        success: true,
        message: 'Familiares obtenidos exitosamente',
        data: {
          relatives,
          pagination: {
            limit: filters.limit,
            offset: filters.offset,
            count: relatives.length
          },
          filters: {
            patientId: filters.patientId,
            search: filters.search
          }
        }
      });

    } catch (error) {
      console.error('Error obteniendo familiares:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener familiares'
      });
    }
  }

  // GET - Obtener familiar por ID
  static async getRelativeById(req, res) {
    try {
      const { id } = req.params;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del familiar debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo familiar:', id);

      const relative = await Relative.getById(parseInt(id));

      if (!relative) {
        console.log('❌ Familiar no encontrado:', id);
        return res.status(404).json({
          success: false,
          error: 'Familiar no encontrado',
          message: `No se encontró un familiar con ID ${id}`
        });
      }

      console.log('✅ Familiar obtenido:', { 
        id, 
        name: relative.name_relative,
        patient: relative.patient_name
      });

      return res.status(200).json({
        success: true,
        message: 'Familiar obtenido exitosamente',
        data: { relative }
      });

    } catch (error) {
      console.error('Error obteniendo familiar:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener familiar'
      });
    }
  }

  // GET - Obtener familiares por paciente
  static async getRelativesByPatient(req, res) {
    try {
      const { patientId } = req.params;
      const { limit = 50, offset = 0 } = req.query;

      if (!patientId || isNaN(patientId)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del paciente debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo familiares del paciente:', patientId);

      const filters = {
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset)
      };

      const relatives = await Relative.getByPatient(parseInt(patientId), filters);

      console.log('✅ Familiares del paciente obtenidos:', { 
        patientId, 
        count: relatives.length 
      });

      return res.status(200).json({
        success: true,
        message: 'Familiares del paciente obtenidos exitosamente',
        data: {
          patientId: parseInt(patientId),
          relatives,
          pagination: {
            limit: filters.limit,
            offset: filters.offset,
            count: relatives.length
          }
        }
      });

    } catch (error) {
      console.error('Error obteniendo familiares del paciente:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener familiares del paciente'
      });
    }
  }

  // GET - Buscar familiares por nombre
  static async searchRelatives(req, res) {
    try {
      const { query } = req.query;
      const { limit = 50, offset = 0 } = req.query;

      if (!query || query.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Consulta requerida',
          message: 'El término de búsqueda es requerido'
        });
      }

      console.log('🔄 Buscando familiares:', query);

      const filters = {
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset)
      };

      const relatives = await Relative.searchByName(query.trim(), filters);

      console.log('✅ Búsqueda de familiares completada:', { 
        query, 
        count: relatives.length 
      });

      return res.status(200).json({
        success: true,
        message: 'Búsqueda de familiares completada exitosamente',
        data: {
          searchQuery: query.trim(),
          relatives,
          pagination: {
            limit: filters.limit,
            offset: filters.offset,
            count: relatives.length
          }
        }
      });

    } catch (error) {
      console.error('Error buscando familiares:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al buscar familiares'
      });
    }
  }

  // POST - Crear nuevo familiar
  static async createRelative(req, res) {
    try {
      const { 
        name_relative,
        lastname_relative,
        relationship_relative,
        phone_relative,
        email_relative,
        address_relative,
        id_patient_relative
      } = req.body;
      const userId = req.user?.id || 1;

      // Validaciones
      if (!name_relative || name_relative.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre del familiar es requerido'
        });
      }

      if (!lastname_relative || lastname_relative.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El apellido del familiar es requerido'
        });
      }

      if (!relationship_relative || relationship_relative.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'La relación familiar es requerida'
        });
      }

      if (!id_patient_relative || isNaN(id_patient_relative)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID del paciente es requerido y debe ser un número válido'
        });
      }

      if (email_relative && !email_relative.includes('@')) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El email debe ser válido'
        });
      }

      console.log('🔄 Creando familiar:', { 
        name_relative, 
        lastname_relative,
        patient: id_patient_relative
      });

      const relativeData = {
        name_relative: name_relative.trim(),
        lastname_relative: lastname_relative.trim(),
        relationship_relative: relationship_relative.trim(),
        phone_relative: phone_relative ? phone_relative.trim() : null,
        email_relative: email_relative ? email_relative.trim().toLowerCase() : null,
        address_relative: address_relative ? address_relative.trim() : null,
        id_patient_relative: parseInt(id_patient_relative),
        idcreate_user_relative: userId
      };

      const newRelative = await Relative.create(relativeData);

      console.log('✅ Familiar creado:', { 
        id: newRelative.id_relative,
        name: newRelative.name_relative,
        lastname: newRelative.lastname_relative
      });

      return res.status(201).json({
        success: true,
        message: 'Familiar creado exitosamente',
        data: { relative: newRelative }
      });

    } catch (error) {
      console.error('Error creando familiar:', error);

      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({
          success: false,
          error: 'Referencia inválida',
          message: 'El paciente especificado no existe'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al crear familiar'
      });
    }
  }

  // PUT - Actualizar familiar completo
  static async updateRelative(req, res) {
    try {
      const { id } = req.params;
      const { 
        name_relative,
        lastname_relative,
        relationship_relative,
        phone_relative,
        email_relative,
        address_relative,
        id_patient_relative
      } = req.body;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del familiar debe ser un número válido'
        });
      }

      // Validaciones
      if (!name_relative || name_relative.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre del familiar es requerido'
        });
      }

      if (!lastname_relative || lastname_relative.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El apellido del familiar es requerido'
        });
      }

      if (!relationship_relative || relationship_relative.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'La relación familiar es requerida'
        });
      }

      if (!id_patient_relative || isNaN(id_patient_relative)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID del paciente es requerido y debe ser un número válido'
        });
      }

      if (email_relative && !email_relative.includes('@')) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El email debe ser válido'
        });
      }

      console.log('🔄 Actualizando familiar:', id);

      // Verificar que existe
      const existingRelative = await Relative.getById(parseInt(id));
      if (!existingRelative) {
        return res.status(404).json({
          success: false,
          error: 'Familiar no encontrado',
          message: `No se encontró un familiar con ID ${id}`
        });
      }

      const relativeData = {
        name_relative: name_relative.trim(),
        lastname_relative: lastname_relative.trim(),
        relationship_relative: relationship_relative.trim(),
        phone_relative: phone_relative ? phone_relative.trim() : null,
        email_relative: email_relative ? email_relative.trim().toLowerCase() : null,
        address_relative: address_relative ? address_relative.trim() : null,
        id_patient_relative: parseInt(id_patient_relative),
        idupdater_user_relative: userId
      };

      const updatedRelative = await Relative.update(parseInt(id), relativeData);

      console.log('✅ Familiar actualizado:', { 
        id, 
        name: updatedRelative.name_relative,
        lastname: updatedRelative.lastname_relative
      });

      return res.status(200).json({
        success: true,
        message: 'Familiar actualizado exitosamente',
        data: { relative: updatedRelative }
      });

    } catch (error) {
      console.error('Error actualizando familiar:', error);

      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({
          success: false,
          error: 'Referencia inválida',
          message: 'El paciente especificado no existe'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al actualizar familiar'
      });
    }
  }

  // PATCH - Actualización parcial del familiar
  static async patchRelative(req, res) {
    try {
      const { id } = req.params;
      const updates = req.body;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del familiar debe ser un número válido'
        });
      }

      console.log('🔄 Actualizando parcialmente familiar:', id);

      // Verificar que existe
      const existingRelative = await Relative.getById(parseInt(id));
      if (!existingRelative) {
        return res.status(404).json({
          success: false,
          error: 'Familiar no encontrado',
          message: `No se encontró un familiar con ID ${id}`
        });
      }

      // Validar campos si están presentes
      if (updates.name_relative !== undefined) {
        if (!updates.name_relative || updates.name_relative.trim().length === 0) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El nombre del familiar no puede estar vacío'
          });
        }
        updates.name_relative = updates.name_relative.trim();
      }

      if (updates.lastname_relative !== undefined) {
        if (!updates.lastname_relative || updates.lastname_relative.trim().length === 0) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El apellido del familiar no puede estar vacío'
          });
        }
        updates.lastname_relative = updates.lastname_relative.trim();
      }

      if (updates.relationship_relative !== undefined) {
        if (!updates.relationship_relative || updates.relationship_relative.trim().length === 0) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'La relación familiar no puede estar vacía'
          });
        }
        updates.relationship_relative = updates.relationship_relative.trim();
      }

      if (updates.email_relative !== undefined) {
        if (updates.email_relative && !updates.email_relative.includes('@')) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El email debe ser válido'
          });
        }
        updates.email_relative = updates.email_relative ? updates.email_relative.trim().toLowerCase() : null;
      }

      if (updates.phone_relative !== undefined) {
        updates.phone_relative = updates.phone_relative ? updates.phone_relative.trim() : null;
      }

      if (updates.address_relative !== undefined) {
        updates.address_relative = updates.address_relative ? updates.address_relative.trim() : null;
      }

      if (updates.id_patient_relative !== undefined) {
        if (!updates.id_patient_relative || isNaN(updates.id_patient_relative)) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El ID del paciente debe ser un número válido'
          });
        }
        updates.id_patient_relative = parseInt(updates.id_patient_relative);
      }

      updates.idupdater_user_relative = userId;

      const updatedRelative = await Relative.update(parseInt(id), {
        ...existingRelative,
        ...updates
      });

      console.log('✅ Familiar actualizado parcialmente:', { 
        id, 
        name: updatedRelative.name_relative 
      });

      return res.status(200).json({
        success: true,
        message: 'Familiar actualizado exitosamente',
        data: { relative: updatedRelative }
      });

    } catch (error) {
      console.error('Error actualizando familiar:', error);

      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({
          success: false,
          error: 'Referencia inválida',
          message: 'El paciente especificado no existe'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al actualizar familiar'
      });
    }
  }

  // DELETE - Eliminar familiar
  static async deleteRelative(req, res) {
    try {
      const { id } = req.params;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del familiar debe ser un número válido'
        });
      }

      console.log('🔄 Eliminando familiar:', id);

      // Verificar que existe
      const existingRelative = await Relative.getById(parseInt(id));
      if (!existingRelative) {
        return res.status(404).json({
          success: false,
          error: 'Familiar no encontrado',
          message: `No se encontró un familiar con ID ${id}`
        });
      }

      const deleted = await Relative.delete(parseInt(id));

      if (!deleted) {
        return res.status(500).json({
          success: false,
          error: 'Error interno',
          message: 'No se pudo eliminar el familiar'
        });
      }

      console.log('✅ Familiar eliminado:', { 
        id, 
        name: existingRelative.name_relative,
        lastname: existingRelative.lastname_relative
      });

      return res.status(200).json({
        success: true,
        message: 'Familiar eliminado exitosamente',
        data: { 
          deletedRelative: {
            id: parseInt(id),
            name: existingRelative.name_relative,
            lastname: existingRelative.lastname_relative,
            relationship: existingRelative.relationship_relative
          }
        }
      });

    } catch (error) {
      console.error('Error eliminando familiar:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al eliminar familiar'
      });
    }
  }
}

module.exports = RelativeController;