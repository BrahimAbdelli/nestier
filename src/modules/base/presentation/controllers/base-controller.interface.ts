import { ObjectId } from 'mongodb';
import { QueryDto } from '@shared/common/search/dtos/query.dto';
import { SearchResponseDto } from '@shared/common/search/dtos/search-response.dto';
import { ResponsePaginate } from '@shared/common/types/response-paginate.type';
import { Base } from '../../domain/value-objects/base';
import { BaseDto } from '../dtos/dtos/base.dto';

export interface BaseControllerInterface<_D extends Base, B extends BaseDto, CreateDto, UpdateDto, FindAndSearchDto> {
  findAll(): Promise<FindAndSearchDto[]>;
  paginate(take: number, skip: number): Promise<ResponsePaginate<B>>;
  create(createDto: CreateDto): Promise<void>;
  update(id: ObjectId, updateDto: UpdateDto): Promise<B>;
  findOne(id: ObjectId): Promise<B>;
  archive(id: ObjectId): Promise<void>;
  unarchive(id: ObjectId): Promise<void>;
  delete(id: ObjectId): Promise<void>;
  clear(): Promise<void>;
  search(query: QueryDto<B>): Promise<SearchResponseDto<B>>;
}
