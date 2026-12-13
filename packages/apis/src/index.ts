import { add, formatTime } from "@ls/utils";
export function getTimestamp(): string {
  return formatTime(Date.now());
}
export function sum(a: number, b: number): number {
  return add(a, b);
}
