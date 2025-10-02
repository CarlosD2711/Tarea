// src/config/swaggerPathsNew2.js
// Documentación de Swagger para los nuevos endpoints - Parte 2

module.exports = {
  // ==================== FAMILIARES ====================
  '/api/relatives': {
    get: {
      tags: ['Familiares'],
      summary: 'Obtener todos los familiares',
      description: 'Lista todos los familiares con filtros opcionales',
      parameters: [
        {
          name: 'patientId',
          in: 'query',
          description: 'Filtrar por ID del paciente',
          schema: { type: 'integer' }
        },
        {
          name: 'search',
          in: 'query',
          description: 'Buscar por nombre o apellido',
          schema: { type: 'string' }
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
          description: 'Lista de familiares obtenida exitosamente'
        }
      }
    },
    post: {
      tags: ['Familiares'],
      summary: 'Crear un nuevo familiar',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['name', 'lastname', 'relationship', 'patientId'],
              properties: {
                name: { type: 'string', example: 'Juan' },
                lastname: { type: 'string', example: 'Pérez' },
                relationship: { type: 'string', example: 'Hermano' },
                phone: { type: 'string', example: '+1234567890' },
                email: { type: 'string', format: 'email', example: 'juan@email.com' },
                patientId: { type: 'integer', example: 1 }
              }
            }
          }
        }
      },
      responses: {
        201: {
          description: 'Familiar creado exitosamente'
        }
      }
    }
  },

  '/api/relatives/{id}': {
    get: {
      tags: ['Familiares'],
      summary: 'Obtener familiar por ID',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID del familiar',
          schema: { type: 'integer' }
        }
      ],
      responses: {
        200: {
          description: 'Familiar obtenido exitosamente'
        }
      }
    },
    put: {
      tags: ['Familiares'],
      summary: 'Actualizar familiar completamente',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID del familiar',
          schema: { type: 'integer' }
        }
      ],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['name', 'lastname', 'relationship', 'patientId'],
              properties: {
                name: { type: 'string' },
                lastname: { type: 'string' },
                relationship: { type: 'string' },
                phone: { type: 'string' },
                email: { type: 'string', format: 'email' },
                patientId: { type: 'integer' }
              }
            }
          }
        }
      },
      responses: {
        200: {
          description: 'Familiar actualizado exitosamente'
        }
      }
    },
    delete: {
      tags: ['Familiares'],
      summary: 'Eliminar familiar',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID del familiar',
          schema: { type: 'integer' }
        }
      ],
      responses: {
        200: {
          description: 'Familiar eliminado exitosamente'
        }
      }
    }
  },

  // ==================== REPORTES ====================
  '/api/reports': {
    get: {
      tags: ['Reportes'],
      summary: 'Obtener todos los reportes',
      description: 'Lista todos los reportes con filtros opcionales',
      parameters: [
        {
          name: 'patientId',
          in: 'query',
          description: 'Filtrar por ID del paciente',
          schema: { type: 'integer' }
        },
        {
          name: 'appointmentId',
          in: 'query',
          description: 'Filtrar por ID de la cita',
          schema: { type: 'integer' }
        },
        {
          name: 'userId',
          in: 'query',
          description: 'Filtrar por ID del usuario',
          schema: { type: 'integer' }
        },
        {
          name: 'search',
          in: 'query',
          description: 'Buscar en título o contenido',
          schema: { type: 'string' }
        }
      ],
      responses: {
        200: {
          description: 'Lista de reportes obtenida exitosamente'
        }
      }
    },
    post: {
      tags: ['Reportes'],
      summary: 'Crear un nuevo reporte',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['title', 'content', 'patientId', 'userId'],
              properties: {
                title: { type: 'string', example: 'Reporte de consulta' },
                content: { type: 'string', example: 'Contenido del reporte médico' },
                patientId: { type: 'integer', example: 1 },
                appointmentId: { type: 'integer', example: 1 },
                userId: { type: 'integer', example: 1 }
              }
            }
          }
        }
      },
      responses: {
        201: {
          description: 'Reporte creado exitosamente'
        }
      }
    }
  },

  '/api/reports/{id}': {
    get: {
      tags: ['Reportes'],
      summary: 'Obtener reporte por ID',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID del reporte',
          schema: { type: 'integer' }
        }
      ],
      responses: {
        200: {
          description: 'Reporte obtenido exitosamente'
        }
      }
    },
    put: {
      tags: ['Reportes'],
      summary: 'Actualizar reporte completamente',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID del reporte',
          schema: { type: 'integer' }
        }
      ],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['title', 'content', 'patientId', 'userId'],
              properties: {
                title: { type: 'string' },
                content: { type: 'string' },
                patientId: { type: 'integer' },
                appointmentId: { type: 'integer' },
                userId: { type: 'integer' }
              }
            }
          }
        }
      },
      responses: {
        200: {
          description: 'Reporte actualizado exitosamente'
        }
      }
    },
    delete: {
      tags: ['Reportes'],
      summary: 'Eliminar reporte',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID del reporte',
          schema: { type: 'integer' }
        }
      ],
      responses: {
        200: {
          description: 'Reporte eliminado exitosamente'
        }
      }
    }
  },

  // ==================== ÁREAS DE PACIENTES ====================
  '/api/patient-areas': {
    get: {
      tags: ['Áreas de Pacientes'],
      summary: 'Obtener todas las asignaciones de áreas de pacientes',
      description: 'Lista todas las asignaciones con filtros opcionales',
      parameters: [
        {
          name: 'patientId',
          in: 'query',
          description: 'Filtrar por ID del paciente',
          schema: { type: 'integer' }
        },
        {
          name: 'areaId',
          in: 'query',
          description: 'Filtrar por ID del área',
          schema: { type: 'integer' }
        },
        {
          name: 'active',
          in: 'query',
          description: 'Filtrar por estado activo',
          schema: { type: 'boolean' }
        }
      ],
      responses: {
        200: {
          description: 'Lista de asignaciones obtenida exitosamente'
        }
      }
    },
    post: {
      tags: ['Áreas de Pacientes'],
      summary: 'Crear una nueva asignación',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['patientId', 'areaId'],
              properties: {
                patientId: { type: 'integer', example: 1 },
                areaId: { type: 'integer', example: 1 },
                assignedDate: { type: 'string', format: 'date', example: '2024-01-15' },
                notes: { type: 'string', example: 'Asignación especial' }
              }
            }
          }
        }
      },
      responses: {
        201: {
          description: 'Asignación creada exitosamente'
        }
      }
    }
  },

  '/api/patient-areas/{id}': {
    get: {
      tags: ['Áreas de Pacientes'],
      summary: 'Obtener asignación por ID',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID de la asignación',
          schema: { type: 'integer' }
        }
      ],
      responses: {
        200: {
          description: 'Asignación obtenida exitosamente'
        }
      }
    },
    put: {
      tags: ['Áreas de Pacientes'],
      summary: 'Actualizar asignación completamente',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID de la asignación',
          schema: { type: 'integer' }
        }
      ],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['patientId', 'areaId'],
              properties: {
                patientId: { type: 'integer' },
                areaId: { type: 'integer' },
                assignedDate: { type: 'string', format: 'date' },
                notes: { type: 'string' }
              }
            }
          }
        }
      },
      responses: {
        200: {
          description: 'Asignación actualizada exitosamente'
        }
      }
    },
    delete: {
      tags: ['Áreas de Pacientes'],
      summary: 'Eliminar asignación',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID de la asignación',
          schema: { type: 'integer' }
        }
      ],
      responses: {
        200: {
          description: 'Asignación eliminada exitosamente'
        }
      }
    }
  },


};