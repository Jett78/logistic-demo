import { IsString, IsOptional, IsBoolean, IsNumber, IsEnum, MaxLength, MinLength, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum CoverageAreaType {
  DOMESTIC = 'DOMESTIC',
  INTERNATIONAL = 'INTERNATIONAL',
}

export class CreateCoverageAreaDto {
  @ApiProperty({ example: 'Kathmandu Valley' })
  @IsString()
  @MinLength(2)
  @MaxLength(255)
  name: string;

  @ApiPropertyOptional({ example: 'kathmandu-valley' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  slug?: string;

  @ApiPropertyOptional({ enum: CoverageAreaType, default: CoverageAreaType.DOMESTIC })
  @IsOptional()
  @IsEnum(CoverageAreaType)
  type?: CoverageAreaType;

  @ApiPropertyOptional({ example: 'Bagmati Province' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  region?: string;

  @ApiPropertyOptional({ example: 'coverage/kathmandu.jpg' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  imageKey?: string;

  @ApiPropertyOptional({ example: 'Same day' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  transitTime?: string;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  deliveryDays?: number;

  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  codAvailable?: boolean;

  @ApiPropertyOptional({ example: 'Full coverage across all valley municipalities.' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  sortOrder?: number;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
