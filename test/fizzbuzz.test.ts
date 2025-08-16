/**
 * Tests para el ejercicio FizzBuzz
 */

import { fizzBuzz, fizzBuzzRange } from '../src/fizzbuzz';

describe('FizzBuzz', () => {
    describe('fizzBuzz - función individual', () => {
        test('debe retornar "Fizz" para números divisibles por 3', () => {
            expect(fizzBuzz(3)).toBe('Fizz');
            expect(fizzBuzz(6)).toBe('Fizz');
            expect(fizzBuzz(9)).toBe('Fizz');
            expect(fizzBuzz(12)).toBe('Fizz');
        });

        test('debe retornar "Buzz" para números divisibles por 5', () => {
            expect(fizzBuzz(5)).toBe('Buzz');
            expect(fizzBuzz(10)).toBe('Buzz');
            expect(fizzBuzz(20)).toBe('Buzz');
            expect(fizzBuzz(25)).toBe('Buzz');
        });

        test('debe retornar "FizzBuzz" para números divisibles por 3 y 5', () => {
            expect(fizzBuzz(15)).toBe('FizzBuzz');
            expect(fizzBuzz(30)).toBe('FizzBuzz');
            expect(fizzBuzz(45)).toBe('FizzBuzz');
            expect(fizzBuzz(60)).toBe('FizzBuzz');
        });

        test('debe retornar el número como string para otros números', () => {
            expect(fizzBuzz(1)).toBe('1');
            expect(fizzBuzz(2)).toBe('2');
            expect(fizzBuzz(4)).toBe('4');
            expect(fizzBuzz(7)).toBe('7');
            expect(fizzBuzz(8)).toBe('8');
        });

        test('debe manejar números negativos correctamente', () => {
            expect(fizzBuzz(-3)).toBe('Fizz');
            expect(fizzBuzz(-5)).toBe('Buzz');
            expect(fizzBuzz(-15)).toBe('FizzBuzz');
            expect(fizzBuzz(-1)).toBe('-1');
        });

        test('debe manejar el cero correctamente', () => {
            expect(fizzBuzz(0)).toBe('FizzBuzz'); // 0 es divisible por cualquier número
        });
    });

    describe('fizzBuzzRange - función de rango', () => {
        test('debe retornar array correcto para rango 1-5', () => {
            const result = fizzBuzzRange(1, 5);
            expect(result).toEqual(['1', '2', 'Fizz', '4', 'Buzz']);
        });

        test('debe retornar array correcto para rango 10-20', () => {
            const result = fizzBuzzRange(10, 20);
            expect(result).toEqual([
                'Buzz', '11', 'Fizz', '13', '14', 
                'FizzBuzz', '16', '17', 'Fizz', '19', 'Buzz'
            ]);
        });

        test('debe manejar rango de un solo número', () => {
            expect(fizzBuzzRange(15, 15)).toEqual(['FizzBuzz']);
            expect(fizzBuzzRange(7, 7)).toEqual(['7']);
        });

        test('debe retornar array vacío para rango inválido', () => {
            expect(fizzBuzzRange(5, 3)).toEqual([]);
            expect(fizzBuzzRange(10, 5)).toEqual([]);
        });

        test('debe manejar rangos negativos', () => {
            const result = fizzBuzzRange(-5, -1);
            expect(result).toEqual(['Buzz', '-4', 'Fizz', '-2', '-1']);
        });

        test('debe manejar rangos que incluyan cero', () => {
            const result = fizzBuzzRange(-2, 2);
            expect(result).toEqual(['-2', '-1', 'FizzBuzz', '1', '2']);
        });
    });
});
