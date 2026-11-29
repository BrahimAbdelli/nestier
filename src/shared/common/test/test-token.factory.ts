import { ConfigService } from '@nestjs/config';
import { ConfigAuthModel, JwtExpiresIn } from '@shared/config/models/config-auth.model';
import * as jwt from 'jsonwebtoken';

export function signTestToken(configService: ConfigService, payload: object, expiresIn?: JwtExpiresIn): string {
  const authConfig: ConfigAuthModel = configService.getOrThrow<ConfigAuthModel>('auth');
  return jwt.sign(payload, authConfig.secret, { expiresIn: expiresIn ?? authConfig.tokenExpiration });
}
