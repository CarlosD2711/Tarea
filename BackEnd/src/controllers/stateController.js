const State = require('../models/State');

class StateController {

  // GET - Obtener todos los estados
  static async getAllStates(req, res) {
    try {
      const { 
        active,
        limit = 50,
        offset = 0
      } = req.query;

      console.log('🔄 Obteniendo estados con filtros:', req.query);

      const filters = {
        active: active !== undefined ? active === 'true' : null,
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset)
      };

      const states = await State.getAll(filters);

      console.log('✅ Estados obtenidos:', { count: states.length });

      return res.status(200).json({
        success: true,
        message: 'Estados obtenidos exitosamente',
        data: {
          states,
          pagination: {
            limit: filters.limit,
            offset: filters.offset,
            count: states.length
          }
        }
      });

    } catch (error) {
      console.error('Error obteniendo estados:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener estados'
      });
    }
  }

  // GET - Obtener estado por ID
  static async getStateById(req, res) {
    try {
      const { id } = req.params;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del estado debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo estado:', id);

      const state = await State.getById(parseInt(id));

      if (!state) {
        console.log('❌ Estado no encontrado:', id);
        return res.status(404).json({
          success: false,
          error: 'Estado no encontrado',
          message: `No se encontró un estado con ID ${id}`
        });
      }

      console.log('✅ Estado obtenido:', { id, name: state.name_state });

      return res.status(200).json({
        success: true,
        message: 'Estado obtenido exitosamente',
        data: { state }
      });

    } catch (error) {
      console.error('Error obteniendo estado:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener estado'
      });
    }
  }

  // POST - Crear nuevo estado
  static async createState(req, res) {
    try {
      const { 
        name_state,
        description_state,
        active_state = true 
      } = req.body;
      const userId = req.user?.id || 1;

      // Validaciones
      if (!name_state || name_state.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre del estado es requerido'
        });
      }

      if (name_state.trim().length > 100) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre del estado no puede exceder 100 caracteres'
        });
      }

      if (description_state && description_state.length > 255) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'La descripción del estado no puede exceder 255 caracteres'
        });
      }

      console.log('🔄 Creando estado:', { name_state });

      const stateData = {
        name_state: name_state.trim(),
        description_state: description_state ? description_state.trim() : null,
        active_state,
        idcreate_user_state: userId
      };

      const newState = await State.create(stateData);

      console.log('✅ Estado creado:', { 
        id: newState.id_state, 
        name: newState.name_state 
      });

      return res.status(201).json({
        success: true,
        message: 'Estado creado exitosamente',
        data: { state: newState }
      });

    } catch (error) {
      console.error('Error creando estado:', error);

      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
          success: false,
          error: 'Estado duplicado',
          message: 'Ya existe un estado con ese nombre'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al crear estado'
      });
    }
  }

  // PUT - Actualizar estado completo
  static async updateState(req, res) {
    try {
      const { id } = req.params;
      const { 
        name_state,
        description_state,
        active_state 
      } = req.body;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del estado debe ser un número válido'
        });
      }

      // Validaciones
      if (!name_state || name_state.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre del estado es requerido'
        });
      }

      if (name_state.trim().length > 100) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre del estado no puede exceder 100 caracteres'
        });
      }

      if (description_state && description_state.length > 255) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'La descripción del estado no puede exceder 255 caracteres'
        });
      }

      console.log('🔄 Actualizando estado:', id);

      // Verificar que existe
      const existingState = await State.getById(parseInt(id));
      if (!existingState) {
        return res.status(404).json({
          success: false,
          error: 'Estado no encontrado',
          message: `No se encontró un estado con ID ${id}`
        });
      }

      const stateData = {
        name_state: name_state.trim(),
        description_state: description_state ? description_state.trim() : null,
        active_state: active_state !== undefined ? active_state : existingState.active_state,
        idupdater_user_state: userId
      };

      const updatedState = await State.update(parseInt(id), stateData);

      console.log('✅ Estado actualizado:', { 
        id, 
        name: updatedState.name_state 
      });

      return res.status(200).json({
        success: true,
        message: 'Estado actualizado exitosamente',
        data: { state: updatedState }
      });

    } catch (error) {
      console.error('Error actualizando estado:', error);

      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
          success: false,
          error: 'Estado duplicado',
          message: 'Ya existe un estado con ese nombre'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al actualizar estado'
      });
    }
  }

  // PATCH - Actualización parcial del estado
  static async patchState(req, res) {
    try {
      const { id } = req.params;
      const updates = req.body;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del estado debe ser un número válido'
        });
      }

      console.log('🔄 Actualizando parcialmente estado:', id);

      // Verificar que existe
      const existingState = await State.getById(parseInt(id));
      if (!existingState) {
        return res.status(404).json({
          success: false,
          error: 'Estado no encontrado',
          message: `No se encontró un estado con ID ${id}`
        });
      }

      // Validar campos si están presentes
      if (updates.name_state !== undefined) {
        if (!updates.name_state || updates.name_state.trim().length === 0) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El nombre del estado no puede estar vacío'
          });
        }
        if (updates.name_state.trim().length > 100) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El nombre del estado no puede exceder 100 caracteres'
          });
        }
        updates.name_state = updates.name_state.trim();
      }

      if (updates.description_state !== undefined) {
        if (updates.description_state && updates.description_state.length > 255) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'La descripción del estado no puede exceder 255 caracteres'
          });
        }
        updates.description_state = updates.description_state ? updates.description_state.trim() : null;
      }

      updates.idupdater_user_state = userId;

      const updatedState = await State.update(parseInt(id), {
        ...existingState,
        ...updates
      });

      console.log('✅ Estado actualizado parcialmente:', { 
        id, 
        name: updatedState.name_state 
      });

      return res.status(200).json({
        success: true,
        message: 'Estado actualizado exitosamente',
        data: { state: updatedState }
      });

    } catch (error) {
      console.error('Error actualizando estado:', error);

      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
          success: false,
          error: 'Estado duplicado',
          message: 'Ya existe un estado con ese nombre'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al actualizar estado'
      });
    }
  }

  // DELETE - Eliminar estado
  static async deleteState(req, res) {
    try {
      const { id } = req.params;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del estado debe ser un número válido'
        });
      }

      console.log('🔄 Eliminando estado:', id);

      // Verificar que existe
      const existingState = await State.getById(parseInt(id));
      if (!existingState) {
        return res.status(404).json({
          success: false,
          error: 'Estado no encontrado',
          message: `No se encontró un estado con ID ${id}`
        });
      }

      const deleted = await State.delete(parseInt(id));

      if (!deleted) {
        return res.status(500).json({
          success: false,
          error: 'Error interno',
          message: 'No se pudo eliminar el estado'
        });
      }

      console.log('✅ Estado eliminado:', { 
        id, 
        name: existingState.name_state 
      });

      return res.status(200).json({
        success: true,
        message: 'Estado eliminado exitosamente',
        data: { 
          deletedState: {
            id: parseInt(id),
            name: existingState.name_state
          }
        }
      });

    } catch (error) {
      console.error('Error eliminando estado:', error);

      if (error.code === 'ER_ROW_IS_REFERENCED_2') {
        return res.status(409).json({
          success: false,
          error: 'Estado con dependencias',
          message: 'No se puede eliminar el estado porque tiene registros asociados'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al eliminar estado'
      });
    }
  }

  // PATCH - Activar/Desactivar estado
  static async toggleStateStatus(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del estado debe ser un número válido'
        });
      }

      console.log('🔄 Cambiando estado del estado:', id);

      const state = await State.getById(parseInt(id));
      if (!state) {
        return res.status(404).json({
          success: false,
          error: 'Estado no encontrado',
          message: `No se encontró un estado con ID ${id}`
        });
      }

      const updatedState = await State.update(parseInt(id), {
        ...state,
        active_state: !state.active_state,
        idupdater_user_state: userId
      });

      console.log('✅ Estado del estado cambiado:', { 
        id, 
        active: updatedState.active_state 
      });

      return res.status(200).json({
        success: true,
        message: `Estado ${updatedState.active_state ? 'activado' : 'desactivado'} exitosamente`,
        data: { state: updatedState }
      });

    } catch (error) {
      console.error('Error cambiando estado del estado:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al cambiar estado del estado'
      });
    }
  }
}

module.exports = StateController;