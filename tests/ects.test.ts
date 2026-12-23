import { describe, it, expect } from 'vitest';
import { toEcts } from '../src/ects';

describe('toEcts', () => {
  it('переводить відмінний результат в оцінку A', () => {
    // Arrange
    const score = 95;

    // Act
    const grade = toEcts(score);

    // Assert
    expect(grade).toBe('A');
  });

  it('переводить задовільний результат в оцінку D', () => {
    expect(toEcts(70)).toBe('D');
  });

  it.each([
    [100, 'A'],
    [90, 'A'],
    [89, 'B'],
    [82, 'B'],
    [81, 'C'],
    [74, 'C'],
    [73, 'D'],
    [64, 'D'],
    [63, 'E'],
    [60, 'E'],
    [59, 'FX'],
    [35, 'FX'],
    [34, 'F'],
    [0, 'F'],
  ])('на межі діапазону %i балів дають оцінку %s', (score, expected) => {
    expect(toEcts(score)).toBe(expected);
  });

  it.each([-1, 101, NaN, Infinity])(
    'відхиляє значення поза шкалою: %s',
    (score) => {
      expect(() => toEcts(score)).toThrow('SCORE_OUT_OF_RANGE');
    },
  );
});
