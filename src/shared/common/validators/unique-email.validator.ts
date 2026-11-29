import { InjectRepository } from '@nestjs/typeorm';
import {
  ValidationArguments,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  registerDecorator,
} from 'class-validator';
import { DataSource, EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { UserEntity } from '../../../modules/user/infrastructure/entities/user.entity';
import { isFieldUnique } from '../utils/is-field-unique.utils';

@ValidatorConstraint({ async: true })
export class UniqueConstraint implements ValidatorConstraintInterface {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly dataSource: DataSource
  ) {}
  async validate(value: unknown, args: ValidationArguments): Promise<boolean> {
    const [entityClass, property] = args.constraints as [EntityTarget<ObjectLiteral>, string];
    const candidate: Partial<UserEntity> = args.object as Partial<UserEntity>;
    await isFieldUnique(this.userRepository, { username: candidate.username });
    await isFieldUnique(this.userRepository, { email: candidate.email });
    const repository: Repository<ObjectLiteral> = this.dataSource.getRepository(entityClass);
    const count: number = await repository.count({ [property]: value });
    return count === 0;
  }
}

export function Unique(
  entityClass: EntityTarget<ObjectLiteral>,
  property: string,
  validationOptions?: ValidationOptions
): PropertyDecorator {
  return function (object: object, propertyName: string | symbol): void {
    registerDecorator({
      name: 'unique',
      target: object.constructor,
      propertyName: String(propertyName),
      constraints: [entityClass, property],
      options: validationOptions,
      validator: UniqueConstraint,
    });
  };
}
