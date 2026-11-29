import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Query } from '@shared/common/search/domains/query';
import { QueryDto } from '@shared/common/search/dtos/query.dto';
import { ResponsePaginate } from '@shared/common/types/response-paginate.type';
import { Base } from '../../domain/value-objects/base';
import { BaseDto } from './dtos/base.dto';

export abstract class BaseDtoMapperInterface<
  D extends Base,
  B extends BaseDto,
  CreateDto extends BaseDto,
  UpdateDto extends BaseDto,
  FindAndSearchDto extends BaseDto,
> {
  public abstract domainToDto(source: D): B;
  public abstract dtoToDomain(source: CreateDto | UpdateDto | FindAndSearchDto): D;
  public abstract domainsToDtos(source: D[]): B[];
  public abstract dtosToDomains(source: (CreateDto | UpdateDto | FindAndSearchDto)[]): D[];
  public abstract domainsToFindAndSearchDtos(source: D[]): FindAndSearchDto[];
  public abstract createDtoToDomain(source: CreateDto): D;
  public abstract updateDtoToDomain(source: UpdateDto): D;
  public abstract queryDtoToDomain(source: QueryDto<B>): Query<D>;
  public abstract domainToResponsePaginateDto(source: ResponsePaginate<D>): ResponsePaginate<B>;
}

// Placeholder registered by BaseModule; every feature module provides its own concrete mapper.
export class BaseDtoMapper implements BaseDtoMapperInterface<Base, BaseDto, BaseDto, BaseDto, BaseDto> {
  constructor(@InjectMapper() protected readonly classMapper: Mapper) {}

  public domainsToDtos(_source: Base[]): BaseDto[] {
    throw notImplemented('domainsToDtos');
  }

  public domainsToFindAndSearchDtos(_source: Base[]): BaseDto[] {
    throw notImplemented('domainsToFindAndSearchDtos');
  }

  public dtosToDomains(_source: BaseDto[]): Base[] {
    throw notImplemented('dtosToDomains');
  }

  public createDtoToDomain(_source: BaseDto): Base {
    throw notImplemented('createDtoToDomain');
  }

  public updateDtoToDomain(_source: BaseDto): Base {
    throw notImplemented('updateDtoToDomain');
  }

  public domainToDto(_source: Base): BaseDto {
    throw notImplemented('domainToDto');
  }

  public dtoToDomain(_source: BaseDto): Base {
    throw notImplemented('dtoToDomain');
  }

  public queryDtoToDomain(_source: QueryDto<BaseDto>): Query<Base> {
    throw notImplemented('queryDtoToDomain');
  }

  public domainToResponsePaginateDto(_source: ResponsePaginate<Base>): ResponsePaginate<BaseDto> {
    throw notImplemented('domainToResponsePaginateDto');
  }
}

function notImplemented(method: string): Error {
  return new Error(`BaseDtoMapper.${method} is a placeholder: provide a concrete mapper for this module.`);
}
