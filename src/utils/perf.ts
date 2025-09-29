export interface ListItem {
  id: number;
  value: number;
}

export function trivialCalc(n: number): number {
  return n * 2;
}

export function heavyCalc(n: number, work: number = 5_000_000): number {
  let result = n;
  for (let i = 0; i < work; i++) {
    result = (result * 1.1) % 1000;
  }
  return Math.floor(result);
}

export function randomList(size: number): ListItem[] {
  return Array.from({ length: size }, (_, index) => ({
    id: index,
    value: Math.random() * 1000,
  }));
}

export function expensiveFilter(
  list: ListItem[],
  threshold: number,
  work: number = 1_000_000
): ListItem[] {
  let dummy = 0;
  for (let i = 0; i < work; i++) {
    dummy += Math.random();
  }
  
  return list.filter(item => item.value > threshold);
}
