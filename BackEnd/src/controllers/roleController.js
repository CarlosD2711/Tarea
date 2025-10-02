const Role = require('../models/Role');

class RoleController {

  // GET - Obtener todos los roles
  static async getAllRoles(req, res) {
    try {
      const { 
        active,
        withUsers,
        limit = 50,
        offset = 0
      } = req.query;

      console.log('🔄 Obteniendo roles con filtros:', req.query);

      const filters = {
        active: active !== undefined ? active === 'true' : null,
        withUsers: withUsers === 'true',
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset)
      };

      const roles = await Role.getAll(filters);

      console.log('✅ Roles obtenidos:', { count: roles.length });

      return res.status(200).json({
        success: true,
        message: 'Roles obtenidos exitosamente',
        data: {
          roles,
          pagination: {
            limit: filters.limit,
            offset: filters.offset,
            count: roles.length
          }
        }
      });

    } catch (error) {
      console.error('Error obteniendo roles:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener roles'
      });
    }
  }

  // GET - Obtener rol por ID
  static async getRoleById(req, res) {
    try {
      const { id } = req.params;
      const { withUsers } = req.query;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del rol debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo rol:', id);

      const role = await Role.getById(parseInt(id));

      if (!role) {
        console.log('❌ Rol no encontrado:', id);
        return res.status(404).json({
          success: false,
          error: 'Rol no encontrado',
          message: `No se encontró un rol con ID ${id}`
        });
      }

      // Si se solicitan usuarios, obtenerlos
      if (withUsers === 'true') {
        const users = await Role.getUsersByRole(parseInt(id));
        role.users = users;
      }

      console.log('✅ Rol obtenido:', { id, name: role.name_role });

      return res.status(200).json({
        success: true,
        message: 'Rol obtenido exitosamente',
        data: { role }
      });

    } catch (error) {
      console.error('Error obteniendo rol:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener rol'
      });
    }
  }

  // GET - Obtener rol por nombre
  static async getRoleByName(req, res) {
    try {
      const { name } = req.params;

      if (!name || name.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Nombre inválido',
          message: 'El nombre del rol es requerido'
        });
      }

      console.log('🔄 Obteniendo rol por nombre:', name);

      const role = await Role.getByName(name.trim());

      if (!role) {
        console.log('❌ Rol no encontrado:', name);
        return res.status(404).json({
          success: false,
          error: 'Rol no encontrado',
          message: `No se encontró un rol con nombre ${name}`
        });
      }

      console.log('✅ Rol obtenido por nombre:', { name, id: role.id_role });

      return res.status(200).json({
        success: true,
        message: 'Rol obtenido exitosamente',
        data: { role }
      });

    } catch (error) {
      console.error('Error obteniendo rol por nombre:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener rol por nombre'
      });
    }
  }

  // GET - Obtener usuarios de un rol
  static async getUsersByRole(req, res) {
    try {
      const { id } = req.params;
      const { active } = req.query;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del rol debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo usuarios del rol:', id);

      // Verificar que el rol existe
      const role = await Role.getById(parseInt(id));
      if (!role) {
        return res.status(404).json({
          success: false,
          error: 'Rol no encontrado',
          message: `No se encontró un rol con ID ${id}`
        });
      }

      const filters = {
        active: active !== undefined ? active === 'true' : null
      };

      const users = await Role.getUsersByRole(parseInt(id), filters);

      console.log('✅ Usuarios del rol obtenidos:', { 
        roleId: id, 
        count: users.length 
      });

      return res.status(200).json({
        success: true,
        message: 'Usuarios del rol obtenidos exitosamente',
        data: {
          role: {
            id: role.id_role,
            name: role.name_role
          },
          users
        }
      });

    } catch (error) {
      console.error('Error obteniendo usuarios del rol:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener usuarios del rol'
      });
    }
  }

  // POST - Crear nuevo rol
  static async createRole(req, res) {
    try {
      const { 
        name_role,
        description_role,
        active_role = true 
      } = req.body;
      const userId = req.user?.id || 1;

      // Validaciones
      if (!name_role || name_role.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre del rol es requerido'
        });
      }

      if (name_role.trim().length > 50) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre del rol no puede exceder 50 caracteres'
        });
      }

      if (description_role && description_role.length > 255) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'La descripción del rol no puede exceder 255 caracteres'
        });
      }

      console.log('🔄 Creando rol:', { name_role });

      const roleData = {
        name_role: name_role.trim(),
        description_role: description_role ? description_role.trim() : null,
        active_role,
        idcreate_user_role: userId
      };

      const newRole = await Role.create(roleData);

      console.log('✅ Rol creado:', { 
        id: newRole.id_role, 
        name: newRole.name_role 
      });

      return res.status(201).json({
        success: true,
        message: 'Rol creado exitosamente',
        data: { role: newRole }
      });

    } catch (error) {
      console.error('Error creando rol:', error);

      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
          success: false,
          error: 'Rol duplicado',
          message: 'Ya existe un rol con ese nombre'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al crear rol'
      });
    }
  }

  // PUT - Actualizar rol completo
  static async updateRole(req, res) {
    try {
      const { id } = req.params;
      const { 
        name_role,
        description_role,
        active_role 
      } = req.body;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del rol debe ser un número válido'
        });
      }

      // Validaciones
      if (!name_role || name_role.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre del rol es requerido'
        });
      }

      if (name_role.trim().length > 50) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre del rol no puede exceder 50 caracteres'
        });
      }

      if (description_role && description_role.length > 255) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'La descripción del rol no puede exceder 255 caracteres'
        });
      }

      console.log('🔄 Actualizando rol:', id);

      // Verificar que existe
      const existingRole = await Role.getById(parseInt(id));
      if (!existingRole) {
        return res.status(404).json({
          success: false,
          error: 'Rol no encontrado',
          message: `No se encontró un rol con ID ${id}`
        });
      }

      const roleData = {
        name_role: name_role.trim(),
        description_role: description_role ? description_role.trim() : null,
        active_role: active_role !== undefined ? active_role : existingRole.active_role,
        idupdater_user_role: userId
      };

      const updatedRole = await Role.update(parseInt(id), roleData);

      console.log('✅ Rol actualizado:', { 
        id, 
        name: updatedRole.name_role 
      });

      return res.status(200).json({
        success: true,
        message: 'Rol actualizado exitosamente',
        data: { role: updatedRole }
      });

    } catch (error) {
      console.error('Error actualizando rol:', error);

      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
          success: false,
          error: 'Rol duplicado',
          message: 'Ya existe un rol con ese nombre'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al actualizar rol'
      });
    }
  }

  // PATCH - Actualización parcial del rol
  static async patchRole(req, res) {
    try {
      const { id } = req.params;
      const updates = req.body;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del rol debe ser un número válido'
        });
      }

      console.log('🔄 Actualizando parcialmente rol:', id);

      // Verificar que existe
      const existingRole = await Role.getById(parseInt(id));
      if (!existingRole) {
        return res.status(404).json({
          success: false,
          error: 'Rol no encontrado',
          message: `No se encontró un rol con ID ${id}`
        });
      }

      // Validar campos si están presentes
      if (updates.name_role !== undefined) {
        if (!updates.name_role || updates.name_role.trim().length === 0) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El nombre del rol no puede estar vacío'
          });
        }
        if (updates.name_role.trim().length > 50) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El nombre del rol no puede exceder 50 caracteres'
          });
        }
        updates.name_role = updates.name_role.trim();
      }

      if (updates.description_role !== undefined) {
        if (updates.description_role && updates.description_role.length > 255) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'La descripción del rol no puede exceder 255 caracteres'
          });
        }
        updates.description_role = updates.description_role ? updates.description_role.trim() : null;
      }

      updates.idupdater_user_role = userId;

      const updatedRole = await Role.update(parseInt(id), {
        ...existingRole,
        ...updates
      });

      console.log('✅ Rol actualizado parcialmente:', { 
        id, 
        name: updatedRole.name_role 
      });

      return res.status(200).json({
        success: true,
        message: 'Rol actualizado exitosamente',
        data: { role: updatedRole }
      });

    } catch (error) {
      console.error('Error actualizando rol:', error);

      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
          success: false,
          error: 'Rol duplicado',
          message: 'Ya existe un rol con ese nombre'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al actualizar rol'
      });
    }
  }

  // DELETE - Eliminar rol
  static async deleteRole(req, res) {
    try {
      const { id } = req.params;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del rol debe ser un número válido'
        });
      }

      console.log('🔄 Eliminando rol:', id);

      // Verificar que existe
      const existingRole = await Role.getById(parseInt(id));
      if (!existingRole) {
        return res.status(404).json({
          success: false,
          error: 'Rol no encontrado',
          message: `No se encontró un rol con ID ${id}`
        });
      }

      // Verificar si tiene usuarios asociados
      const users = await Role.getUsersByRole(parseInt(id));
      if (users.length > 0) {
        return res.status(409).json({
          success: false,
          error: 'Rol con usuarios',
          message: `No se puede eliminar el rol porque tiene ${users.length} usuario(s) asociado(s)`
        });
      }

      const deleted = await Role.delete(parseInt(id));

      if (!deleted) {
        return res.status(500).json({
          success: false,
          error: 'Error interno',
          message: 'No se pudo eliminar el rol'
        });
      }

      console.log('✅ Rol eliminado:', { 
        id, 
        name: existingRole.name_role 
      });

      return res.status(200).json({
        success: true,
        message: 'Rol eliminado exitosamente',
        data: { 
          deletedRole: {
            id: parseInt(id),
            name: existingRole.name_role
          }
        }
      });

    } catch (error) {
      console.error('Error eliminando rol:', error);

      if (error.code === 'ER_ROW_IS_REFERENCED_2') {
        return res.status(409).json({
          success: false,
          error: 'Rol con dependencias',
          message: 'No se puede eliminar el rol porque tiene registros asociados'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al eliminar rol'
      });
    }
  }

  // PATCH - Activar/Desactivar rol
  static async toggleRoleStatus(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del rol debe ser un número válido'
        });
      }

      console.log('🔄 Cambiando estado del rol:', id);

      const role = await Role.getById(parseInt(id));
      if (!role) {
        return res.status(404).json({
          success: false,
          error: 'Rol no encontrado',
          message: `No se encontró un rol con ID ${id}`
        });
      }

      const updatedRole = await Role.update(parseInt(id), {
        ...role,
        active_role: !role.active_role,
        idupdater_user_role: userId
      });

      console.log('✅ Estado del rol cambiado:', { 
        id, 
        active: updatedRole.active_role 
      });

      return res.status(200).json({
        success: true,
        message: `Rol ${updatedRole.active_role ? 'activado' : 'desactivado'} exitosamente`,
        data: { role: updatedRole }
      });

    } catch (error) {
      console.error('Error cambiando estado del rol:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al cambiar estado del rol'
      });
    }
  }
}

module.exports = RoleController;