import { AutoMap } from '@automapper/classes';
import { Type } from 'class-transformer';
import { IsEnum, IsIn, ValidateNested } from 'class-validator';
import { EntityFieldsNames } from '../../types/entity-fields-names.type';
import { ComparisonTypeEnum } from '../enums/comparison.enum';
import { ORDER_DIRECTIONS, OrderDirection } from '../enums/order.enum';
import { Attribute } from './attribute';

export class Query<D> {
  @ValidateNested({ each: true })
  @Type(() => Attribute)
  @AutoMap()
  attributes: Attribute[];

  @AutoMap()
  take: number;

  @AutoMap()
  skip: number;

  @IsEnum(ComparisonTypeEnum)
  @AutoMap()
  type: ComparisonTypeEnum;

  @AutoMap()
  orders: {
    [P in EntityFieldsNames<D>]?: OrderDirection;
  };

  @AutoMap()
  isPaginable: boolean;

  @IsIn(ORDER_DIRECTIONS, { each: true })
  get enumValidation(): OrderDirection[] {
    return this.orders ? Object.values(this.orders) : [];
  }
}
