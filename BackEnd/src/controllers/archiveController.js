const Archive = require('../models/Archive');

class ArchiveController {

  static async getAllArchives(req, res) {
    try {
      const { patient, limit = 20, offset = 0 } = req.query;

      console.log('🔄 Obteniendo archivos con filtros:', req.query);

      const filters = {
        patient: patient ? parseInt(patient) : null,
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset)
      };

      const result = await Archive.getAll(filters);

      console.log('✅ Archivos obtenidos:', { count: result.archives?.length || result.length });

      return res.status(200).json({
        success: true,
        message: 'Archivos obtenidos exitosamente',
        data: { archives: result.archives || result }
      });

    } catch (error) {
      console.error('Error obteniendo archivos:', error);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  static async getArchiveById(req, res) {
    try {
      const { id } = req.params;
      console.log('🔄 Obteniendo archivo por ID:', id);

      const archive = await Archive.getById(parseInt(id));

      if (!archive) {
        return res.status(404).json({
          success: false,
          message: 'Archivo no encontrado'
        });
      }

      console.log('✅ Archivo obtenido:', { id: archive.id_archive });

      return res.status(200).json({
        success: true,
        message: 'Archivo obtenido exitosamente',
        data: { archive }
      });

    } catch (error) {
      console.error('Error obteniendo archivo:', error);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  static async createArchive(req, res) {
    try {
      console.log('🔄 Creando archivo:', req.body);

      const archiveId = await Archive.create(req.body);

      console.log('✅ Archivo creado:', { id: archiveId });

      return res.status(201).json({
        success: true,
        message: 'Archivo creado exitosamente',
        data: { id: archiveId }
      });

    } catch (error) {
      console.error('Error creando archivo:', error);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  static async updateArchive(req, res) {
    try {
      const { id } = req.params;
      console.log('🔄 Actualizando archivo:', { id, data: req.body });

      const updated = await Archive.update(parseInt(id), req.body);

      if (!updated) {
        return res.status(404).json({
          success: false,
          message: 'Archivo no encontrado'
        });
      }

      console.log('✅ Archivo actualizado:', { id });

      return res.status(200).json({
        success: true,
        message: 'Archivo actualizado exitosamente'
      });

    } catch (error) {
      console.error('Error actualizando archivo:', error);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  static async deleteArchive(req, res) {
    try {
      const { id } = req.params;
      console.log('🔄 Eliminando archivo:', id);

      const deleted = await Archive.delete(parseInt(id));

      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Archivo no encontrado'
        });
      }

      console.log('✅ Archivo eliminado:', { id });

      return res.status(200).json({
        success: true,
        message: 'Archivo eliminado exitosamente'
      });

    } catch (error) {
      console.error('Error eliminando archivo:', error);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  static async getArchivesByPatient(req, res) {
    try {
      const { patientId } = req.params;
      console.log('🔄 Obteniendo archivos por paciente:', patientId);

      const archives = await Archive.getByPatient(parseInt(patientId));

      console.log('✅ Archivos por paciente obtenidos:', { count: archives.length });

      return res.status(200).json({
        success: true,
        message: 'Archivos por paciente obtenidos exitosamente',
        data: { archives }
      });

    } catch (error) {
      console.error('Error obteniendo archivos por paciente:', error);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
}

module.exports = ArchiveController;