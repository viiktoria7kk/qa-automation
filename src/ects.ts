export type EctsGrade = 'A' | 'B' | 'C' | 'D' | 'E' | 'FX' | 'F';

const SCALE: ReadonlyArray<{ from: number; grade: EctsGrade }> = [
  { from: 90, grade: 'A' },
  { from: 82, grade: 'B' },
  { from: 74, grade: 'C' },
  { from: 64, grade: 'D' },
  { from: 60, grade: 'E' },
  { from: 35, grade: 'FX' },
];

export function toEcts(score: number): EctsGrade {
  if (!Number.isFinite(score) || score < 0 || score > 100) {
    throw new Error('SCORE_OUT_OF_RANGE');
  }
  return SCALE.find(({ from }) => score >= from)?.grade ?? 'F';
}
