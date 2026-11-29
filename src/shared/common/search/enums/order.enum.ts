export enum OrderEnum {
  ASC = 'ASC',
  DESC = 'DESC',
}

export type OrderDirection = OrderEnum.ASC | OrderEnum.DESC | 1 | -1;

export const ORDER_DIRECTIONS: OrderDirection[] = [OrderEnum.ASC, OrderEnum.DESC, 1, -1];
