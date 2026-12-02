import { test, expect } from 'vitest';
import { add } from './calculator';

test('positive numbers', () => {
    expect(add(7, 5)).toBe(12);
});

test('different numbers', () => {
    expect(add(10, 20)).toBe(30);
});

test('negative numbers', () => {
    expect(add(-5, -3)).toBe(-8);
});

test('zero', () => {
    expect(add(0, 5)).toBe(5);
});

test('correct result', () => {
    expect(add(7, 5) === 12).toBe(true);
});

test('incorrect result', () => {
    expect(add(7, 5) === 13).toBe(false);
});