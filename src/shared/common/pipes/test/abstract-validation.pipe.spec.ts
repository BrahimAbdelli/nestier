import { ValidationPipeOptions } from '@nestjs/common';
import { IsNotEmpty, IsString } from 'class-validator';
import { ObjectId } from 'mongodb';
import { AbstractValidationPipe } from '../abstract-validation.pipe';

class BodyDto {
  @IsNotEmpty()
  @IsString()
  name: string;
}

class QueryDto {
  @IsNotEmpty()
  @IsString()
  filter: string;
}

class ParamDto {
  @IsNotEmpty()
  @IsString()
  id: string;
}

describe('AbstractValidationPipe', () => {
  const options: ValidationPipeOptions = {
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  };

  describe('transform', () => {
    it('should apply correct DTO based on metadata type', async () => {
      const pipe: AbstractValidationPipe = new AbstractValidationPipe(options, {
        body: BodyDto,
        query: QueryDto,
        param: ParamDto,
      });

      const bodyResult: unknown = await pipe.transform(
        { name: 'test' },
        { type: 'body', metatype: undefined, data: '' }
      );
      const queryResult: unknown = await pipe.transform(
        { filter: 'active' },
        { type: 'query', metatype: undefined, data: '' }
      );
      const paramResult: unknown = await pipe.transform(
        { id: '123' },
        { type: 'param', metatype: undefined, data: '' }
      );

      expect(bodyResult).toEqual({ name: 'test' });
      expect(queryResult).toEqual({ filter: 'active' });
      expect(paramResult).toEqual({ id: '123' });
    });

    it('should validate against mapped DTO', async () => {
      const pipe: AbstractValidationPipe = new AbstractValidationPipe(options, { body: BodyDto });

      await expect(pipe.transform({ name: '' }, { type: 'body', metatype: undefined, data: '' })).rejects.toThrow();
    });

    it('should fall back to parent validation when no target type mapped', async () => {
      const pipe: AbstractValidationPipe = new AbstractValidationPipe(options, { body: BodyDto });

      const result: unknown = await pipe.transform({ filter: 'test' }, { type: 'query', metatype: QueryDto, data: '' });

      expect(result).toEqual({ filter: 'test' });
    });

    it('should reject non-whitelisted fields', async () => {
      const pipe: AbstractValidationPipe = new AbstractValidationPipe(options, { body: BodyDto });

      await expect(
        pipe.transform({ name: 'test', extra: 'field' }, { type: 'body', metatype: undefined, data: '' })
      ).rejects.toThrow();
    });

    it('should work with partial configuration', async () => {
      const pipe: AbstractValidationPipe = new AbstractValidationPipe(options, { body: BodyDto });

      const bodyResult: unknown = await pipe.transform(
        { name: 'test' },
        { type: 'body', metatype: undefined, data: '' }
      );
      expect(bodyResult).toEqual({ name: 'test' });

      const queryResult: unknown = await pipe.transform(
        { filter: 'test' },
        { type: 'query', metatype: QueryDto, data: '' }
      );
      expect(queryResult).toEqual({ filter: 'test' });
    });

    it('should leave a param typed with a rule-less class (ObjectId) to its own pipe', async () => {
      const pipe: AbstractValidationPipe = new AbstractValidationPipe(options, { body: BodyDto });
      const routeParams: object = { id: '645ead8b586d13a6932d46dd' };

      const result: unknown = await pipe.transform(routeParams, { type: 'param', metatype: ObjectId, data: '' });

      expect(result).toBe(routeParams);
    });

    it('should still convert primitive params when transform is enabled', async () => {
      const pipe: AbstractValidationPipe = new AbstractValidationPipe(options, { body: BodyDto });

      const result: unknown = await pipe.transform('25', { type: 'query', metatype: Number, data: 'take' });

      expect(result).toBe(25);
    });
  });
});
