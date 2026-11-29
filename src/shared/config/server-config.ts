import { ConfigServerModel } from './models/config-server.model';
import { requiredEnv } from './required-env';

export function serverConfig(): ConfigServerModel {
  return {
    port: Number(requiredEnv('SERVER_PORT')),
    hostname: requiredEnv('SERVER_HOST'),
  };
}
