

### 1. Configuración del proyecto base en la rama principal (`main`)

La rama `main` servirá como el esqueleto del proyecto. Es el punto de partida que los estudiantes clonarán. Su objetivo es tener la configuración y la estructura de carpetas mínima, sin la solución de ningún test.

**Contenido de la rama `main`:**

* **`package.json` y `tsconfig.json`**: Estos archivos son esenciales para la configuración de las dependencias de Node.js y la compilación de TypeScript.
* **Carpetas del proyecto:**
    * `src/`: Aquí se almacenarán las subcarpetas con el código base para cada test. Por ejemplo: `src/test_1`, `src/test_2`, etc.
    * `test/`: Esta carpeta contendrá el archivo de configuración global para las pruebas.
        * `setup.ts`: Este archivo es fundamental para configurar el entorno de pruebas, como Jest o Mocha, y se aplicará a todos los tests.

    .gitignore
---

### 2. Creación de una rama por cada test

Cada prueba individual se desarrollará en su propia rama, partiendo de la rama `main`. Esto asegura que cada test sea independiente y no mezcle archivos ni soluciones con otros.

**Flujo de trabajo para un nuevo test:**

1.  Asegúrate de estar en la rama `main`: `git checkout main`.
2.  Crea una nueva rama para tu test, usando un nombre descriptivo: `git checkout -b test/nombre_del_test`. Por ejemplo, `git checkout -b test/fizzbuzz`.
3.  Dentro de la carpeta `src/`, crea una nueva subcarpeta específica para este test, como `src/fizzbuzz`.
4.  Agrega los archivos del test que el estudiante debe completar. Por ejemplo, `src/fizzbuzz/index.ts`.
5.  Crea los archivos de prueba correspondientes en la carpeta `test/`, como `test/fizzbuzz.test.ts`, que contendrán las validaciones que el estudiante debe pasar.
6.  Comitea los cambios y sube la rama al repositorio remoto.
7.  Usaremos jest para las pruebas.

---

### 3. Instrucciones para los estudiantes

Para que los estudiantes puedan utilizar el sistema, deben seguir estos pasos sencillos:

1.  **Clonar el repositorio:** `git clone https://github.com/tu-usuario/tu-repositorio.git`
2.  **Ver las ramas disponibles:** `git branch -a`
3.  **Seleccionar la rama del test que desean realizar:** `git checkout test/nombre_del_test`
4.  **Instalar las dependencias:** `npm install`
5.  **Resolver el test y ejecutar las pruebas:** `npm run test`

Este sistema es muy escalable y fácil de mantener. Cada test tiene su propio espacio de trabajo, y la rama principal se mantiene limpia y ordenada como un *template* para futuros tests.

### 4. Instrucciones para el profesor

Para que el profesor pueda crear un nuevo test, debe seguir estos pasos:
1.  **Clonar el repositorio:** `git clone https://github.com/tu-usuario/tu-repositorio.git`

2.  **Recuperar la rama main:** `git checkout main`
3.  **Crear una nueva rama:** `git checkout -b test/nombre_del_test`
4.  **Crear la carpeta del test:** `mkdir src/nombre_del_test`
5.  **Crear el archivo de configuración del test:** `touch test/setup.ts`
6.  **Crear el archivo de prueba:** `touch test/nombre_del_test.test.ts`
7.  **Comitear los cambios:** `git commit -m "Añadir test de nombre_del_test"`
8.  **Subir la rama al repositorio remoto:** `git push origin test/nombre_del_test`

### 5. Lista de tests

Para cada uno crear la rama correspondiente y añadir el test.

5.1. Expresiones aritmeticas / logicas / relacionales
5.2. Bucles
5.3. Funciones
5.4. Arrays
5.5. Objetos
5.6. Clases
5.7. Herencia
5.8. Polimorfismo
5.9. Excepciones


