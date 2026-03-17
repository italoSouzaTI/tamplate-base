export function assertNever(x: never, message = 'Unexpected case'): never {
  throw new Error(`${message}: ${String(x)}`);
}
