import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate, ValidationError } from 'class-validator';
import { hasValidationRules } from '../utils/has-validation-rules.utils';
import { throwError } from '../utils/throw-error.utils';

type ValidationErrorMap = Record<string, string>;

@Injectable()
export class ValidationPipe implements PipeTransform<unknown, Promise<unknown>> {
  async transform(value: unknown, metadata: ArgumentMetadata): Promise<unknown> {
    if (metadata.type === 'body' && !value) {
      throw new BadRequestException('No data submitted');
    }

    const { metatype } = metadata;

    // Parameters typed with a class without rules (e.g. an ObjectId built by a param pipe) are left to their own pipe.
    if (!metatype || !hasValidationRules(metatype)) {
      return value;
    }

    const transformedObject: object = plainToInstance(metatype, value);
    const validationErrors: ValidationError[] = await validate(transformedObject, {
      whitelist: true,
      forbidNonWhitelisted: true,
    });

    if (validationErrors.length > 0) {
      const errorMap: ValidationErrorMap = this.buildErrorMap(validationErrors);
      throwError(errorMap, 'Input data validation failed');
    }

    return value;
  }

  private buildErrorMap(validationErrors: ValidationError[]): ValidationErrorMap {
    const errorMap: ValidationErrorMap = {};

    for (const validationError of validationErrors) {
      const propertyPath: string = this.resolvePropertyPath(validationError);
      const constraints: Record<string, string> = this.resolveConstraints(validationError);

      for (const [constraintKey, constraintMessage] of Object.entries(constraints)) {
        errorMap[propertyPath + constraintKey] = String(constraintMessage);
      }
    }

    return errorMap;
  }

  private resolvePropertyPath(validationError: ValidationError): string {
    let propertyPath: string = validationError.property;
    let currentError: ValidationError = validationError;

    while (currentError.constraints === undefined) {
      const child: ValidationError | undefined = currentError.children?.[0];
      if (!child) {
        break;
      }
      propertyPath += currentError.property;
      currentError = child;
    }

    return propertyPath;
  }

  private resolveConstraints(validationError: ValidationError): Record<string, string> {
    let currentError: ValidationError = validationError;

    while (currentError.constraints === undefined) {
      const child: ValidationError | undefined = currentError.children?.[0];
      if (!child) {
        return {};
      }
      currentError = child;
    }

    return currentError.constraints;
  }
}
