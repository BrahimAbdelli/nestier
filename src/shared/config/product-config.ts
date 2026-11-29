import { ConfigProductModel } from './models/config-product.model';
import { requiredEnv } from './required-env';

export function productConfig(): ConfigProductModel {
  return {
    restrictedWords: requiredEnv('RESTRICTED_WORDS')
      .split(',')
      .map((word: string) => word.trim().toLowerCase())
      .filter((word: string) => word.length > 0),
  };
}
