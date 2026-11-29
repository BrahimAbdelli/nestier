const MONGO_NAMESPACE_NOT_FOUND: number = 26;

export function isNamespaceNotFoundError(error: unknown): error is Error & { code: number } {
  return (
    error instanceof Error &&
    (error.name === 'MongoError' || error.name === 'MongoServerError') &&
    (error as Error & { code?: number }).code === MONGO_NAMESPACE_NOT_FOUND
  );
}
