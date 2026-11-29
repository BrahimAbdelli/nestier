export function requiredEnv(name: string): string {
  const value: string | undefined = process.env[name];
  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}
