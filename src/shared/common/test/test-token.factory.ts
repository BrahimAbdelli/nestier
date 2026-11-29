import { ConfigService } from '@nestjs/config';
import { ConfigAuthModel } from '@shared/config/models/config-auth.model';
import * as jwt from 'jsonwebtoken';

export function signTestToken(configService: ConfigService, payload: object, expiresIn?: string): string {
  const authConfig: ConfigAuthModel = configService.get<ConfigAuthModel>('auth');
  return jwt.sign(payload, authConfig.secret, { expiresIn: expiresIn ?? authConfig.tokenExpiration });
}
