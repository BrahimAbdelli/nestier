import { FindOptionsWhere, ObjectLiteral } from 'typeorm';

export type TestRecord = ObjectLiteral;
export type TestCriteria = FindOptionsWhere<ObjectLiteral>;

export interface DatabaseTestInterface {
  // Collection operations
  clearCollection(collectionName: string): Promise<void>;
  backupCollection(collectionName: string): Promise<void>;
  restoreCollection(collectionName: string): Promise<void>;

  // Data operations
  insertData(collectionName: string, data: TestRecord[]): Promise<void>;
  deleteData(collectionName: string, criteria: TestCriteria): Promise<void>;
  getData(collectionName: string, criteria?: TestCriteria): Promise<TestRecord[]>;

  // Batch operations
  batchInsert(collectionName: string, data: TestRecord[], batchSize?: number): Promise<void>;
  batchDelete(collectionName: string, criteria: TestCriteria, batchSize?: number): Promise<void>;
}
