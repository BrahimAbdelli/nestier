import { ObjectId } from 'mongodb';

export interface AuthTokenPayload {
  id: string;
  username: string;
  email: string;
  roles?: string[];
}

export interface ResetPasswordTokenPayload {
  email: string;
  username: string;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function isResetPasswordTokenPayload(value: unknown): value is ResetPasswordTokenPayload {
  return isObject(value) && typeof value.email === 'string' && typeof value.username === 'string';
}

export function isAuthTokenPayload(value: unknown): value is AuthTokenPayload {
  return (
    isResetPasswordTokenPayload(value) &&
    isObject(value) &&
    typeof value.id === 'string' &&
    ObjectId.isValid(value.id) &&
    (value.roles === undefined ||
      (Array.isArray(value.roles) && value.roles.every((role: unknown) => typeof role === 'string')))
  );
}
