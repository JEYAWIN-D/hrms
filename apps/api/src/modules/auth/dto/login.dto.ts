import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'admin@dasatech.com' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'P@ssword123!' })
  @IsNotEmpty()
  @MinLength(8)
  password!: string;

  @ApiProperty({ example: 'DASA-GLOBAL' })
  @IsNotEmpty()
  tenantCode!: string;
}
