const User = require('../models/User');

class UserController {

  // GET - Obtener todos los usuarios
  static async getAllUsers(req, res) {
    try {
      const { 
        active,
        roleId,
        branchId,
        limit = 50,
        offset = 0
      } = req.query;

      console.log('🔄 Obteniendo usuarios con filtros:', req.query);

      const filters = {
        active: active !== undefined ? active === 'true' : null,
        roleId: roleId ? parseInt(roleId) : null,
        branchId: branchId ? parseInt(branchId) : null,
        limit: Math.min(parseInt(limit), 100),
        offset: parseInt(offset)
      };

      const users = await User.getAll(filters);

      console.log('✅ Usuarios obtenidos:', { count: users.length });

      return res.status(200).json({
        success: true,
        message: 'Usuarios obtenidos exitosamente',
        data: {
          users,
          pagination: {
            limit: filters.limit,
            offset: filters.offset,
            count: users.length
          }
        }
      });

    } catch (error) {
      console.error('Error obteniendo usuarios:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener usuarios'
      });
    }
  }

  // GET - Obtener usuario por ID
  static async getUserById(req, res) {
    try {
      const { id } = req.params;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del usuario debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo usuario:', id);

      const user = await User.getById(parseInt(id));

      if (!user) {
        console.log('❌ Usuario no encontrado:', id);
        return res.status(404).json({
          success: false,
          error: 'Usuario no encontrado',
          message: `No se encontró un usuario con ID ${id}`
        });
      }

      console.log('✅ Usuario obtenido:', { id, name: user.name_user });

      return res.status(200).json({
        success: true,
        message: 'Usuario obtenido exitosamente',
        data: { user }
      });

    } catch (error) {
      console.error('Error obteniendo usuario:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener usuario'
      });
    }
  }

  // GET - Obtener usuarios por rol
  static async getUsersByRole(req, res) {
    try {
      const { roleId } = req.params;
      const { active } = req.query;

      if (!roleId || isNaN(roleId)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del rol debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo usuarios por rol:', roleId);

      const filters = {
        active: active !== undefined ? active === 'true' : null
      };

      const users = await User.getByRole(parseInt(roleId), filters);

      console.log('✅ Usuarios obtenidos por rol:', { 
        roleId, 
        count: users.length 
      });

      return res.status(200).json({
        success: true,
        message: 'Usuarios obtenidos exitosamente',
        data: {
          roleId: parseInt(roleId),
          users
        }
      });

    } catch (error) {
      console.error('Error obteniendo usuarios por rol:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener usuarios por rol'
      });
    }
  }

  // GET - Obtener usuarios por sucursal
  static async getUsersByBranch(req, res) {
    try {
      const { branchId } = req.params;
      const { active } = req.query;

      if (!branchId || isNaN(branchId)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID de la sucursal debe ser un número válido'
        });
      }

      console.log('🔄 Obteniendo usuarios por sucursal:', branchId);

      const filters = {
        active: active !== undefined ? active === 'true' : null
      };

      const users = await User.getByBranch(parseInt(branchId), filters);

      console.log('✅ Usuarios obtenidos por sucursal:', { 
        branchId, 
        count: users.length 
      });

      return res.status(200).json({
        success: true,
        message: 'Usuarios obtenidos exitosamente',
        data: {
          branchId: parseInt(branchId),
          users
        }
      });

    } catch (error) {
      console.error('Error obteniendo usuarios por sucursal:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al obtener usuarios por sucursal'
      });
    }
  }

  // POST - Crear nuevo usuario
  static async createUser(req, res) {
    try {
      const { 
        name_user,
        lastname_user,
        email_user,
        username_user,
        password_user,
        id_role_user,
        id_branch_user,
        active_user = true 
      } = req.body;
      const userId = req.user?.id || 1;

      // Validaciones
      if (!name_user || name_user.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre del usuario es requerido'
        });
      }

      if (!lastname_user || lastname_user.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El apellido del usuario es requerido'
        });
      }

      if (!email_user || !email_user.includes('@')) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El email del usuario es requerido y debe ser válido'
        });
      }

      if (!username_user || username_user.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre de usuario es requerido'
        });
      }

      if (!password_user || password_user.length < 6) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'La contraseña es requerida y debe tener al menos 6 caracteres'
        });
      }

      if (!id_role_user || isNaN(id_role_user)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID del rol es requerido y debe ser un número válido'
        });
      }

      if (!id_branch_user || isNaN(id_branch_user)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID de la sucursal es requerido y debe ser un número válido'
        });
      }

      console.log('🔄 Creando usuario:', { name_user, email_user, username_user });

      const userData = {
        name_user: name_user.trim(),
        lastname_user: lastname_user.trim(),
        email_user: email_user.trim().toLowerCase(),
        username_user: username_user.trim(),
        password_user,
        id_role_user: parseInt(id_role_user),
        id_branch_user: parseInt(id_branch_user),
        active_user,
        idcreate_user_user: userId
      };

      const newUser = await User.create(userData);

      console.log('✅ Usuario creado:', { 
        id: newUser.id_user, 
        name: newUser.name_user,
        email: newUser.email_user 
      });

      return res.status(201).json({
        success: true,
        message: 'Usuario creado exitosamente',
        data: { user: newUser }
      });

    } catch (error) {
      console.error('Error creando usuario:', error);

      if (error.code === 'ER_DUP_ENTRY') {
        if (error.message.includes('email')) {
          return res.status(409).json({
            success: false,
            error: 'Email duplicado',
            message: 'Ya existe un usuario con ese email'
          });
        }
        if (error.message.includes('username')) {
          return res.status(409).json({
            success: false,
            error: 'Username duplicado',
            message: 'Ya existe un usuario con ese nombre de usuario'
          });
        }
      }

      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({
          success: false,
          error: 'Referencia inválida',
          message: 'El rol o la sucursal especificada no existe'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al crear usuario'
      });
    }
  }

  // PUT - Actualizar usuario completo
  static async updateUser(req, res) {
    try {
      const { id } = req.params;
      const { 
        name_user,
        lastname_user,
        email_user,
        username_user,
        id_role_user,
        id_branch_user,
        active_user 
      } = req.body;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del usuario debe ser un número válido'
        });
      }

      // Validaciones
      if (!name_user || name_user.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre del usuario es requerido'
        });
      }

      if (!lastname_user || lastname_user.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El apellido del usuario es requerido'
        });
      }

      if (!email_user || !email_user.includes('@')) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El email del usuario es requerido y debe ser válido'
        });
      }

      if (!username_user || username_user.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El nombre de usuario es requerido'
        });
      }

      if (!id_role_user || isNaN(id_role_user)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID del rol es requerido y debe ser un número válido'
        });
      }

      if (!id_branch_user || isNaN(id_branch_user)) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'El ID de la sucursal es requerido y debe ser un número válido'
        });
      }

      console.log('🔄 Actualizando usuario:', id);

      // Verificar que existe
      const existingUser = await User.getById(parseInt(id));
      if (!existingUser) {
        return res.status(404).json({
          success: false,
          error: 'Usuario no encontrado',
          message: `No se encontró un usuario con ID ${id}`
        });
      }

      const userData = {
        name_user: name_user.trim(),
        lastname_user: lastname_user.trim(),
        email_user: email_user.trim().toLowerCase(),
        username_user: username_user.trim(),
        id_role_user: parseInt(id_role_user),
        id_branch_user: parseInt(id_branch_user),
        active_user: active_user !== undefined ? active_user : existingUser.active_user,
        idupdater_user_user: userId
      };

      const updatedUser = await User.update(parseInt(id), userData);

      console.log('✅ Usuario actualizado:', { 
        id, 
        name: updatedUser.name_user,
        email: updatedUser.email_user 
      });

      return res.status(200).json({
        success: true,
        message: 'Usuario actualizado exitosamente',
        data: { user: updatedUser }
      });

    } catch (error) {
      console.error('Error actualizando usuario:', error);

      if (error.code === 'ER_DUP_ENTRY') {
        if (error.message.includes('email')) {
          return res.status(409).json({
            success: false,
            error: 'Email duplicado',
            message: 'Ya existe un usuario con ese email'
          });
        }
        if (error.message.includes('username')) {
          return res.status(409).json({
            success: false,
            error: 'Username duplicado',
            message: 'Ya existe un usuario con ese nombre de usuario'
          });
        }
      }

      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({
          success: false,
          error: 'Referencia inválida',
          message: 'El rol o la sucursal especificada no existe'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al actualizar usuario'
      });
    }
  }

  // PATCH - Actualización parcial del usuario
  static async patchUser(req, res) {
    try {
      const { id } = req.params;
      const updates = req.body;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del usuario debe ser un número válido'
        });
      }

      console.log('🔄 Actualizando parcialmente usuario:', id);

      // Verificar que existe
      const existingUser = await User.getById(parseInt(id));
      if (!existingUser) {
        return res.status(404).json({
          success: false,
          error: 'Usuario no encontrado',
          message: `No se encontró un usuario con ID ${id}`
        });
      }

      // Validar campos si están presentes
      if (updates.name_user !== undefined) {
        if (!updates.name_user || updates.name_user.trim().length === 0) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El nombre del usuario no puede estar vacío'
          });
        }
        updates.name_user = updates.name_user.trim();
      }

      if (updates.lastname_user !== undefined) {
        if (!updates.lastname_user || updates.lastname_user.trim().length === 0) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El apellido del usuario no puede estar vacío'
          });
        }
        updates.lastname_user = updates.lastname_user.trim();
      }

      if (updates.email_user !== undefined) {
        if (!updates.email_user || !updates.email_user.includes('@')) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El email debe ser válido'
          });
        }
        updates.email_user = updates.email_user.trim().toLowerCase();
      }

      if (updates.username_user !== undefined) {
        if (!updates.username_user || updates.username_user.trim().length === 0) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El nombre de usuario no puede estar vacío'
          });
        }
        updates.username_user = updates.username_user.trim();
      }

      if (updates.id_role_user !== undefined) {
        if (!updates.id_role_user || isNaN(updates.id_role_user)) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El ID del rol debe ser un número válido'
          });
        }
        updates.id_role_user = parseInt(updates.id_role_user);
      }

      if (updates.id_branch_user !== undefined) {
        if (!updates.id_branch_user || isNaN(updates.id_branch_user)) {
          return res.status(400).json({
            success: false,
            error: 'Datos inválidos',
            message: 'El ID de la sucursal debe ser un número válido'
          });
        }
        updates.id_branch_user = parseInt(updates.id_branch_user);
      }

      updates.idupdater_user_user = userId;

      const updatedUser = await User.update(parseInt(id), {
        ...existingUser,
        ...updates
      });

      console.log('✅ Usuario actualizado parcialmente:', { 
        id, 
        name: updatedUser.name_user 
      });

      return res.status(200).json({
        success: true,
        message: 'Usuario actualizado exitosamente',
        data: { user: updatedUser }
      });

    } catch (error) {
      console.error('Error actualizando usuario:', error);

      if (error.code === 'ER_DUP_ENTRY') {
        if (error.message.includes('email')) {
          return res.status(409).json({
            success: false,
            error: 'Email duplicado',
            message: 'Ya existe un usuario con ese email'
          });
        }
        if (error.message.includes('username')) {
          return res.status(409).json({
            success: false,
            error: 'Username duplicado',
            message: 'Ya existe un usuario con ese nombre de usuario'
          });
        }
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al actualizar usuario'
      });
    }
  }

  // PATCH - Cambiar contraseña
  static async updatePassword(req, res) {
    try {
      const { id } = req.params;
      const { currentPassword, newPassword } = req.body;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del usuario debe ser un número válido'
        });
      }

      if (!currentPassword || !newPassword) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'La contraseña actual y la nueva contraseña son requeridas'
        });
      }

      if (newPassword.length < 6) {
        return res.status(400).json({
          success: false,
          error: 'Datos inválidos',
          message: 'La nueva contraseña debe tener al menos 6 caracteres'
        });
      }

      console.log('🔄 Cambiando contraseña del usuario:', id);

      // Verificar que existe
      const user = await User.getById(parseInt(id));
      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'Usuario no encontrado',
          message: `No se encontró un usuario con ID ${id}`
        });
      }

      // Validar contraseña actual
      const isValidPassword = await User.validatePassword(parseInt(id), currentPassword);
      if (!isValidPassword) {
        return res.status(400).json({
          success: false,
          error: 'Contraseña incorrecta',
          message: 'La contraseña actual es incorrecta'
        });
      }

      await User.updatePassword(parseInt(id), newPassword, userId);

      console.log('✅ Contraseña actualizada:', { id });

      return res.status(200).json({
        success: true,
        message: 'Contraseña actualizada exitosamente'
      });

    } catch (error) {
      console.error('Error actualizando contraseña:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al actualizar contraseña'
      });
    }
  }

  // DELETE - Eliminar usuario
  static async deleteUser(req, res) {
    try {
      const { id } = req.params;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del usuario debe ser un número válido'
        });
      }

      console.log('🔄 Eliminando usuario:', id);

      // Verificar que existe
      const existingUser = await User.getById(parseInt(id));
      if (!existingUser) {
        return res.status(404).json({
          success: false,
          error: 'Usuario no encontrado',
          message: `No se encontró un usuario con ID ${id}`
        });
      }

      const deleted = await User.delete(parseInt(id));

      if (!deleted) {
        return res.status(500).json({
          success: false,
          error: 'Error interno',
          message: 'No se pudo eliminar el usuario'
        });
      }

      console.log('✅ Usuario eliminado:', { 
        id, 
        name: existingUser.name_user 
      });

      return res.status(200).json({
        success: true,
        message: 'Usuario eliminado exitosamente',
        data: { 
          deletedUser: {
            id: parseInt(id),
            name: existingUser.name_user,
            email: existingUser.email_user
          }
        }
      });

    } catch (error) {
      console.error('Error eliminando usuario:', error);

      if (error.code === 'ER_ROW_IS_REFERENCED_2') {
        return res.status(409).json({
          success: false,
          error: 'Usuario con dependencias',
          message: 'No se puede eliminar el usuario porque tiene registros asociados'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al eliminar usuario'
      });
    }
  }

  // PATCH - Activar/Desactivar usuario
  static async toggleUserStatus(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user?.id || 1;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID inválido',
          message: 'El ID del usuario debe ser un número válido'
        });
      }

      console.log('🔄 Cambiando estado del usuario:', id);

      const user = await User.getById(parseInt(id));
      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'Usuario no encontrado',
          message: `No se encontró un usuario con ID ${id}`
        });
      }

      const updatedUser = await User.update(parseInt(id), {
        ...user,
        active_user: !user.active_user,
        idupdater_user_user: userId
      });

      console.log('✅ Estado del usuario cambiado:', { 
        id, 
        active: updatedUser.active_user 
      });

      return res.status(200).json({
        success: true,
        message: `Usuario ${updatedUser.active_user ? 'activado' : 'desactivado'} exitosamente`,
        data: { user: updatedUser }
      });

    } catch (error) {
      console.error('Error cambiando estado del usuario:', error);
      return res.status(500).json({
        success: false,
        error: 'Error interno',
        message: 'Error al cambiar estado del usuario'
      });
    }
  }
}

module.exports = UserController;