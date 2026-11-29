import { Injectable, PipeTransform } from '@nestjs/common';
import { ObjectId } from 'mongodb';
import { throwError } from '../utils/throw-error.utils';

export type RouteParams = { id?: string };

@Injectable()
export class ValidateObjectIdPipe implements PipeTransform<RouteParams, ObjectId> {
  constructor(private readonly entityName: string) {}

  public transform(params: RouteParams): ObjectId {
    if (!params?.id) throwError({ [this.entityName ? this.entityName : `${'Entity'}`]: 'Not found' }, 'No ID provided');

    if (!ObjectId.isValid(params.id))
      throwError({ [this.entityName ? this.entityName : `${'Entity'}`]: 'Not found' }, 'Check passed ID');
    return new ObjectId(String(params.id));
  }
}
