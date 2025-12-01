import chroma from 'chroma-js';
import { Color } from '../models/color.interface';

export const generateRandomColor = (): string => {
  return chroma.random().hex();
};

export const createColorObject = (hex?: string): Color => {
  return {
    id: crypto.randomUUID(),
    hex: hex || generateRandomColor(),
    isLocked: false,
  };
};

export const generateRandomPalette = (currentColors: Color[]): Color[] => {
  return currentColors.map(color => {
    return color.isLocked ? color : createColorObject();
  });
};