export function formatCn(value: unknown): string {
  return String(value ?? "");
}

export function isCnValid(value: unknown): boolean {
  return value !== null && value !== undefined && value !== "";
}
