// test-new-endpoints.js
// Script para probar los nuevos endpoints creados

const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api';

// Función para hacer peticiones con manejo de errores
async function makeRequest(method, url, data = null) {
  try {
    const config = {
      method,
      url: `${BASE_URL}${url}`,
      headers: {
        'Content-Type': 'application/json'
      }
    };
    
    if (data) {
      config.data = data;
    }
    
    const response = await axios(config);
    return {
      success: true,
      status: response.status,
      data: response.data
    };
  } catch (error) {
    return {
      success: false,
      status: error.response?.status || 'No response',
      error: error.response?.data || error.message
    };
  }
}

// Función para probar un endpoint
async function testEndpoint(name, method, url, data = null) {
  console.log(`\n🧪 Probando ${name}...`);
  const result = await makeRequest(method, url, data);
  
  if (result.success) {
    console.log(`✅ ${name} - Status: ${result.status}`);
    if (result.data?.data) {
      console.log(`   📊 Datos: ${Array.isArray(result.data.data) ? result.data.data.length + ' elementos' : 'Objeto'}`);
    }
  } else {
    console.log(`❌ ${name} - Status: ${result.status}`);
    console.log(`   Error: ${JSON.stringify(result.error, null, 2)}`);
  }
  
  return result;
}

// Función principal de pruebas
async function runTests() {
  console.log('🚀 Iniciando pruebas de nuevos endpoints...\n');
  
  // Verificar que el servidor esté funcionando
  console.log('🔍 Verificando servidor...');
  const healthCheck = await makeRequest('GET', '/health');
  if (!healthCheck.success) {
    console.log('❌ El servidor no está respondiendo. Asegúrate de que esté ejecutándose.');
    return;
  }
  console.log('✅ Servidor funcionando correctamente\n');
  
  // Probar endpoints de Roles
  console.log('='.repeat(50));
  console.log('📋 PROBANDO ENDPOINTS DE ROLES');
  console.log('='.repeat(50));
  
  await testEndpoint('GET /roles', 'GET', '/roles');
  await testEndpoint('GET /roles con filtros', 'GET', '/roles?active=true&limit=5');
  
  // Probar endpoints de Estados
  console.log('\n' + '='.repeat(50));
  console.log('📊 PROBANDO ENDPOINTS DE ESTADOS');
  console.log('='.repeat(50));
  
  await testEndpoint('GET /states', 'GET', '/states');
  await testEndpoint('GET /states con filtros', 'GET', '/states?active=true');
  
  // Probar endpoints de Citas
  console.log('\n' + '='.repeat(50));
  console.log('📅 PROBANDO ENDPOINTS DE CITAS');
  console.log('='.repeat(50));
  
  await testEndpoint('GET /appointments', 'GET', '/appointments');
  await testEndpoint('GET /appointments con filtros', 'GET', '/appointments?limit=5');
  await testEndpoint('GET /appointments/upcoming', 'GET', '/appointments/upcoming');
  
  // Probar endpoints de Familiares
  console.log('\n' + '='.repeat(50));
  console.log('👨‍👩‍👧‍👦 PROBANDO ENDPOINTS DE FAMILIARES');
  console.log('='.repeat(50));
  
  await testEndpoint('GET /relatives', 'GET', '/relatives');
  await testEndpoint('GET /relatives con filtros', 'GET', '/relatives?limit=5');
  
  // Probar endpoints de Reportes
  console.log('\n' + '='.repeat(50));
  console.log('📄 PROBANDO ENDPOINTS DE REPORTES');
  console.log('='.repeat(50));
  
  await testEndpoint('GET /reports', 'GET', '/reports');
  await testEndpoint('GET /reports con filtros', 'GET', '/reports?limit=5');
  
  // Probar endpoints de Áreas de Pacientes
  console.log('\n' + '='.repeat(50));
  console.log('🏥 PROBANDO ENDPOINTS DE ÁREAS DE PACIENTES');
  console.log('='.repeat(50));
  
  await testEndpoint('GET /patient-areas', 'GET', '/patient-areas');
  await testEndpoint('GET /patient-areas con filtros', 'GET', '/patient-areas?active=true&limit=5');
  await testEndpoint('GET /patient-areas/stats', 'GET', '/patient-areas/stats');
  
  // Probar endpoints de Contactos de Emergencia

  
  // Probar Swagger
  console.log('\n' + '='.repeat(50));
  console.log('📚 PROBANDO DOCUMENTACIÓN SWAGGER');
  console.log('='.repeat(50));
  
  const swaggerTest = await makeRequest('GET', '/docs');
  if (swaggerTest.success) {
    console.log('✅ Swagger UI disponible en http://localhost:3000/api/docs');
  } else {
    console.log('❌ Error accediendo a Swagger UI');
  }
  
  console.log('\n' + '='.repeat(50));
  console.log('🎉 PRUEBAS COMPLETADAS');
  console.log('='.repeat(50));
  console.log('\n📝 Resumen:');
  console.log('- Todos los endpoints nuevos han sido probados');
  console.log('- Revisa los resultados arriba para identificar cualquier problema');
  console.log('- Los endpoints que devuelven 404 pueden ser normales si no hay datos');
  console.log('- Los endpoints que devuelven 500 indican errores del servidor');
  console.log('\n🌐 URLs importantes:');
  console.log('- API: http://localhost:3000/api');
  console.log('- Swagger: http://localhost:3000/api/docs');
  console.log('- Health: http://localhost:3000/api/health');
}

// Ejecutar las pruebas
if (require.main === module) {
  runTests().catch(console.error);
}

module.exports = { runTests, testEndpoint, makeRequest };