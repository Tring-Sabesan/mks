export function formatValidators(value: unknown): string {
  return String(value ?? "");
}

export function isValidatorsValid(value: unknown): boolean {
  return value !== null && value !== undefined && value !== "";
}
