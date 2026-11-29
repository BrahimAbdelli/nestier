import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Base } from '../../../domain/value-objects/base';
import { BaseEntity } from '../../persistence/typeorm/base.entity';

export abstract class BaseEntityMapperInterface<E extends BaseEntity, D extends Base> {
  public abstract domainToPersistence(source: D): E;
  public abstract persistenceToDomain(source: E): D;
  public abstract domainsToPersistences(source: D[]): E[];
  public abstract persistencesToDomains(source: E[]): D[];
}

// Placeholder registered by BaseModule; every feature module provides its own concrete mapper.
export class BaseEntityMapper implements BaseEntityMapperInterface<BaseEntity, Base> {
  constructor(@InjectMapper() protected readonly classMapper: Mapper) {}

  public domainToPersistence(_source: Base): BaseEntity {
    throw notImplemented('domainToPersistence');
  }

  public persistenceToDomain(_source: BaseEntity): Base {
    throw notImplemented('persistenceToDomain');
  }

  public domainsToPersistences(_source: Base[]): BaseEntity[] {
    throw notImplemented('domainsToPersistences');
  }

  public persistencesToDomains(_source: BaseEntity[]): Base[] {
    throw notImplemented('persistencesToDomains');
  }
}

function notImplemented(method: string): Error {
  return new Error(`BaseEntityMapper.${method} is a placeholder: provide a concrete mapper for this module.`);
}
