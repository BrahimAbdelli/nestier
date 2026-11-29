import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsObject,
  IsOptional,
  Min,
  ValidateNested,
} from 'class-validator';
import { EntityFieldsNames } from '../../types/entity-fields-names.type';
import { AttributeDto } from './attribute.dto';
import { ComparisonTypeEnum } from '../enums/comparison.enum';
import { ORDER_DIRECTIONS, OrderDirection } from '../enums/order.enum';

export class QueryDto<T> {
  @ApiProperty()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AttributeDto)
  @ArrayMinSize(1)
  @IsNotEmpty()
  @AutoMap()
  attributes: AttributeDto[];

  @ApiProperty()
  @IsOptional()
  @IsInt()
  @Min(0)
  @AutoMap()
  take: number;

  @ApiProperty()
  @IsOptional()
  @IsInt()
  @Min(0)
  @AutoMap()
  skip: number;

  @ApiProperty()
  @IsOptional()
  @IsEnum(ComparisonTypeEnum)
  @AutoMap()
  type: ComparisonTypeEnum;

  @ApiProperty()
  @IsOptional()
  @IsObject()
  @AutoMap()
  orders: {
    [P in EntityFieldsNames<T>]?: OrderDirection;
  };

  @ApiProperty()
  @IsOptional()
  @IsBoolean()
  @AutoMap()
  isPaginable: boolean;

  @IsIn(ORDER_DIRECTIONS, { each: true })
  get enumValidation(): OrderDirection[] {
    return this.orders ? Object.values(this.orders) : [];
  }
}
