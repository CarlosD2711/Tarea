require('dotenv').config();

const config = {
  // Configuración del servidor
  port: process.env.PORT || 3005,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // JWT Configuration
  jwt: {
    secret: process.env.JWT_SECRET || 'fallback_secret_key',
    expiresIn: '7d' // Token expira en 7 días
  },
  
  // CORS Configuration
  cors: {
    origin: function (origin, callback) {
      // Lista de orígenes permitidos
      const allowedOrigins = [
        'http://localhost:3000',
        'http://localhost:3005',
        'http://localhost:5173',
        'http://localhost:8080',
        'http://127.0.0.1:3000',
        'http://127.0.0.1:3005',
        'http://127.0.0.1:5173',
        'http://127.0.0.1:8080'
      ];
      
      // Agregar origen personalizado del .env si existe
      if (process.env.CORS_ORIGIN) {
        allowedOrigins.push(process.env.CORS_ORIGIN);
      }
      
      // Permitir requests sin origin (como aplicaciones móviles o Postman)
      if (!origin) return callback(null, true);
      
      if (allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        callback(new Error('No permitido por CORS'));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: [
      'Origin',
      'X-Requested-With',
      'Content-Type',
      'Accept',
      'Authorization',
      'Cache-Control',
      'X-Access-Token'
    ],
    exposedHeaders: ['X-Total-Count', 'X-Page-Count'],
    optionsSuccessStatus: 200 // Para soportar navegadores legacy
  },
  
  // Rate Limiting
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutos
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100 // 100 requests por ventana
  },
  
  // Estados comunes de la aplicación
  states: {
    ACTIVE: 1,
    INACTIVE: 2,
    PENDING: 3,
    COMPLETED: 4,
    CANCELLED: 5
  },
  
  // Tipos de donadores
  donorTypes: {
    SIMPLE: 'S', // Donador simple (no registrado)
    REGISTERED: 'R' // Donador registrado
  },
  
  // Configuración de donaciones
  donations: {
    defaultCurrency: 'USD',
    minAmount: 5,
    maxAmount: 10000
  }
};

module.exports = config;