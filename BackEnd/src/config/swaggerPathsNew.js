// src/config/swaggerPathsNew.js
// Documentación de Swagger para los nuevos endpoints

module.exports = {
  // ==================== ROLES ====================
  '/api/roles': {
    get: {
      tags: ['Roles'],
      summary: 'Obtener todos los roles',
      description: 'Lista todos los roles con filtros opcionales',
      parameters: [
        {
          name: 'active',
          in: 'query',
          description: 'Filtrar por estado activo',
          schema: { type: 'boolean' }
        },
        {
          name: 'withUsers',
          in: 'query',
          description: 'Incluir usuarios asociados',
          schema: { type: 'boolean' }
        },
        {
          name: 'limit',
          in: 'query',
          description: 'Límite de resultados',
          schema: { type: 'integer', default: 10 }
        },
        {
          name: 'offset',
          in: 'query',
          description: 'Desplazamiento para paginación',
          schema: { type: 'integer', default: 0 }
        }
      ],
      responses: {
        200: {
          description: 'Lista de roles obtenida exitosamente',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  success: { type: 'boolean' },
                  message: { type: 'string' },
                  data: {
                    type: 'array',
                    items: { $ref: '#/components/schemas/Role' }
                  },
                  pagination: { $ref: '#/components/schemas/Pagination' }
                }
              }
            }
          }
        }
      }
    },
    post: {
      tags: ['Roles'],
      summary: 'Crear un nuevo rol',
      description: 'Crea un nuevo rol en el sistema',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['name'],
              properties: {
                name: { type: 'string', example: 'Administrador' },
                description: { type: 'string', example: 'Rol con permisos administrativos' }
              }
            }
          }
        }
      },
      responses: {
        201: {
          description: 'Rol creado exitosamente'
        }
      }
    }
  },

  '/api/roles/{id}': {
    get: {
      tags: ['Roles'],
      summary: 'Obtener rol por ID',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID del rol',
          schema: { type: 'integer' }
        }
      ],
      responses: {
        200: {
          description: 'Rol obtenido exitosamente'
        }
      }
    },
    put: {
      tags: ['Roles'],
      summary: 'Actualizar rol completamente',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID del rol',
          schema: { type: 'integer' }
        }
      ],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['name'],
              properties: {
                name: { type: 'string', example: 'Administrador' },
                description: { type: 'string', example: 'Rol con permisos administrativos' }
              }
            }
          }
        }
      },
      responses: {
        200: {
          description: 'Rol actualizado exitosamente'
        }
      }
    },
    patch: {
      tags: ['Roles'],
      summary: 'Actualizar rol parcialmente',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID del rol',
          schema: { type: 'integer' }
        }
      ],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                name: { type: 'string' },
                description: { type: 'string' }
              }
            }
          }
        }
      },
      responses: {
        200: {
          description: 'Rol actualizado exitosamente'
        }
      }
    },
    delete: {
      tags: ['Roles'],
      summary: 'Eliminar rol',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID del rol',
          schema: { type: 'integer' }
        }
      ],
      responses: {
        200: {
          description: 'Rol eliminado exitosamente'
        }
      }
    }
  },

  // ==================== ESTADOS ====================
  '/api/states': {
    get: {
      tags: ['Estados'],
      summary: 'Obtener todos los estados',
      description: 'Lista todos los estados con filtros opcionales',
      parameters: [
        {
          name: 'active',
          in: 'query',
          description: 'Filtrar por estado activo',
          schema: { type: 'boolean' }
        },
        {
          name: 'limit',
          in: 'query',
          description: 'Límite de resultados',
          schema: { type: 'integer', default: 10 }
        }
      ],
      responses: {
        200: {
          description: 'Lista de estados obtenida exitosamente'
        }
      }
    },
    post: {
      tags: ['Estados'],
      summary: 'Crear un nuevo estado',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['name'],
              properties: {
                name: { type: 'string', example: 'Activo' },
                description: { type: 'string', example: 'Estado activo del sistema' }
              }
            }
          }
        }
      },
      responses: {
        201: {
          description: 'Estado creado exitosamente'
        }
      }
    }
  },

  '/api/states/{id}': {
    get: {
      tags: ['Estados'],
      summary: 'Obtener estado por ID',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID del estado',
          schema: { type: 'integer' }
        }
      ],
      responses: {
        200: {
          description: 'Estado obtenido exitosamente'
        }
      }
    },
    put: {
      tags: ['Estados'],
      summary: 'Actualizar estado completamente',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID del estado',
          schema: { type: 'integer' }
        }
      ],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['name'],
              properties: {
                name: { type: 'string' },
                description: { type: 'string' }
              }
            }
          }
        }
      },
      responses: {
        200: {
          description: 'Estado actualizado exitosamente'
        }
      }
    },
    delete: {
      tags: ['Estados'],
      summary: 'Eliminar estado',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID del estado',
          schema: { type: 'integer' }
        }
      ],
      responses: {
        200: {
          description: 'Estado eliminado exitosamente'
        }
      }
    }
  },

  // ==================== CITAS ====================
  '/api/appointments': {
    get: {
      tags: ['Citas'],
      summary: 'Obtener todas las citas',
      description: 'Lista todas las citas con filtros opcionales',
      parameters: [
        {
          name: 'patientId',
          in: 'query',
          description: 'Filtrar por ID del paciente',
          schema: { type: 'integer' }
        },
        {
          name: 'userId',
          in: 'query',
          description: 'Filtrar por ID del usuario',
          schema: { type: 'integer' }
        },
        {
          name: 'status',
          in: 'query',
          description: 'Filtrar por estado de la cita',
          schema: { type: 'string' }
        }
      ],
      responses: {
        200: {
          description: 'Lista de citas obtenida exitosamente'
        }
      }
    },
    post: {
      tags: ['Citas'],
      summary: 'Crear una nueva cita',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['patientId', 'userId', 'appointmentDate', 'appointmentTime'],
              properties: {
                patientId: { type: 'integer', example: 1 },
                userId: { type: 'integer', example: 1 },
                appointmentDate: { type: 'string', format: 'date', example: '2024-01-15' },
                appointmentTime: { type: 'string', format: 'time', example: '10:30:00' },
                reason: { type: 'string', example: 'Consulta general' },
                notes: { type: 'string', example: 'Paciente con síntomas leves' }
              }
            }
          }
        }
      },
      responses: {
        201: {
          description: 'Cita creada exitosamente'
        }
      }
    }
  },

  '/api/appointments/{id}': {
    get: {
      tags: ['Citas'],
      summary: 'Obtener cita por ID',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID de la cita',
          schema: { type: 'integer' }
        }
      ],
      responses: {
        200: {
          description: 'Cita obtenida exitosamente'
        }
      }
    },
    put: {
      tags: ['Citas'],
      summary: 'Actualizar cita completamente',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID de la cita',
          schema: { type: 'integer' }
        }
      ],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['patientId', 'userId', 'appointmentDate', 'appointmentTime'],
              properties: {
                patientId: { type: 'integer' },
                userId: { type: 'integer' },
                appointmentDate: { type: 'string', format: 'date' },
                appointmentTime: { type: 'string', format: 'time' },
                reason: { type: 'string' },
                notes: { type: 'string' }
              }
            }
          }
        }
      },
      responses: {
        200: {
          description: 'Cita actualizada exitosamente'
        }
      }
    },
    delete: {
      tags: ['Citas'],
      summary: 'Eliminar cita',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID de la cita',
          schema: { type: 'integer' }
        }
      ],
      responses: {
        200: {
          description: 'Cita eliminada exitosamente'
        }
      }
    }
  }
};