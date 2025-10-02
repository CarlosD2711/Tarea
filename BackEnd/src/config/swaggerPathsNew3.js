// src/config/swaggerPathsNew3.js
// Documentación de Swagger para las rutas faltantes - Parte 3

module.exports = {
  // ==================== EMPLEADOS ====================
  '/api/employees': {
    get: {
      tags: ['Empleados'],
      summary: 'Obtener todos los empleados',
      description: 'Lista todos los empleados con filtros opcionales',
      parameters: [
        {
          name: 'branch',
          in: 'query',
          description: 'Filtrar por sucursal',
          schema: { type: 'integer' }
        },
        {
          name: 'area',
          in: 'query',
          description: 'Filtrar por área',
          schema: { type: 'integer' }
        },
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
          schema: { type: 'integer', default: 20 }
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
          description: 'Lista de empleados obtenida exitosamente',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  success: { type: 'boolean' },
                  message: { type: 'string' },
                  data: {
                    type: 'object',
                    properties: {
                      employees: {
                        type: 'array',
                        items: { $ref: '#/components/schemas/Employee' }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    post: {
      tags: ['Empleados'],
      summary: 'Crear un nuevo empleado',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['name', 'lastname', 'email', 'phone', 'position'],
              properties: {
                name: { type: 'string', example: 'Juan' },
                lastname: { type: 'string', example: 'Pérez' },
                email: { type: 'string', format: 'email', example: 'juan@cadep.org' },
                phone: { type: 'string', example: '+502 1234-5678' },
                position: { type: 'string', example: 'Médico' },
                branch_id: { type: 'integer', example: 1 },
                area_id: { type: 'integer', example: 1 }
              }
            }
          }
        }
      },
      responses: {
        201: {
          description: 'Empleado creado exitosamente'
        }
      }
    }
  },
  '/api/employees/{id}': {
    get: {
      tags: ['Empleados'],
      summary: 'Obtener empleado por ID',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID del empleado',
          schema: { type: 'integer' }
        }
      ],
      responses: {
        200: {
          description: 'Empleado obtenido exitosamente'
        },
        404: {
          description: 'Empleado no encontrado'
        }
      }
    },
    put: {
      tags: ['Empleados'],
      summary: 'Actualizar empleado',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID del empleado',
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
                lastname: { type: 'string' },
                email: { type: 'string', format: 'email' },
                phone: { type: 'string' },
                position: { type: 'string' },
                branch_id: { type: 'integer' },
                area_id: { type: 'integer' }
              }
            }
          }
        }
      },
      responses: {
        200: {
          description: 'Empleado actualizado exitosamente'
        },
        404: {
          description: 'Empleado no encontrado'
        }
      }
    },
    delete: {
      tags: ['Empleados'],
      summary: 'Eliminar empleado',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'ID del empleado',
          schema: { type: 'integer' }
        }
      ],
      responses: {
        200: {
          description: 'Empleado eliminado exitosamente'
        },
        404: {
          description: 'Empleado no encontrado'
        }
      }
    }
  },

  // ==================== ARCHIVOS ====================
  '/api/archives': {
    get: {
      tags: ['Archivos'],
      summary: 'Obtener todos los archivos',
      description: 'Lista todos los archivos con filtros opcionales',
      parameters: [
        {
          name: 'patient',
          in: 'query',
          description: 'Filtrar por paciente',
          schema: { type: 'integer' }
        },
        {
          name: 'type',
          in: 'query',
          description: 'Filtrar por tipo de archivo',
          schema: { type: 'string' }
        },
        {
          name: 'limit',
          in: 'query',
          description: 'Límite de resultados',
          schema: { type: 'integer', default: 20 }
        }
      ],
      responses: {
        200: {
          description: 'Lista de archivos obtenida exitosamente'
        }
      }
    },
    post: {
      tags: ['Archivos'],
      summary: 'Crear un nuevo archivo',
      requestBody: {
        required: true,
        content: {
          'multipart/form-data': {
            schema: {
              type: 'object',
              required: ['file', 'patient_id'],
              properties: {
                file: { type: 'string', format: 'binary' },
                patient_id: { type: 'integer' },
                description: { type: 'string' },
                type: { type: 'string' }
              }
            }
          }
        }
      },
      responses: {
        201: {
          description: 'Archivo creado exitosamente'
        }
      }
    }
  },

  // ==================== REPORTES DE CITAS ====================
  '/api/appointmentreports': {
    get: {
      tags: ['Reportes de Citas'],
      summary: 'Obtener todos los reportes de citas',
      parameters: [
        {
          name: 'appointment',
          in: 'query',
          description: 'Filtrar por cita',
          schema: { type: 'integer' }
        },
        {
          name: 'archive',
          in: 'query',
          description: 'Filtrar por archivo',
          schema: { type: 'integer' }
        },
        {
          name: 'limit',
          in: 'query',
          description: 'Límite de resultados',
          schema: { type: 'integer', default: 20 }
        }
      ],
      responses: {
        200: {
          description: 'Lista de reportes de citas obtenida exitosamente'
        }
      }
    },
    post: {
      tags: ['Reportes de Citas'],
      summary: 'Crear un nuevo reporte de cita',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['appointment_id', 'content'],
              properties: {
                appointment_id: { type: 'integer' },
                archive_id: { type: 'integer' },
                content: { type: 'string' },
                observations: { type: 'string' }
              }
            }
          }
        }
      },
      responses: {
        201: {
          description: 'Reporte de cita creado exitosamente'
        }
      }
    }
  },

  // ==================== HORARIOS ====================
  '/api/schedules': {
    get: {
      tags: ['Horarios'],
      summary: 'Obtener todos los horarios',
      parameters: [
        {
          name: 'available',
          in: 'query',
          description: 'Filtrar por disponibilidad',
          schema: { type: 'boolean' }
        },
        {
          name: 'limit',
          in: 'query',
          description: 'Límite de resultados',
          schema: { type: 'integer', default: 20 }
        }
      ],
      responses: {
        200: {
          description: 'Lista de horarios obtenida exitosamente'
        }
      }
    },
    post: {
      tags: ['Horarios'],
      summary: 'Crear un nuevo horario',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['start_time', 'end_time'],
              properties: {
                start_time: { type: 'string', format: 'time', example: '08:00' },
                end_time: { type: 'string', format: 'time', example: '17:00' },
                day_of_week: { type: 'integer', minimum: 1, maximum: 7 },
                available: { type: 'boolean', default: true }
              }
            }
          }
        }
      },
      responses: {
        201: {
          description: 'Horario creado exitosamente'
        }
      }
    }
  },

  // ==================== SEMANAS ====================
  '/api/weeks': {
    get: {
      tags: ['Semanas'],
      summary: 'Obtener todas las semanas',
      parameters: [
        {
          name: 'year',
          in: 'query',
          description: 'Filtrar por año',
          schema: { type: 'integer' }
        },
        {
          name: 'limit',
          in: 'query',
          description: 'Límite de resultados',
          schema: { type: 'integer', default: 20 }
        }
      ],
      responses: {
        200: {
          description: 'Lista de semanas obtenida exitosamente'
        }
      }
    },
    post: {
      tags: ['Semanas'],
      summary: 'Crear una nueva semana',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['week_number', 'year', 'start_date', 'end_date'],
              properties: {
                week_number: { type: 'integer', minimum: 1, maximum: 53 },
                year: { type: 'integer' },
                start_date: { type: 'string', format: 'date' },
                end_date: { type: 'string', format: 'date' }
              }
            }
          }
        }
      },
      responses: {
        201: {
          description: 'Semana creada exitosamente'
        }
      }
    }
  },

  // ==================== ESTRUCTURA DE CITAS ====================
  '/api/structureappointments': {
    get: {
      tags: ['Estructura de Citas'],
      summary: 'Obtener todas las estructuras de citas',
      parameters: [
        {
          name: 'appointment',
          in: 'query',
          description: 'Filtrar por cita',
          schema: { type: 'integer' }
        },
        {
          name: 'user',
          in: 'query',
          description: 'Filtrar por usuario',
          schema: { type: 'integer' }
        },
        {
          name: 'patient',
          in: 'query',
          description: 'Filtrar por paciente',
          schema: { type: 'integer' }
        },
        {
          name: 'limit',
          in: 'query',
          description: 'Límite de resultados',
          schema: { type: 'integer', default: 20 }
        }
      ],
      responses: {
        200: {
          description: 'Lista de estructuras de citas obtenida exitosamente'
        }
      }
    },
    post: {
      tags: ['Estructura de Citas'],
      summary: 'Crear una nueva estructura de cita',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['appointment_id', 'user_id', 'patient_id'],
              properties: {
                appointment_id: { type: 'integer' },
                user_id: { type: 'integer' },
                patient_id: { type: 'integer' },
                notes: { type: 'string' },
                active: { type: 'boolean', default: true }
              }
            }
          }
        }
      },
      responses: {
        201: {
          description: 'Estructura de cita creada exitosamente'
        }
      }
    }
  },

  // ==================== TOKENS ====================
  '/api/tokens': {
    get: {
      tags: ['Tokens'],
      summary: 'Obtener todos los tokens',
      parameters: [
        {
          name: 'user',
          in: 'query',
          description: 'Filtrar por usuario',
          schema: { type: 'integer' }
        },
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
          schema: { type: 'integer', default: 20 }
        }
      ],
      responses: {
        200: {
          description: 'Lista de tokens obtenida exitosamente'
        }
      }
    },
    post: {
      tags: ['Tokens'],
      summary: 'Crear un nuevo token',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['user_id', 'token'],
              properties: {
                user_id: { type: 'integer' },
                token: { type: 'string' },
                expires_at: { type: 'string', format: 'date-time' },
                type: { type: 'string', enum: ['access', 'refresh', 'reset'] }
              }
            }
          }
        }
      },
      responses: {
        201: {
          description: 'Token creado exitosamente'
        }
      }
    }
  },

  // ==================== DONANTES REGISTRADOS ====================
  '/api/registereddonors': {
    get: {
      tags: ['Donantes Registrados'],
      summary: 'Obtener todos los donantes registrados',
      parameters: [
        {
          name: 'donor',
          in: 'query',
          description: 'Filtrar por donante',
          schema: { type: 'integer' }
        },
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
          schema: { type: 'integer', default: 20 }
        }
      ],
      responses: {
        200: {
          description: 'Lista de donantes registrados obtenida exitosamente'
        }
      }
    },
    post: {
      tags: ['Donantes Registrados'],
      summary: 'Registrar un nuevo donante',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['donor_id', 'email', 'password'],
              properties: {
                donor_id: { type: 'integer' },
                email: { type: 'string', format: 'email' },
                password: { type: 'string', minLength: 6 },
                phone: { type: 'string' },
                preferences: { type: 'object' }
              }
            }
          }
        }
      },
      responses: {
        201: {
          description: 'Donante registrado exitosamente'
        }
      }
    }
  },
  '/api/registereddonors/login': {
    post: {
      tags: ['Donantes Registrados'],
      summary: 'Login de donante registrado',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['email', 'password'],
              properties: {
                email: { type: 'string', format: 'email' },
                password: { type: 'string' }
              }
            }
          }
        }
      },
      responses: {
        200: {
          description: 'Login exitoso'
        },
        401: {
          description: 'Credenciales inválidas'
        }
      }
    }
  },
  '/api/registereddonors/stats': {
    get: {
      tags: ['Donantes Registrados'],
      summary: 'Obtener estadísticas de donantes registrados',
      responses: {
        200: {
          description: 'Estadísticas obtenidas exitosamente'
        }
      }
    }
  }
};