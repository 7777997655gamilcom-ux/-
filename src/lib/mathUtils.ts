/**
 * Mathematical utility functions ported from C++ to TypeScript.
 */

// ============================ // الأساسيات // ============================

export const add = (a: number, b: number): number => a + b;
export const subtract = (a: number, b: number): number => a - b;
export const multiply = (a: number, b: number): number => a * b;
export const divide = (a: number, b: number): number => {
  if (b === 0) return NaN;
  return a / b;
};

// ============================ // المثلثيات // ============================

export const sinDeg = (x: number): number => Math.sin((x * Math.PI) / 180.0);
export const cosDeg = (x: number): number => Math.cos((x * Math.PI) / 180.0);
export const tanDeg = (x: number): number => Math.tan((x * Math.PI) / 180.0);
export const cotDeg = (x: number): number => 1 / Math.tan((x * Math.PI) / 180.0);
export const secDeg = (x: number): number => 1 / Math.cos((x * Math.PI) / 180.0);
export const cscDeg = (x: number): number => 1 / Math.sin((x * Math.PI) / 180.0);

// ============================ // الجذور والأسس // ============================

export const square = (x: number): number => Math.pow(x, 2);
export const cube = (x: number): number => Math.pow(x, 3);
export const squareRoot = (x: number): number => Math.sqrt(x);
export const cubeRoot = (x: number): number => Math.cbrt(x);
export const power = (base: number, exponent: number): number => Math.pow(base, exponent);

// ============================ // اللوغاريتمات // ============================

export const log10Calc = (x: number): number => Math.log10(x);
export const naturalLog = (x: number): number => Math.log(x);

// ============================ // القيمة المطلقة والتقريب // ============================

export const absoluteValue = (x: number): number => Math.abs(x);
export const floorValue = (x: number): number => Math.floor(x);
export const ceilValue = (x: number): number => Math.ceil(x);
export const roundValue = (x: number): number => Math.round(x);

// ============================ // المضروب // ============================

export const factorial = (n: number): number => {
  if (n < 0) return -1;
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
};

// ============================ // العدد الأولي // ============================

export const isPrime = (n: number): boolean => {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
};

// ============================ // فيبوناتشي // ============================

export const getFibonacci = (n: number): number[] => {
  let a = 0;
  let b = 1;
  const series: number[] = [];
  for (let i = 0; i < n; i++) {
    series.push(a);
    let temp = a + b;
    a = b;
    b = temp;
  }
  return series;
};

// ============================ // الإحصاء // ============================

export const average = (arr: number[]): number => {
  if (arr.length === 0) return 0;
  const sum = arr.reduce((acc, val) => acc + val, 0);
  return sum / arr.length;
};

export const maxValue = (arr: number[]): number => Math.max(...arr);
export const minValue = (arr: number[]): number => Math.min(...arr);

// ============================ // النسبة المئوية // ============================

export const percentage = (value: number, total: number): number => (value / total) * 100;

// ============================ // التحويلات // ============================

export const degToRad = (deg: number): number => (deg * Math.PI) / 180.0;
export const radToDeg = (rad: number): number => (rad * 180.0) / Math.PI;

// ============================ // القاسم والمضاعف // ============================

export const gcd = (a: number, b: number): number => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
};

export const lcm = (a: number, b: number): number => {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / gcd(a, b);
};

// ============================ // المعادلة التربيعية // ============================

export const solveQuadratic = (a: number, b: number, c: number): { x1: number; x2: number } | string => {
  const d = b * b - 4 * a * c;
  if (d < 0) return "No real solutions (لا توجد حلول حقيقية)";
  const x1 = (-b + Math.sqrt(d)) / (2 * a);
  const x2 = (-b - Math.sqrt(d)) / (2 * a);
  return { x1, x2 };
};
