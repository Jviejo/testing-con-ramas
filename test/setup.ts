/**
 * Configuración global para Jest
 * Este archivo se ejecuta antes de todos los tests
 */

// Configuración de timeout global para tests
jest.setTimeout(10000);

// Mock de console.log para tests más limpios (opcional)
// global.console = {
//   ...console,
//   log: jest.fn(),
//   debug: jest.fn(),
//   info: jest.fn(),
//   warn: jest.fn(),
//   error: jest.fn(),
// };

// Configuración adicional si es necesaria
beforeAll(() => {
  console.log('🚀 Iniciando suite de tests...');
});

afterAll(() => {
  console.log('✅ Tests completados');
});

// Configuración para cada test individual
beforeEach(() => {
  // Limpiar mocks antes de cada test
  jest.clearAllMocks();
});

afterEach(() => {
  // Cleanup después de cada test si es necesario
});
