// src/config/swaggerSchemas.js
// Esquemas de componentes para los nuevos modelos

module.exports = {
  components: {
    schemas: {
      Role: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            description: 'ID único del rol',
            example: 1
          },
          name: {
            type: 'string',
            description: 'Nombre del rol',
            example: 'Administrador'
          },
          description: {
            type: 'string',
            description: 'Descripción del rol',
            example: 'Rol con permisos administrativos completos'
          },
          active: {
            type: 'boolean',
            description: 'Estado activo del rol',
            example: true
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de creación'
          },
          updatedAt: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de última actualización'
          }
        }
      },

      State: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            description: 'ID único del estado',
            example: 1
          },
          name: {
            type: 'string',
            description: 'Nombre del estado',
            example: 'Activo'
          },
          description: {
            type: 'string',
            description: 'Descripción del estado',
            example: 'Estado activo del sistema'
          },
          active: {
            type: 'boolean',
            description: 'Estado activo',
            example: true
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de creación'
          },
          updatedAt: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de última actualización'
          }
        }
      },

      Appointment: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            description: 'ID único de la cita',
            example: 1
          },
          patientId: {
            type: 'integer',
            description: 'ID del paciente',
            example: 1
          },
          userId: {
            type: 'integer',
            description: 'ID del usuario/médico',
            example: 1
          },
          appointmentDate: {
            type: 'string',
            format: 'date',
            description: 'Fecha de la cita',
            example: '2024-01-15'
          },
          appointmentTime: {
            type: 'string',
            format: 'time',
            description: 'Hora de la cita',
            example: '10:30:00'
          },
          reason: {
            type: 'string',
            description: 'Motivo de la cita',
            example: 'Consulta general'
          },
          notes: {
            type: 'string',
            description: 'Notas adicionales',
            example: 'Paciente con síntomas leves'
          },
          status: {
            type: 'string',
            description: 'Estado de la cita',
            example: 'Programada'
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de creación'
          },
          updatedAt: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de última actualización'
          }
        }
      },

      Relative: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            description: 'ID único del familiar',
            example: 1
          },
          name: {
            type: 'string',
            description: 'Nombre del familiar',
            example: 'Juan'
          },
          lastname: {
            type: 'string',
            description: 'Apellido del familiar',
            example: 'Pérez'
          },
          relationship: {
            type: 'string',
            description: 'Relación con el paciente',
            example: 'Hermano'
          },
          phone: {
            type: 'string',
            description: 'Teléfono del familiar',
            example: '+1234567890'
          },
          email: {
            type: 'string',
            format: 'email',
            description: 'Email del familiar',
            example: 'juan@email.com'
          },
          patientId: {
            type: 'integer',
            description: 'ID del paciente relacionado',
            example: 1
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de creación'
          },
          updatedAt: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de última actualización'
          }
        }
      },

      Report: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            description: 'ID único del reporte',
            example: 1
          },
          title: {
            type: 'string',
            description: 'Título del reporte',
            example: 'Reporte de consulta'
          },
          content: {
            type: 'string',
            description: 'Contenido del reporte',
            example: 'Contenido detallado del reporte médico'
          },
          patientId: {
            type: 'integer',
            description: 'ID del paciente',
            example: 1
          },
          appointmentId: {
            type: 'integer',
            description: 'ID de la cita relacionada',
            example: 1
          },
          userId: {
            type: 'integer',
            description: 'ID del usuario que creó el reporte',
            example: 1
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de creación'
          },
          updatedAt: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de última actualización'
          }
        }
      },

      PatientArea: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            description: 'ID único de la asignación',
            example: 1
          },
          patientId: {
            type: 'integer',
            description: 'ID del paciente',
            example: 1
          },
          areaId: {
            type: 'integer',
            description: 'ID del área',
            example: 1
          },
          assignedDate: {
            type: 'string',
            format: 'date',
            description: 'Fecha de asignación',
            example: '2024-01-15'
          },
          notes: {
            type: 'string',
            description: 'Notas de la asignación',
            example: 'Asignación especial por tratamiento'
          },
          active: {
            type: 'boolean',
            description: 'Estado activo de la asignación',
            example: true
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de creación'
          },
          updatedAt: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de última actualización'
          }
        }
      },

      Pagination: {
        type: 'object',
        properties: {
          currentPage: {
            type: 'integer',
            description: 'Página actual',
            example: 1
          },
          totalPages: {
            type: 'integer',
            description: 'Total de páginas',
            example: 5
          },
          totalItems: {
            type: 'integer',
            description: 'Total de elementos',
            example: 50
          },
          itemsPerPage: {
            type: 'integer',
            description: 'Elementos por página',
            example: 10
          },
          hasNextPage: {
            type: 'boolean',
            description: 'Tiene página siguiente',
            example: true
          },
          hasPrevPage: {
            type: 'boolean',
            description: 'Tiene página anterior',
            example: false
          }
        }
      },

      ApiResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            description: 'Indica si la operación fue exitosa',
            example: true
          },
          message: {
            type: 'string',
            description: 'Mensaje descriptivo de la respuesta',
            example: 'Operación realizada exitosamente'
          },
          data: {
            type: 'object',
            description: 'Datos de respuesta'
          },
          error: {
            type: 'string',
            description: 'Mensaje de error (si aplica)',
            example: null
          }
        }
      },

      Employee: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            description: 'ID único del empleado',
            example: 1
          },
          name: {
            type: 'string',
            description: 'Nombre del empleado',
            example: 'Juan'
          },
          lastname: {
            type: 'string',
            description: 'Apellido del empleado',
            example: 'Pérez'
          },
          email: {
            type: 'string',
            format: 'email',
            description: 'Email del empleado',
            example: 'juan@cadep.org'
          },
          phone: {
            type: 'string',
            description: 'Teléfono del empleado',
            example: '+502 1234-5678'
          },
          position: {
            type: 'string',
            description: 'Posición del empleado',
            example: 'Médico'
          },
          branch_id: {
            type: 'integer',
            description: 'ID de la sucursal',
            example: 1
          },
          area_id: {
            type: 'integer',
            description: 'ID del área',
            example: 1
          },
          active: {
            type: 'boolean',
            description: 'Estado activo del empleado',
            example: true
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de creación'
          }
        }
      },

      Archive: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            description: 'ID único del archivo',
            example: 1
          },
          filename: {
            type: 'string',
            description: 'Nombre del archivo',
            example: 'documento.pdf'
          },
          filepath: {
            type: 'string',
            description: 'Ruta del archivo',
            example: '/uploads/archives/documento.pdf'
          },
          type: {
            type: 'string',
            description: 'Tipo de archivo',
            example: 'application/pdf'
          },
          size: {
            type: 'integer',
            description: 'Tamaño del archivo en bytes',
            example: 1024000
          },
          patient_id: {
            type: 'integer',
            description: 'ID del paciente relacionado',
            example: 1
          },
          description: {
            type: 'string',
            description: 'Descripción del archivo',
            example: 'Examen médico'
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de creación'
          }
        }
      },

      AppointmentReport: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            description: 'ID único del reporte de cita',
            example: 1
          },
          appointment_id: {
            type: 'integer',
            description: 'ID de la cita',
            example: 1
          },
          archive_id: {
            type: 'integer',
            description: 'ID del archivo relacionado',
            example: 1
          },
          content: {
            type: 'string',
            description: 'Contenido del reporte',
            example: 'Reporte detallado de la consulta'
          },
          observations: {
            type: 'string',
            description: 'Observaciones adicionales',
            example: 'Paciente presenta mejoría'
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de creación'
          }
        }
      },

      Schedule: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            description: 'ID único del horario',
            example: 1
          },
          start_time: {
            type: 'string',
            format: 'time',
            description: 'Hora de inicio',
            example: '08:00'
          },
          end_time: {
            type: 'string',
            format: 'time',
            description: 'Hora de fin',
            example: '17:00'
          },
          day_of_week: {
            type: 'integer',
            description: 'Día de la semana (1-7)',
            example: 1
          },
          available: {
            type: 'boolean',
            description: 'Disponibilidad del horario',
            example: true
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de creación'
          }
        }
      },

      Week: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            description: 'ID único de la semana',
            example: 1
          },
          week_number: {
            type: 'integer',
            description: 'Número de semana (1-53)',
            example: 15
          },
          year: {
            type: 'integer',
            description: 'Año',
            example: 2024
          },
          start_date: {
            type: 'string',
            format: 'date',
            description: 'Fecha de inicio de la semana',
            example: '2024-04-08'
          },
          end_date: {
            type: 'string',
            format: 'date',
            description: 'Fecha de fin de la semana',
            example: '2024-04-14'
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de creación'
          }
        }
      },

      StructureAppointment: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            description: 'ID único de la estructura de cita',
            example: 1
          },
          appointment_id: {
            type: 'integer',
            description: 'ID de la cita',
            example: 1
          },
          user_id: {
            type: 'integer',
            description: 'ID del usuario',
            example: 1
          },
          patient_id: {
            type: 'integer',
            description: 'ID del paciente',
            example: 1
          },
          notes: {
            type: 'string',
            description: 'Notas de la estructura',
            example: 'Estructura especial para tratamiento'
          },
          active: {
            type: 'boolean',
            description: 'Estado activo',
            example: true
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de creación'
          }
        }
      },

      Token: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            description: 'ID único del token',
            example: 1
          },
          user_id: {
            type: 'integer',
            description: 'ID del usuario',
            example: 1
          },
          token: {
            type: 'string',
            description: 'Token de acceso',
            example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
          },
          type: {
            type: 'string',
            enum: ['access', 'refresh', 'reset'],
            description: 'Tipo de token',
            example: 'access'
          },
          expires_at: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de expiración',
            example: '2024-12-31T23:59:59Z'
          },
          active: {
            type: 'boolean',
            description: 'Estado activo del token',
            example: true
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de creación'
          }
        }
      },

      RegisteredDonor: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            description: 'ID único del donante registrado',
            example: 1
          },
          donor_id: {
            type: 'integer',
            description: 'ID del donante',
            example: 1
          },
          email: {
            type: 'string',
            format: 'email',
            description: 'Email del donante registrado',
            example: 'donante@email.com'
          },
          phone: {
            type: 'string',
            description: 'Teléfono del donante',
            example: '+502 1234-5678'
          },
          preferences: {
            type: 'object',
            description: 'Preferencias del donante',
            example: { notifications: true, newsletter: false }
          },
          active: {
            type: 'boolean',
            description: 'Estado activo',
            example: true
          },
          last_login: {
            type: 'string',
            format: 'date-time',
            description: 'Último inicio de sesión'
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Fecha de creación'
          }
        }
      }
    }
  }
};