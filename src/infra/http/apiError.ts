export type ApiError =
  | { kind: 'network'; message: string }
  | { kind: 'timeout'; message: string }
  | { kind: 'http'; status: number; message: string; data?: unknown }
  | { kind: 'unknown'; message: string };
