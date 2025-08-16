/**
 * Tests para el ejercicio de Expresiones
 */

import { 
    evaluateArithmetic, 
    evaluateRelational, 
    evaluateLogical, 
    logicalNot, 
    isInRange, 
    gcd, 
    isLeapYear 
} from '../src/expressions';

describe('Expresiones Aritméticas, Lógicas y Relacionales', () => {
    describe('evaluateArithmetic - Operaciones aritméticas', () => {
        test('debe realizar suma correctamente', () => {
            expect(evaluateArithmetic(5, '+', 3)).toBe(8);
            expect(evaluateArithmetic(-2, '+', 7)).toBe(5);
            expect(evaluateArithmetic(0, '+', 0)).toBe(0);
        });

        test('debe realizar resta correctamente', () => {
            expect(evaluateArithmetic(10, '-', 4)).toBe(6);
            expect(evaluateArithmetic(3, '-', 8)).toBe(-5);
            expect(evaluateArithmetic(0, '-', 5)).toBe(-5);
        });

        test('debe realizar multiplicación correctamente', () => {
            expect(evaluateArithmetic(4, '*', 6)).toBe(24);
            expect(evaluateArithmetic(-3, '*', 4)).toBe(-12);
            expect(evaluateArithmetic(0, '*', 100)).toBe(0);
        });

        test('debe realizar división correctamente', () => {
            expect(evaluateArithmetic(15, '/', 3)).toBe(5);
            expect(evaluateArithmetic(7, '/', 2)).toBe(3.5);
            expect(evaluateArithmetic(-10, '/', 2)).toBe(-5);
        });

        test('debe manejar división por cero', () => {
            expect(evaluateArithmetic(5, '/', 0)).toBe(Infinity);
            expect(evaluateArithmetic(-5, '/', 0)).toBe(-Infinity);
        });

        test('debe realizar módulo correctamente', () => {
            expect(evaluateArithmetic(10, '%', 3)).toBe(1);
            expect(evaluateArithmetic(15, '%', 4)).toBe(3);
            expect(evaluateArithmetic(8, '%', 2)).toBe(0);
        });

        test('debe realizar potencia correctamente', () => {
            expect(evaluateArithmetic(2, '**', 3)).toBe(8);
            expect(evaluateArithmetic(5, '**', 2)).toBe(25);
            expect(evaluateArithmetic(3, '**', 0)).toBe(1);
        });
    });

    describe('evaluateRelational - Operaciones relacionales', () => {
        test('debe evaluar mayor que correctamente', () => {
            expect(evaluateRelational(5, '>', 3)).toBe(true);
            expect(evaluateRelational(2, '>', 7)).toBe(false);
            expect(evaluateRelational(4, '>', 4)).toBe(false);
        });

        test('debe evaluar menor que correctamente', () => {
            expect(evaluateRelational(3, '<', 5)).toBe(true);
            expect(evaluateRelational(7, '<', 2)).toBe(false);
            expect(evaluateRelational(4, '<', 4)).toBe(false);
        });

        test('debe evaluar mayor o igual correctamente', () => {
            expect(evaluateRelational(5, '>=', 3)).toBe(true);
            expect(evaluateRelational(4, '>=', 4)).toBe(true);
            expect(evaluateRelational(2, '>=', 7)).toBe(false);
        });

        test('debe evaluar menor o igual correctamente', () => {
            expect(evaluateRelational(3, '<=', 5)).toBe(true);
            expect(evaluateRelational(4, '<=', 4)).toBe(true);
            expect(evaluateRelational(7, '<=', 2)).toBe(false);
        });

        test('debe evaluar igualdad correctamente', () => {
            expect(evaluateRelational(5, '==', 5)).toBe(true);
            expect(evaluateRelational(3, '==', 7)).toBe(false);
            expect(evaluateRelational(0, '==', 0)).toBe(true);
        });

        test('debe evaluar desigualdad correctamente', () => {
            expect(evaluateRelational(5, '!=', 3)).toBe(true);
            expect(evaluateRelational(4, '!=', 4)).toBe(false);
            expect(evaluateRelational(-1, '!=', 1)).toBe(true);
        });
    });

    describe('evaluateLogical - Operaciones lógicas', () => {
        test('debe evaluar AND lógico correctamente', () => {
            expect(evaluateLogical(true, '&&', true)).toBe(true);
            expect(evaluateLogical(true, '&&', false)).toBe(false);
            expect(evaluateLogical(false, '&&', true)).toBe(false);
            expect(evaluateLogical(false, '&&', false)).toBe(false);
        });

        test('debe evaluar OR lógico correctamente', () => {
            expect(evaluateLogical(true, '||', true)).toBe(true);
            expect(evaluateLogical(true, '||', false)).toBe(true);
            expect(evaluateLogical(false, '||', true)).toBe(true);
            expect(evaluateLogical(false, '||', false)).toBe(false);
        });
    });

    describe('logicalNot - Negación lógica', () => {
        test('debe negar valores correctamente', () => {
            expect(logicalNot(true)).toBe(false);
            expect(logicalNot(false)).toBe(true);
        });
    });

    describe('isInRange - Verificación de rango', () => {
        test('debe verificar si un número está en rango', () => {
            expect(isInRange(5, 1, 10)).toBe(true);
            expect(isInRange(1, 1, 10)).toBe(true);
            expect(isInRange(10, 1, 10)).toBe(true);
            expect(isInRange(0, 1, 10)).toBe(false);
            expect(isInRange(11, 1, 10)).toBe(false);
        });

        test('debe manejar rangos negativos', () => {
            expect(isInRange(-5, -10, 0)).toBe(true);
            expect(isInRange(-15, -10, 0)).toBe(false);
            expect(isInRange(5, -10, 0)).toBe(false);
        });
    });

    describe('gcd - Máximo común divisor', () => {
        test('debe calcular MCD correctamente', () => {
            expect(gcd(12, 8)).toBe(4);
            expect(gcd(15, 25)).toBe(5);
            expect(gcd(17, 13)).toBe(1);
            expect(gcd(100, 50)).toBe(50);
        });

        test('debe manejar números negativos', () => {
            expect(gcd(-12, 8)).toBe(4);
            expect(gcd(12, -8)).toBe(4);
            expect(gcd(-12, -8)).toBe(4);
        });

        test('debe manejar cero', () => {
            expect(gcd(5, 0)).toBe(5);
            expect(gcd(0, 7)).toBe(7);
            expect(gcd(0, 0)).toBe(0);
        });
    });

    describe('isLeapYear - Año bisiesto', () => {
        test('debe identificar años bisiestos divisibles por 4', () => {
            expect(isLeapYear(2020)).toBe(true);
            expect(isLeapYear(2024)).toBe(true);
            expect(isLeapYear(2004)).toBe(true);
        });

        test('debe identificar años no bisiestos', () => {
            expect(isLeapYear(2021)).toBe(false);
            expect(isLeapYear(2022)).toBe(false);
            expect(isLeapYear(2023)).toBe(false);
        });

        test('debe manejar años divisibles por 100 pero no por 400', () => {
            expect(isLeapYear(1900)).toBe(false);
            expect(isLeapYear(1800)).toBe(false);
            expect(isLeapYear(2100)).toBe(false);
        });

        test('debe manejar años divisibles por 400', () => {
            expect(isLeapYear(2000)).toBe(true);
            expect(isLeapYear(1600)).toBe(true);
            expect(isLeapYear(2400)).toBe(true);
        });
    });
});
