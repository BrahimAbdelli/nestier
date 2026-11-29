import { IsDefined, IsString, Matches } from 'class-validator';

export type MailjetApiVersion = `v${number}` | `v${number}.${number}`;

export class ConfigMailjetModel {
  @IsDefined()
  @IsString()
  mail: string;

  @IsDefined()
  @IsString()
  apiKey: string;

  @IsDefined()
  @IsString()
  secretKey: string;

  @IsDefined()
  @IsString()
  @Matches(/^v\d+(\.\d+)?$/, { message: '$property must look like v3 or v3.1' })
  version: MailjetApiVersion;

  @IsDefined()
  @IsString()
  companyName: string;
}
