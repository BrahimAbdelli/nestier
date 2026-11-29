import { ConfigMailjetModel, MailjetApiVersion } from './models/config-mailjet.model';
import { requiredEnv } from './required-env';

export function mailJetConfig(): ConfigMailjetModel {
  return {
    mail: requiredEnv('MAILJET_EMAIL'),
    apiKey: requiredEnv('MAILJET_API_KEY'),
    secretKey: requiredEnv('MAILJET_SECRET_KEY'),
    // Version format is enforced by ConfigMailjetModel validation.
    version: requiredEnv('MAILJET_VERSION') as MailjetApiVersion,
    companyName: requiredEnv('MAILJET_COMPANY_NAME'),
  };
}
