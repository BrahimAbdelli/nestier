import { OrderDirection } from '@shared/common/search/enums/order.enum';

export class FindAndCountCriteria {
  public take?: number;

  public skip?: number;

  public order?: Record<string, OrderDirection>;

  public onlyNotDeleted?: boolean;

  public attributes?: FindAndCountAttribute[];

  public comparisonType?: string;
}

export class FindAndCountAttribute {
  public key: string;

  public value: unknown;

  public comparator: string;
}
