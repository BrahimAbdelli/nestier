import { ConfigAuthModel, JwtExpiresIn } from './models/config-auth.model';
import { requiredEnv } from './required-env';

export function authConfig(): ConfigAuthModel {
  return {
    secret: requiredEnv('SECRET'),
    // Duration format is enforced by ConfigAuthModel validation.
    resetPasswordExpiration: requiredEnv('RESET_PASSWORD_EXPIRATION') as JwtExpiresIn,
    resetPasswordUrl: requiredEnv('RESET_PASSWORD_URL'),
    tokenExpiration: requiredEnv('TOKEN_EXPIRATION') as JwtExpiresIn,
    supportEmail: requiredEnv('SUPPORT_EMAIL'),
  };
}
