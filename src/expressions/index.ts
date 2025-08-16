/**
 * Ejercicio de Expresiones Aritméticas, Lógicas y Relacionales
 * 
 * Instrucciones:
 * Implementa las siguientes funciones que evalúan diferentes tipos de expresiones:
 * 1. Expresiones aritméticas básicas
 * 2. Operaciones relacionales (comparación)
 * 3. Operaciones lógicas (AND, OR, NOT)
 * 4. Evaluación de expresiones complejas
 */

/**
 * Evalúa una expresión aritmética simple
 * @param a - Primer operando
 * @param operator - Operador (+, -, *, /, %, **)
 * @param b - Segundo operando
 * @returns Resultado de la operación
 */
export function evaluateArithmetic(a: number, operator: string, b: number): number {
    // TODO: Implementar la evaluación aritmética
    // Soportar: +, -, *, /, %, ** (potencia)
    // Manejar división por cero
    throw new Error("Función no implementada");
}

/**
 * Evalúa una expresión relacional
 * @param a - Primer valor
 * @param operator - Operador relacional (>, <, >=, <=, ==, !=)
 * @param b - Segundo valor
 * @returns Resultado booleano de la comparación
 */
export function evaluateRelational(a: number, operator: string, b: number): boolean {
    // TODO: Implementar la evaluación relacional
    // Soportar: >, <, >=, <=, ==, !=
    throw new Error("Función no implementada");
}

/**
 * Evalúa una expresión lógica
 * @param a - Primer valor booleano
 * @param operator - Operador lógico (&&, ||)
 * @param b - Segundo valor booleano
 * @returns Resultado de la operación lógica
 */
export function evaluateLogical(a: boolean, operator: string, b: boolean): boolean {
    // TODO: Implementar la evaluación lógica
    // Soportar: && (AND), || (OR)
    throw new Error("Función no implementada");
}

/**
 * Aplica el operador NOT lógico
 * @param value - Valor booleano
 * @returns Negación del valor
 */
export function logicalNot(value: boolean): boolean {
    // TODO: Implementar la negación lógica
    throw new Error("Función no implementada");
}

/**
 * Evalúa si un número está en un rango dado
 * @param value - Valor a evaluar
 * @param min - Valor mínimo (inclusivo)
 * @param max - Valor máximo (inclusivo)
 * @returns true si el valor está en el rango, false en caso contrario
 */
export function isInRange(value: number, min: number, max: number): boolean {
    // TODO: Implementar la verificación de rango
    throw new Error("Función no implementada");
}

/**
 * Calcula el máximo común divisor de dos números
 * @param a - Primer número
 * @param b - Segundo número
 * @returns MCD de a y b
 */
export function gcd(a: number, b: number): number {
    // TODO: Implementar el algoritmo de Euclides
    // Manejar números negativos y cero
    throw new Error("Función no implementada");
}

/**
 * Determina si un año es bisiesto
 * @param year - Año a evaluar
 * @returns true si es bisiesto, false en caso contrario
 */
export function isLeapYear(year: number): boolean {
    // TODO: Implementar la lógica del año bisiesto
    // Un año es bisiesto si:
    // - Es divisible por 4 Y
    // - (No es divisible por 100 O es divisible por 400)
    throw new Error("Función no implementada");
}
