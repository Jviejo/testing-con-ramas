# Guía para el Instructor

## Comandos Rápidos

### Configuración Inicial
```bash
# Clonar e instalar dependencias
git clone <repo-url>
cd testing-con-ramas
npm install
```

### Crear un Nuevo Test
```bash
# 1. Ir a la rama main
git checkout main

# 2. Crear nueva rama para el test
git checkout -b test/nombre_del_test

# 3. Crear carpeta para el código del test
mkdir src/nombre_del_test

# 4. Crear archivos del test
touch src/nombre_del_test/index.ts
touch test/nombre_del_test.test.ts

# 5. Desarrollar el test y las pruebas
# (Editar los archivos creados)

# 6. Commitear y subir
git add .
git commit -m "Add nombre_del_test exercise"
git push origin test/nombre_del_test
```

### Ver Tests Disponibles
```bash
# Ver todas las ramas (tests disponibles)
git branch -a

# Cambiar a un test específico
git checkout test/nombre_del_test
```

## Estructura de un Test

### Archivo de Código (`src/test_name/index.ts`)
```typescript
/**
 * Descripción del ejercicio
 * 
 * Instrucciones:
 * - Explicar qué debe hacer el estudiante
 * - Dar ejemplos si es necesario
 * - Mencionar casos edge
 */

export function nombreFuncion(param: tipo): tipoRetorno {
    // TODO: Implementar la lógica aquí
    throw new Error("Función no implementada");
}
```

### Archivo de Test (`test/test_name.test.ts`)
```typescript
import { nombreFuncion } from '../src/test_name';

describe('Nombre del Test', () => {
    test('descripción del caso de prueba', () => {
        expect(nombreFuncion(input)).toBe(expectedOutput);
    });
    
    // Más tests...
});
```

## Tests Sugeridos por Implementar

### 1. Expresiones Aritméticas/Lógicas/Relacionales
- **Rama**: `test/expressions`
- **Objetivo**: Evaluar expresiones matemáticas y lógicas
- **Funciones**: `evaluateExpression()`, `compareValues()`, `logicalOperations()`

### 2. Bucles
- **Rama**: `test/loops`
- **Objetivo**: Implementar algoritmos con diferentes tipos de bucles
- **Funciones**: `sumRange()`, `factorial()`, `findPrimes()`

### 3. Funciones
- **Rama**: `test/functions`
- **Objetivo**: Crear y usar funciones de orden superior
- **Funciones**: `applyOperation()`, `filterArray()`, `reduceArray()`

### 4. Arrays
- **Rama**: `test/arrays`
- **Objetivo**: Manipulación avanzada de arrays
- **Funciones**: `sortArray()`, `mergeArrays()`, `findDuplicates()`

### 5. Objetos
- **Rama**: `test/objects`
- **Objetivo**: Trabajar con objetos y sus propiedades
- **Funciones**: `mergeObjects()`, `deepClone()`, `objectToArray()`

### 6. Clases
- **Rama**: `test/classes`
- **Objetivo**: Implementar clases con propiedades y métodos
- **Clases**: `Calculator`, `BankAccount`, `Student`

### 7. Herencia
- **Rama**: `test/inheritance`
- **Objetivo**: Usar herencia y super clases
- **Clases**: `Animal -> Dog`, `Vehicle -> Car`

### 8. Polimorfismo
- **Rama**: `test/polymorphism`
- **Objetivo**: Implementar polimorfismo con interfaces
- **Interfaces**: `Shape`, `Drawable`, `Calculable`

### 9. Excepciones
- **Rama**: `test/exceptions`
- **Objetivo**: Manejo de errores y excepciones
- **Funciones**: `validateInput()`, `safeOperation()`, `customError()`

## Comandos Útiles para Estudiantes

```bash
# Ver tests disponibles
git branch -a

# Cambiar a un test específico
git checkout test/nombre_del_test

# Instalar dependencias
npm install

# Ejecutar tests
npm test

# Ejecutar tests en modo watch
npm run test:watch

# Ver solo un test específico
npm test -- --testNamePattern="nombre_del_test"
```

## Notas Importantes

1. **Cada test debe ser independiente** - No debe depender de otros tests
2. **Incluir casos edge** - Valores límite, negativos, vacíos, etc.
3. **Documentación clara** - Explicar qué debe hacer cada función
4. **Tests comprehensivos** - Cubrir todos los casos posibles
5. **Código inicial** - Siempre incluir la estructura básica con TODOs
