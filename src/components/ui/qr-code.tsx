import { useMemo } from 'react';
import Svg, { Rect } from 'react-native-svg';

import { palette } from '@/constants/theme';

const GRID = 25;

function buildMatrix(value: string): boolean[][] {
  let seed = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    seed ^= value.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }
  const random = () => {
    seed += 0x6d2b79f5;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const matrix: boolean[][] = Array.from({ length: GRID }, () => Array<boolean>(GRID).fill(false));
  const inFinder = (row: number, col: number) =>
    (row < 8 && col < 8) || (row < 8 && col >= GRID - 8) || (row >= GRID - 8 && col < 8);

  for (let row = 0; row < GRID; row += 1) {
    for (let col = 0; col < GRID; col += 1) {
      if (inFinder(row, col)) continue;
      if (row === 6 || col === 6) {
        matrix[row][col] = (row + col) % 2 === 0;
        continue;
      }
      matrix[row][col] = random() < 0.46;
    }
  }

  const drawFinder = (row0: number, col0: number) => {
    for (let row = 0; row < 7; row += 1) {
      for (let col = 0; col < 7; col += 1) {
        const edge = row === 0 || row === 6 || col === 0 || col === 6;
        const core = row >= 2 && row <= 4 && col >= 2 && col <= 4;
        matrix[row0 + row][col0 + col] = edge || core;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, GRID - 7);
  drawFinder(GRID - 7, 0);

  return matrix;
}

type QrCodeProps = {
  value: string;
  size?: number;
  color?: string;
};

/** QR dekoratif yang deterministik dari sebuah string. Hanya untuk simulasi demo. */
export function QrCode({ value, size = 200, color = palette.ink }: QrCodeProps) {
  const matrix = useMemo(() => buildMatrix(value), [value]);

  return (
    <Svg width={size} height={size} viewBox={`0 0 ${GRID} ${GRID}`}>
      {matrix.map((row, rowIndex) =>
        row.map((filled, colIndex) =>
          filled ? (
            <Rect key={`${rowIndex}-${colIndex}`} x={colIndex} y={rowIndex} width={1} height={1} fill={color} />
          ) : null,
        ),
      )}
    </Svg>
  );
}
