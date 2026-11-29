import { ConfigDatabaseModel } from './models/config-database.model';
import { requiredEnv } from './required-env';

export function databaseConfig(getEntities: () => unknown[]): ConfigDatabaseModel {
  return {
    type: 'mongodb',
    url: requiredEnv('MONGO_URL'),
    entities: getEntities(),
    synchronize: false,
    cache: true,
  };
}
