import { IsDefined, IsString, Matches } from 'class-validator';
import { SignOptions } from 'jsonwebtoken';

export type JwtExpiresIn = Exclude<SignOptions['expiresIn'], number | undefined>;

// Same grammar as the `ms` package that jsonwebtoken uses to read string durations.
const DURATION_PATTERN: RegExp =
  /^-?(?:\d+)?\.?\d+ *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i;
const DURATION_MESSAGE: string = '$property must be a duration such as 1h, 30m or 7d';

export class ConfigAuthModel {
  @IsDefined()
  @IsString()
  secret: string;

  @IsDefined()
  @IsString()
  @Matches(DURATION_PATTERN, { message: DURATION_MESSAGE })
  resetPasswordExpiration: JwtExpiresIn;

  @IsDefined()
  @IsString()
  resetPasswordUrl: string;

  @IsDefined()
  @IsString()
  @Matches(DURATION_PATTERN, { message: DURATION_MESSAGE })
  tokenExpiration: JwtExpiresIn;

  @IsDefined()
  @IsString()
  supportEmail: string;
}
