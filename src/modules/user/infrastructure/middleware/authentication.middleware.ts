import { Injectable, NestMiddleware } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { IGetUserAuthInfoRequest } from '../../domain/value-objects/user-request.interface';
import { isAuthTokenPayload } from '../../domain/value-objects/auth-token-payload';
import { NextFunction, Response } from 'express';
import * as jwt from 'jsonwebtoken';
import { ObjectId } from 'mongodb';
import { ConfigAuthModel } from '@shared/config/models/config-auth.model';
import { Logger } from '@shared/common/logger/logger.service';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  private readonly authConfig: ConfigAuthModel;

  constructor(
    private readonly configService: ConfigService,
    private readonly logger: Logger
  ) {
    this.authConfig = configService.getOrThrow<ConfigAuthModel>('auth');
  }

  public use(req: IGetUserAuthInfoRequest, res: Response, next: NextFunction): void {
    const token: string | undefined = req.headers.authorization?.replace('Bearer ', '');
    if (!token) {
      this.logger.warn('Authentication failed: No token provided');
      res.status(401).json({ message: 'No token provided' });
      return;
    }
    let payload: string | jwt.JwtPayload;
    try {
      payload = jwt.verify(token, this.authConfig.secret);
    } catch (error: unknown) {
      this.logger.error('Invalid token', { error });
      res.status(401).json({ message: 'Invalid token' });
      return;
    }
    if (!isAuthTokenPayload(payload)) {
      this.logger.warn('Authentication failed: Malformed token payload');
      res.status(401).json({ message: 'Invalid token' });
      return;
    }
    req.user = {
      _id: new ObjectId(payload.id),
      username: payload.username,
      email: payload.email,
      roles: payload.roles ?? [],
    };
    next();
  }
}
