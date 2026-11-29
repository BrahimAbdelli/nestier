export interface TestDataGeneratorInterface<T> {
  // Product generation
  generateProduct(overrides?: Partial<T>): T;
  generateProducts(count: number, overrides?: Partial<T>): T[];

  // Data cleanup
  cleanupGeneratedData(): void;
}
