export function normalizePath(path: string): string {
  const trimmed = path.trim();
  if (!trimmed) {
    throw new Error('Expected a non-empty URL path.');
  }
  return trimmed.startsWith('/') ? trimmed : '/' + trimmed;
}
