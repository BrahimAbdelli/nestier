import { ValidateBy, ValidationOptions } from 'class-validator';

export function isSearchValue(value: unknown): boolean {
  return value === null || ['string', 'number', 'boolean'].includes(typeof value);
}

export function IsSearchValue(validationOptions?: ValidationOptions): PropertyDecorator {
  return ValidateBy(
    {
      name: 'isSearchValue',
      validator: {
        validate: (value: unknown): boolean => isSearchValue(value),
        defaultMessage: (): string => '$property must be a string, a number, a boolean or null',
      },
    },
    validationOptions
  );
}
