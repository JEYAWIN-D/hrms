import { IsEmail, IsNotEmpty, MinLength, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterTenantDto {
  @ApiProperty({ example: 'Dasa Tech Global' })
  @IsNotEmpty()
  tenantName!: string;

  @ApiProperty({ example: 'dasaglobal' })
  @IsNotEmpty()
  @Matches(/^[a-z0-9-]+$/)
  subdomain!: string;

  @ApiProperty({ example: 'Prakash' })
  @IsNotEmpty()
  adminFirstName!: string;

  @ApiProperty({ example: 'Kumar' })
  @IsNotEmpty()
  adminLastName!: string;

  @ApiProperty({ example: 'admin@dasatech.com' })
  @IsEmail()
  adminEmail!: string;

  @ApiProperty({ example: 'P@ssword123!' })
  @IsNotEmpty()
  @MinLength(8)
  password!: string;

  @ApiProperty({ example: 'Dasa Tech India Pvt Ltd' })
  @IsNotEmpty()
  companyName!: string;
}
