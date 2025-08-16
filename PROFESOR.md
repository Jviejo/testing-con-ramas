# Guía para el Profesor 👨‍🏫

## 📋 Índice
1. [Introducción al Sistema](#introducción-al-sistema)
2. [Configuración Inicial](#configuración-inicial)
3. [Crear Nuevos Ejercicios](#crear-nuevos-ejercicios)
4. [Gestión de Ejercicios](#gestión-de-ejercicios)
5. [Evaluación de Estudiantes](#evaluación-de-estudiantes)
6. [Plantillas y Ejemplos](#plantillas-y-ejemplos)
7. [Mejores Prácticas](#mejores-prácticas)
8. [Resolución de Problemas](#resolución-de-problemas)

## 🎯 Introducción al Sistema

Este sistema permite crear ejercicios de programación independientes usando **ramas de Git**. Cada ejercicio vive en su propia rama, manteniendo el código organizado y permitiendo que los estudiantes trabajen en ejercicios específicos sin interferencias.

### Ventajas del Sistema:
- ✅ **Ejercicios independientes** - Sin conflictos entre diferentes tests
- ✅ **Fácil distribución** - Los estudiantes solo clonan una vez
- ✅ **Versionado automático** - Control completo de versiones con Git
- ✅ **Escalable** - Agregar nuevos ejercicios es simple
- ✅ **Organizado** - Estructura clara y mantenible

## 🚀 Configuración Inicial

### Primer Uso del Sistema

```bash
# 1. Clonar el repositorio base
git clone <url-del-repositorio>
cd testing-con-ramas

# 2. Verificar la estructura
ls -la
git branch -a

# 3. Instalar dependencias para probar
npm install

# 4. Verificar que los tests funcionan
git checkout test/fizzbuzz
npm test
```

### Configuración del Repositorio Remoto

```bash
# Si es un repositorio nuevo
git remote add origin <url-del-repositorio>
git push -u origin main

# Subir todas las ramas de ejercicios
git push origin test/fizzbuzz
git push origin test/expressions
# ... otras ramas
```

## 📝 Crear Nuevos Ejercicios

### Proceso Paso a Paso

#### 1. Preparación
```bash
# Asegúrate de estar en la rama main limpia
git checkout main
git status  # Debe estar limpio
```

#### 2. Crear Nueva Rama
```bash
# Crear rama para el nuevo ejercicio
git checkout -b test/nombre_del_ejercicio

# Ejemplos:
git checkout -b test/bucles
git checkout -b test/arrays
git checkout -b test/clases
```

#### 3. Crear Estructura de Archivos
```bash
# Crear carpeta para el código del ejercicio
mkdir -p src/nombre_del_ejercicio

# Crear archivos principales
touch src/nombre_del_ejercicio/index.ts
touch test/nombre_del_ejercicio.test.ts
```

#### 4. Desarrollar el Ejercicio

**Archivo de Código (`src/ejercicio/index.ts`)**:
```typescript
/**
 * Título del Ejercicio
 * 
 * Descripción detallada del ejercicio:
 * - Qué debe hacer el estudiante
 * - Conceptos que debe aplicar
 * - Ejemplos de uso
 * 
 * Objetivos de aprendizaje:
 * - Objetivo 1
 * - Objetivo 2
 */

/**
 * Función principal del ejercicio
 * @param param1 - Descripción del parámetro
 * @param param2 - Descripción del parámetro
 * @returns Descripción del valor de retorno
 */
export function funcionPrincipal(param1: tipo, param2: tipo): tipoRetorno {
    // TODO: Implementar la lógica aquí
    // Pista: Puedes usar... (opcional)
    throw new Error("Función no implementada");
}

// Más funciones según sea necesario...
```

**Archivo de Tests (`test/ejercicio.test.ts`)**:
```typescript
import { funcionPrincipal } from '../src/ejercicio';

describe('Nombre del Ejercicio', () => {
    describe('funcionPrincipal', () => {
        test('debe manejar casos básicos', () => {
            expect(funcionPrincipal(input1, input2)).toBe(expectedOutput);
        });

        test('debe manejar casos edge', () => {
            // Valores límite, nulos, vacíos, etc.
        });

        test('debe manejar errores correctamente', () => {
            expect(() => funcionPrincipal(invalidInput)).toThrow();
        });
    });
});
```

#### 5. Probar el Ejercicio
```bash
# Instalar dependencias si no están instaladas
npm install

# Verificar que los tests fallan inicialmente (como debe ser)
npm test

# Los tests deben fallar con "Función no implementada"
```

#### 6. Commitear y Subir
```bash
# Agregar todos los archivos
git add .

# Commitear con mensaje descriptivo
git commit -m "Add ejercicio_nombre: descripción breve"

# Subir la nueva rama
git push origin test/nombre_del_ejercicio
```

## 🔧 Gestión de Ejercicios

### Ver Todos los Ejercicios
```bash
# Ver todas las ramas locales
git branch

# Ver todas las ramas (incluyendo remotas)
git branch -a

# Ver ejercicios con información adicional
git branch -v
```

### Modificar un Ejercicio Existente
```bash
# Cambiar a la rama del ejercicio
git checkout test/nombre_del_ejercicio

# Hacer modificaciones necesarias
# ... editar archivos ...

# Commitear cambios
git add .
git commit -m "Update ejercicio: descripción del cambio"
git push origin test/nombre_del_ejercicio
```

### Eliminar un Ejercicio
```bash
# Eliminar rama local
git branch -d test/nombre_del_ejercicio

# Eliminar rama remota
git push origin --delete test/nombre_del_ejercicio
```

## 📊 Evaluación de Estudiantes

### Revisar el Progreso de un Estudiante

#### Opción 1: Revisar Commits del Estudiante
```bash
# Ver el historial de commits del estudiante
git log --oneline --author="nombre_estudiante"

# Ver cambios específicos
git show commit_hash
```

#### Opción 2: Comparar con la Solución
```bash
# Crear una rama con la solución (opcional)
git checkout -b solution/nombre_del_ejercicio

# Implementar la solución correcta
# ... código ...

# Comparar con el trabajo del estudiante
git diff solution/nombre_del_ejercicio student_branch
```

### Crear Rúbricas de Evaluación

**Ejemplo de Rúbrica:**

| Criterio | Excelente (4) | Bueno (3) | Satisfactorio (2) | Necesita Mejora (1) |
|----------|---------------|-----------|-------------------|---------------------|
| **Funcionalidad** | Todos los tests pasan | 80%+ tests pasan | 60%+ tests pasan | <60% tests pasan |
| **Código Limpio** | Código muy legible | Código legible | Código aceptable | Código confuso |
| **Manejo de Errores** | Maneja todos los casos | Maneja casos principales | Manejo básico | Sin manejo de errores |
| **Eficiencia** | Solución óptima | Solución eficiente | Solución funcional | Solución ineficiente |

## 📋 Plantillas y Ejemplos

### Plantilla para Ejercicios Básicos

```typescript
// src/ejercicio/index.ts
/**
 * [TÍTULO DEL EJERCICIO]
 * 
 * Nivel: Principiante/Intermedio/Avanzado
 * Tiempo estimado: X minutos
 * 
 * Descripción:
 * [Descripción detallada del problema]
 * 
 * Ejemplo:
 * input: [ejemplo de entrada]
 * output: [ejemplo de salida]
 */

export function ejercicioFunction(param: tipo): tipoRetorno {
    // TODO: Implementar aquí
    throw new Error("Función no implementada");
}
```

### Plantilla para Tests

```typescript
// test/ejercicio.test.ts
import { ejercicioFunction } from '../src/ejercicio';

describe('[Nombre del Ejercicio]', () => {
    describe('ejercicioFunction', () => {
        // Tests de casos normales
        test('debe manejar casos típicos', () => {
            expect(ejercicioFunction(input)).toBe(expected);
        });

        // Tests de casos edge
        test('debe manejar casos límite', () => {
            expect(ejercicioFunction(edgeCase)).toBe(expected);
        });

        // Tests de manejo de errores
        test('debe manejar errores apropiadamente', () => {
            expect(() => ejercicioFunction(invalidInput)).toThrow();
        });
    });
});
```

## 🎯 Mejores Prácticas

### Para Crear Ejercicios Efectivos

1. **Progresión Gradual**
   - Comienza con conceptos simples
   - Aumenta gradualmente la complejidad
   - Cada ejercicio debe construir sobre el anterior

2. **Instrucciones Claras**
   - Usa comentarios descriptivos
   - Proporciona ejemplos de entrada/salida
   - Explica el objetivo de aprendizaje

3. **Tests Comprehensivos**
   - Incluye casos normales y edge cases
   - Prueba manejo de errores
   - Usa descripciones claras en los tests

4. **Estructura Consistente**
   - Mantén la misma estructura en todos los ejercicios
   - Usa convenciones de nombres consistentes
   - Documenta patrones comunes

### Para Organizar el Curso

1. **Secuencia Lógica**
   ```
   test/variables          # Conceptos básicos
   test/condicionales      # Control de flujo
   test/bucles            # Iteración
   test/funciones         # Modularización
   test/arrays            # Estructuras de datos
   test/objetos           # Programación orientada a objetos
   test/clases            # POO avanzada
   test/herencia          # Conceptos avanzados
   ```

2. **Dificultad Progresiva**
   - Principiante: 1-3 funciones simples
   - Intermedio: 3-5 funciones con lógica compleja
   - Avanzado: Múltiples clases/interfaces

## 🛠️ Resolución de Problemas

### Problemas Comunes

#### Los Tests No Se Ejecutan
```bash
# Verificar que Jest está configurado
cat package.json | grep jest

# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install

# Verificar configuración de TypeScript
npx tsc --noEmit
```

#### Conflictos de Merge
```bash
# Si hay conflictos entre ramas
git checkout main
git branch -D test/problema
git checkout -b test/problema  # Recrear la rama
```

#### Estudiantes No Pueden Acceder a una Rama
```bash
# Verificar que la rama está en el remoto
git ls-remote --heads origin

# Subir rama faltante
git push origin test/nombre_del_ejercicio
```

### Comandos de Mantenimiento

```bash
# Limpiar ramas locales obsoletas
git remote prune origin

# Ver estado de todas las ramas
git for-each-ref --format='%(refname:short) %(committerdate)' refs/heads

# Backup de todas las ramas
git bundle create backup.bundle --all
```

## 📈 Métricas y Seguimiento

### Estadísticas Útiles

```bash
# Número de ejercicios creados
git branch -r | grep "test/" | wc -l

# Actividad por ejercicio
git for-each-ref --format='%(refname:short) %(committerdate)' refs/remotes/origin/test

# Ver commits recientes en todos los ejercicios
git log --all --oneline --since="1 week ago" --grep="test/"
```

### Generar Reportes

```bash
# Crear reporte de ejercicios disponibles
echo "# Ejercicios Disponibles" > EJERCICIOS.md
git branch -r | grep "test/" | sed 's/origin\/test\//- /' >> EJERCICIOS.md
```

---

## 🎉 ¡Listo para Enseñar!

Con esta guía tienes todas las herramientas necesarias para:
- ✅ Crear ejercicios efectivos y organizados
- ✅ Gestionar múltiples ejercicios fácilmente
- ✅ Evaluar el progreso de los estudiantes
- ✅ Mantener el sistema actualizado y funcional

**¿Necesitas ayuda?** Revisa la sección de resolución de problemas o consulta la documentación de Jest y TypeScript para casos específicos.

---

*💡 Tip: Mantén siempre una copia de seguridad de las ramas principales y documenta cualquier cambio importante en el sistema.*
