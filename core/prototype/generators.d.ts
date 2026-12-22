// Types for the carried-over prototype generators (generators.js stays untouched).
export interface ProtoQuestion {
  prompt: string;      // HTML
  figure: string;      // HTML/SVG
  options: string[];   // HTML/SVG, one per choice
  layout: 'row' | 'list' | 'column';
  answer: number;      // 0-based index into options
  explain: string;     // HTML
}
export interface ProtoRng {
  f(): number;
  int(a: number, b: number): number;
  pick<T>(a: T[]): T;
  shuffle<T>(a: T[]): T[];
}
export interface ProtoSection {
  id: 'aper' | 'view' | 'angle' | 'paper' | 'cubes' | 'spatial';
  name: string;
  short: string;
  rule: string;
  gen(r: ProtoRng): ProtoQuestion;
}
export const SECTIONS: ProtoSection[];
export function buildSet(sec: ProtoSection, setNo: number, n: number): ProtoQuestion[];
export function RNG(seed: number): ProtoRng;
export function hashStr(s: string): number;
