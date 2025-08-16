# Guía para Estudiantes 🎓

## ¿Cómo usar este sistema de tests?

Este repositorio contiene múltiples ejercicios de programación organizados en **ramas separadas**. Cada rama representa un ejercicio diferente que puedes resolver de forma independiente.

## 🚀 Primeros Pasos

### 1. Clonar el Repositorio
```bash
git clone <url-del-repositorio>
cd testing-con-ramas
```

### 2. Ver Ejercicios Disponibles
```bash
# Ver todas las ramas (ejercicios) disponibles
git branch -a
```

### 3. Seleccionar un Ejercicio
```bash
# Cambiar a la rama del ejercicio que quieres resolver
git checkout test/nombre_del_ejercicio

# Por ejemplo:
git checkout test/fizzbuzz
git checkout test/expressions
```

### 4. Instalar Dependencias
```bash
npm install
```

### 5. Resolver el Ejercicio
- Abre el archivo en `src/nombre_del_ejercicio/index.ts`
- Lee las instrucciones en los comentarios
- Implementa las funciones requeridas
- Reemplaza los `throw new Error("Función no implementada")` con tu código

### 6. Ejecutar Tests
```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch (se ejecutan automáticamente al guardar)
npm run test:watch

# Ejecutar solo un test específico
npm test -- --testNamePattern="nombre_del_test"
```

## 📋 Ejercicios Disponibles

### 🎯 test/fizzbuzz
**Nivel**: Principiante  
**Conceptos**: Condicionales, operadores módulo  
**Descripción**: Implementa el clásico juego FizzBuzz

### 🧮 test/expressions
**Nivel**: Principiante-Intermedio  
**Conceptos**: Operadores aritméticos, lógicos y relacionales  
**Descripción**: Evalúa diferentes tipos de expresiones matemáticas

### 🔄 test/loops
**Nivel**: Intermedio  
**Conceptos**: Bucles for, while, algoritmos iterativos  
**Descripción**: Implementa algoritmos usando diferentes tipos de bucles

### 📦 test/functions
**Nivel**: Intermedio  
**Conceptos**: Funciones de orden superior, callbacks  
**Descripción**: Trabaja con funciones avanzadas y programación funcional

### 📊 test/arrays
**Nivel**: Intermedio  
**Conceptos**: Manipulación de arrays, algoritmos de ordenamiento  
**Descripción**: Operaciones avanzadas con arrays

### 🏗️ test/objects
**Nivel**: Intermedio  
**Conceptos**: Objetos, propiedades, métodos  
**Descripción**: Manipulación y transformación de objetos

### 🎭 test/classes
**Nivel**: Intermedio-Avanzado  
**Conceptos**: Clases, encapsulación, métodos  
**Descripción**: Programación orientada a objetos básica

### 🧬 test/inheritance
**Nivel**: Avanzado  
**Conceptos**: Herencia, super, polimorfismo  
**Descripción**: Herencia en programación orientada a objetos

### 🔀 test/polymorphism
**Nivel**: Avanzado  
**Conceptos**: Interfaces, polimorfismo, abstracción  
**Descripción**: Implementación de polimorfismo con interfaces

### ⚠️ test/exceptions
**Nivel**: Avanzado  
**Conceptos**: Manejo de errores, try-catch, excepciones personalizadas  
**Descripción**: Manejo robusto de errores y excepciones

## 💡 Consejos para Resolver los Ejercicios

### ✅ Buenas Prácticas
- **Lee cuidadosamente** las instrucciones en los comentarios
- **Ejecuta los tests frecuentemente** para ver tu progreso
- **Implementa una función a la vez** - no intentes hacerlo todo de una vez
- **Usa nombres descriptivos** para variables y funciones
- **Maneja casos edge** - valores nulos, vacíos, negativos, etc.

### 🔍 Interpretando los Resultados de Tests

#### ✅ Test Exitoso
```
✓ debe retornar "Fizz" para números divisibles por 3 (2 ms)
```

#### ❌ Test Fallido
```
✗ debe retornar "Fizz" para números divisibles por 3 (5 ms)
  Expected: "Fizz"
  Received: "Función no implementada"
```

#### 📊 Resumen de Tests
```
Tests:       2 failed, 8 passed, 10 total
```

### 🛠️ Comandos Útiles

```bash
# Ver el estado de tu código
git status

# Ver diferencias en tus cambios
git diff

# Volver a la rama principal
git checkout main

# Ver todas las ramas disponibles
git branch -a

# Limpiar la terminal
clear

# Salir del modo watch de tests
Ctrl + C
```

## 🆘 Resolución de Problemas Comunes

### Error: "Cannot find module"
```bash
# Asegúrate de haber instalado las dependencias
npm install
```

### Error: "Command not found: npm"
```bash
# Instala Node.js desde https://nodejs.org/
```

### Tests no se ejecutan
```bash
# Verifica que estés en la rama correcta
git branch

# Verifica que el archivo de test exista
ls test/
```

### Quiero cambiar de ejercicio
```bash
# Guarda tus cambios (opcional)
git add .
git commit -m "Mi progreso en ejercicio X"

# Cambia al ejercicio que quieras
git checkout test/otro_ejercicio
```

## 🎉 ¡Éxito!

Cuando todos tus tests pasen, verás algo como:
```
✓ All tests passed! (10/10)

Test Suites: 1 passed, 1 total
Tests:       10 passed, 10 total
```

¡Felicitaciones! Has completado el ejercicio. Ahora puedes:
1. Cambiar a otro ejercicio: `git checkout test/otro_ejercicio`
2. Revisar tu código para mejorarlo
3. Explorar casos adicionales

---

**¿Necesitas ayuda?** Pregunta a tu instructor o compañeros de clase. ¡La programación se aprende mejor en comunidad! 🤝
