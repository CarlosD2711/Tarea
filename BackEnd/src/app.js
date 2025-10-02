// src/app.js
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const { testConnection } = require('./config/database');
const config = require('./config/config');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');
const { sanitizeStrings } = require('./middleware/validation');

// Swagger Documentation
const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./config/swagger');

// Configuración mejorada de CORS para Swagger
const swaggerCorsOptions = {
  origin: true,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: [
    'Content-Type', 
    'Authorization', 
    'X-Requested-With',
    'Accept',
    'Origin',
    'Cache-Control',
    'X-Access-Token'
  ],
  exposedHeaders: ['X-Total-Count', 'X-Page-Count'],
  optionsSuccessStatus: 200,
  preflightContinue: false
};

// =============================================

const app = express();

// Seguridad
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));

// CORS específico para Swagger UI
app.use('/docs', cors(swaggerCorsOptions));

// Middleware adicional para Swagger UI - manejo de preflight
app.options('/docs/*', cors(swaggerCorsOptions));

// CORS general
app.use(cors(config.cors));

// Rate limit
const limiter = rateLimit({
  ...config.rateLimit,
  message: {
    success: false,
    error: 'Demasiadas solicitudes',
    message: 'Has excedido el límite de solicitudes. Intenta de nuevo más tarde.',
    retryAfter: Math.ceil(config.rateLimit.windowMs / 1000 / 60) + ' minutos'
  }
});
app.use('/api/', limiter);

// Middleware de parsing
app.use(express.json({ limit: '10mb', type: 'application/json' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Servir archivos estáticos (fotos)
app.use('/uploads', express.static(require('path').join(__dirname, '../public/uploads')));

// Sanitizar strings
app.use(sanitizeStrings);

// Logging simple
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.originalUrl;
  const ip = req.ip || req.connection?.remoteAddress;
  console.log(`${timestamp} - ${ip} - ${method} ${url}`);
  if (config.nodeEnv === 'development' && (method === 'POST' || method === 'PUT')) {
    console.log('  Body:', JSON.stringify(req.body, null, 2));
  }
  next();
});

// Home
app.get('/', (req, res) => {
  res.json({
    message: 'API CADEP - Sistema de Apadrinamientos y Donaciones',
    version: '2.1.0',
    status: 'running',
    environment: config.nodeEnv,
    timestamp: new Date().toISOString(),
    endpoints: {
      patients: '/api/patients',
      branches: '/api/branches',
      locations: '/api/locations',
      areas: '/api/areas',
      donations: '/api/donations',
      donors: '/api/donors',
      auth: '/api/auth'
    },
    docs: '/docs',
    health: '/health'
  });
});

// Configuración personalizada para Swagger UI
const swaggerOptions = {
  explorer: true,
  swaggerOptions: {
    docExpansion: 'none',
    filter: true,
    showRequestHeaders: true,
    showCommonExtensions: true,
    tryItOutEnabled: true,
    requestInterceptor: (request) => {
      request.headers['Content-Type'] = 'application/json';
      return request;
    },
    responseInterceptor: (response) => {
      return response;
    }
  },
  customCss: `
    .swagger-ui .topbar { display: none }
    .swagger-ui .info .title { color: #2c3e50; }
    .swagger-ui .scheme-container { background: #f8f9fa; padding: 10px; border-radius: 5px; }
  `,
  customSiteTitle: 'CADEP API Documentation'
};

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs, swaggerOptions));

// Health check
app.get('/health', async (req, res) => {
  try {
    const { pool } = require('./config/database');
    await pool.execute('SELECT 1');
    res.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: config.nodeEnv,
      database: 'connected',
      version: '2.1.0'
    });
  } catch (error) {
    res.status(503).json({
      status: 'unhealthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: config.nodeEnv,
      database: 'disconnected',
      error: error.message
    });
  }
});

// ==================== RUTAS PRINCIPALES ====================
// OJO: como estamos en src/app.js, las rutas son ./routes/*
// Rutas principales
app.use('/api/patients', require('./routes/patients'));
app.use('/api/patients', require('./routes/patientPhotos')); // Rutas simplificadas para fotos
app.use('/api/branches', require('./routes/branches'));
app.use('/api/locations', require('./routes/locations'));
app.use('/api/areas', require('./routes/areas'));
app.use('/api/donations', require('./routes/donations'));
app.use('/api/donors', require('./routes/donors'));
app.use('/api/auth', require('./routes/auth'));

// Nuevas rutas agregadas
app.use('/api/roles', require('./routes/roles'));
app.use('/api/states', require('./routes/states'));
app.use('/api/appointments', require('./routes/appointments'));
app.use('/api/relatives', require('./routes/relatives'));
app.use('/api/reports', require('./routes/reports'));
app.use('/api/patient-areas', require('./routes/patientAreas'));

// Rutas adicionales para todas las tablas
app.use('/api/employees', require('./routes/employees'));
app.use('/api/archives', require('./routes/archives'));
app.use('/api/appointmentreports', require('./routes/appointmentreports'));
app.use('/api/schedules', require('./routes/schedules'));
app.use('/api/weeks', require('./routes/weeks'));
app.use('/api/structureappointments', require('./routes/structureappointments'));
app.use('/api/tokens', require('./routes/tokens'));
app.use('/api/registereddonors', require('./routes/registereddonors'));


// ==================== MIDDLEWARE DE ERRORES ====================
app.use('*', notFoundHandler);
app.use(errorHandler);

// ==================== STARTUP ====================
const startServer = async () => {
  try {
    await testConnection();
    const PORT = config.port;
    const server = app.listen(PORT, () => {
      console.log(`
🚀 CADEP API levantada
🌐 http://localhost:${PORT}
📚 Swagger: http://localhost:${PORT}/docs
🧪 Health:  http://localhost:${PORT}/health
      `);
    });

    process.on('SIGTERM', () => {
      console.log('📦 SIGTERM. Cerrando servidor...');
      server.close(() => {
        console.log('✅ Servidor cerrado correctamente');
        process.exit(0);
      });
    });

    process.on('SIGINT', () => {
      console.log('\n📦 SIGINT. Cerrando servidor...');
      server.close(() => {
        console.log('✅ Servidor cerrado correctamente');
        process.exit(0);
      });
    });
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error);
    process.exit(1);
  }
};

if (require.main === module) {
  startServer();
}

module.exports = app;
