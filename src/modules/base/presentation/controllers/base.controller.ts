import { ObjectId } from 'mongodb';
import { Body, Delete, Get, Inject, Param, Patch, Post, Put, Query, Type, UsePipes } from '@nestjs/common';
import { ApiBody, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { AbstractValidationPipe } from '@shared/common/pipes';
import { ValidateObjectIdPipe } from '@shared/common/pipes/validate-object-id.pipe';
import { SearchResponse } from '@shared/common/search/domains/search-response';
import { QueryDto } from '@shared/common/search/dtos/query.dto';
import { SearchResponseDto } from '@shared/common/search/dtos/search-response.dto';
import { ResponsePaginate } from '@shared/common/types/response-paginate.type';
import { ResponsePaginateDto } from '@shared/common/types/response-paginate.type.dto';
import { BaseServiceInterface } from '../../application/ports/base-service.interface';
import { Base } from '../../domain/value-objects/base';
import { BaseDtoMapperInterface } from '../../presentation/dtos/base-dto-mapper.interface';
import { BaseDto } from '../../presentation/dtos/dtos/base.dto';
import { BaseControllerInterface } from './base-controller.interface';

export function BaseController<
  D extends Base,
  B extends BaseDto,
  CreateDtoType extends BaseDto,
  UpdateDtoType extends BaseDto,
  FindAndSearchDto extends BaseDto,
>(
  CreateDto: Type<CreateDtoType>,
  UpdateDto: Type<UpdateDtoType>
): Type<BaseControllerInterface<D, B, CreateDtoType, UpdateDtoType, FindAndSearchDto>> {
  const createPipe: AbstractValidationPipe = new AbstractValidationPipe(
    { whitelist: true, transform: true },
    { body: CreateDto }
  );
  const updatePipe: AbstractValidationPipe = new AbstractValidationPipe(
    { whitelist: true, transform: true },
    { body: UpdateDto }
  );

  class GenericsController<
    D extends Base,
    B extends BaseDto,
    CreateDtoType extends BaseDto,
    UpdateDtoType extends BaseDto,
    FindAndSearchDto extends BaseDto,
  > implements BaseControllerInterface<D, B, CreateDtoType, UpdateDtoType, FindAndSearchDto> {
    protected readonly mapper: BaseDtoMapperInterface<D, B, CreateDtoType, UpdateDtoType, FindAndSearchDto>;

    constructor(
      @Inject(BaseServiceInterface) private readonly service: BaseServiceInterface<D>,
      mapper: BaseDtoMapperInterface<D, B, CreateDtoType, UpdateDtoType, FindAndSearchDto>
    ) {
      this.mapper = mapper;
    }

    @Get()
    public async findAll(): Promise<FindAndSearchDto[]> {
      const domains: D[] = await this.service.findAll();
      return this.mapper.domainsToFindAndSearchDtos(domains);
    }

    @Get('paginate')
    @ApiQuery({ allowEmptyValue: true, name: 'take' })
    @ApiQuery({ allowEmptyValue: true, name: 'skip' })
    @ApiResponse({ description: 'returns results of pagination' })
    public async paginate(@Query('take') take: number, @Query('skip') skip: number): Promise<ResponsePaginateDto<B>> {
      const response: ResponsePaginate<D> = await this.service.paginate(+take, +skip);
      return this.mapper.domainToResponsePaginateDto(response);
    }

    @Get('find/:id')
    @ApiQuery({
      name: '_id',
      type: 'string',
      allowEmptyValue: false,
      description: 'used to update an object inside our database',
      required: true,
    })
    public async findOne(@Param(new ValidateObjectIdPipe('')) id: ObjectId): Promise<B> {
      const domain: D = await this.service.findOneById(id.toHexString());
      return this.mapper.domainToDto(domain);
    }

    @Post()
    @UsePipes(createPipe)
    @ApiBody({ type: [CreateDto], required: true, description: 'used to create an object inside our database' })
    @ApiResponse({ description: 'returns the created entity' })
    public async create(@Body() dto: CreateDtoType): Promise<void> {
      const domain: D = this.mapper.createDtoToDomain(dto);
      await this.service.create(domain);
    }

    @Put(':id')
    @UsePipes(updatePipe)
    @ApiBody({ type: [UpdateDto] })
    @ApiQuery({
      name: '_id',
      type: 'string',
      allowEmptyValue: false,
      description: 'used to update an object inside our database',
      required: true,
    })
    public async update(@Param(new ValidateObjectIdPipe('')) id: ObjectId, @Body() dto: UpdateDtoType): Promise<B> {
      const domain: D = this.mapper.updateDtoToDomain(dto);
      domain._id = id;
      const updatedDomain: D = await this.service.update(domain);
      return this.mapper.domainToDto(updatedDomain);
    }

    @Patch('archive/:id')
    @ApiQuery({
      name: '_id',
      type: 'string',
      allowEmptyValue: false,
      description: 'used to archive an object inside our database',
      required: true,
    })
    public async archive(@Param(new ValidateObjectIdPipe('')) id: ObjectId): Promise<void> {
      await this.service.softDelete(id.toHexString(), true);
    }

    @Patch('unarchive/:id')
    @ApiQuery({
      name: '_id',
      type: 'string',
      allowEmptyValue: false,
      description: 'used to unarchive an object inside our database',
      required: true,
    })
    public async unarchive(@Param(new ValidateObjectIdPipe('')) id: ObjectId): Promise<void> {
      await this.service.softDelete(id.toHexString(), false);
    }

    @Delete(':id')
    @ApiQuery({
      name: '_id',
      type: 'string',
      allowEmptyValue: false,
      description: 'used to delete an object inside our database',
      required: true,
    })
    public delete(@Param(new ValidateObjectIdPipe('')) id: ObjectId): Promise<void> {
      return this.service.delete(id.toHexString());
    }

    @Delete()
    @ApiQuery({
      description: 'This api clears the collections',
    })
    public clear(): Promise<void> {
      return this.service.clear();
    }

    @Get('search')
    @ApiBody({
      type: [QueryDto],
      description: 'This api returns results after querying from the database',
      required: true,
      examples: {
        searchExample: {
          summary: 'Search with multiple criteria',
          description: 'Example of a search query with filters, sorting, and pagination',
          value: {
            take: 5,
            skip: 0,
            attributes: [
              {
                key: 'name',
                value: 'p',
                comparator: 'LIKE',
              },
              {
                key: 'isDeleted',
                value: false,
                comparator: 'EQUALS',
              },
            ],
            orders: {
              name: 'ASC',
              price: 'DESC',
            },
            type: 'AND',
            isPaginable: false,
          },
        },
      },
    })
    public async search(@Body() queryDto: QueryDto<B>): Promise<SearchResponseDto<B>> {
      const queryDomain = this.mapper.queryDtoToDomain(queryDto);
      const searchResult: SearchResponse<D> = await this.service.search(queryDomain);
      return this.mapper.domainToResponsePaginateDto(searchResult);
    }
  }
  return GenericsController;
}
