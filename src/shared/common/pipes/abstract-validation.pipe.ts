import { ArgumentMetadata, Injectable, Paramtype, Type, ValidationPipe, ValidationPipeOptions } from '@nestjs/common';
import { hasValidationRules } from '../utils/has-validation-rules.utils';

type TargetTypes = Partial<Record<Paramtype, Type>>;

const PRIMITIVE_TYPES: Type<unknown>[] = [String, Boolean, Number, Array, Object];

@Injectable()
export class AbstractValidationPipe extends ValidationPipe {
  constructor(
    options: ValidationPipeOptions,
    private readonly targetTypes: TargetTypes
  ) {
    super(options);
  }

  public transform(value: unknown, metadata: ArgumentMetadata): Promise<unknown> {
    const targetType: Type | undefined = this.targetTypes[metadata.type];
    if (!targetType) {
      return super.transform(value, metadata);
    }
    return super.transform(value, { ...metadata, metatype: targetType });
  }

  // Rule-less classes (e.g. an ObjectId built by a param pipe) are left to their own pipe.
  protected toValidate(metadata: ArgumentMetadata): boolean {
    const { metatype } = metadata;
    if (metatype && !PRIMITIVE_TYPES.includes(metatype) && !hasValidationRules(metatype)) {
      return false;
    }
    return super.toValidate(metadata);
  }
}
