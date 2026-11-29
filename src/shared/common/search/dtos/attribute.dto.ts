import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsEnum, Matches } from 'class-validator';
import { IsSearchValue } from '../../validators/is-search-value.validator';
import { ComparatorEnum } from '../enums/comparator.enum';

const FIELD_PATH_PATTERN: RegExp = /^[A-Za-z_]\w*(\.\w+)*$/;

export class AttributeDto {
  @ApiProperty({ example: 'name' })
  @IsString()
  @Matches(FIELD_PATH_PATTERN, { message: '$property must be a field name' })
  @AutoMap()
  key: string;

  @ApiProperty()
  @IsOptional()
  @IsEnum(ComparatorEnum)
  @AutoMap()
  comparator: ComparatorEnum;

  @ApiProperty({ type: String, example: 'Phone' })
  @IsOptional()
  @IsSearchValue()
  @AutoMap()
  value: unknown;
}
