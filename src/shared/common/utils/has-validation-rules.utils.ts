import { Type } from '@nestjs/common';
import { getMetadataStorage } from 'class-validator';

export function hasValidationRules(metatype: Type<unknown>): boolean {
  return getMetadataStorage().getTargetValidationMetadatas(metatype, '', true, false).length > 0;
}
