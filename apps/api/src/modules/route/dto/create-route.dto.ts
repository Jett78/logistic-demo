import {
  IsString, IsOptional, IsBoolean, IsNumber, IsEnum, IsUUID, IsArray,
  MaxLength, MinLength, Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum RouteMode {
  ROAD = 'ROAD',
  AIR = 'AIR',
  SEA = 'SEA',
  COURIER = 'COURIER',
  MULTIMODAL = 'MULTIMODAL',
}

export enum RouteStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  EXPIRED = 'expired',
  CLOSED = 'closed',
}

export class CreateRouteDto {
  @ApiProperty({ example: 'Kathmandu to Pokhara Overnight Cargo' })
  @IsString()
  @MinLength(3)
  @MaxLength(500)
  title: string;

  @ApiPropertyOptional({ example: 'kathmandu-to-pokhara-overnight-cargo' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  slug?: string;

  @ApiProperty({ example: 'a1b2c3d4-0000-0000-0000-000000000000' })
  @IsUUID()
  originId: string;

  @ApiProperty({ example: 'a1b2c3d4-0000-0000-0000-000000000000' })
  @IsUUID()
  destinationId: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  categoryId?: string;

  @ApiPropertyOptional({ enum: RouteMode, default: RouteMode.ROAD })
  @IsOptional()
  @IsEnum(RouteMode)
  mode?: RouteMode;

  @ApiPropertyOptional({ example: 'Overnight (12-18 hrs)' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  transitTime?: string;

  @ApiPropertyOptional({ example: 85 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  startingPricePerKg?: number;

  @ApiPropertyOptional({ example: 350 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  minCharge?: number;

  @ApiPropertyOptional({ example: 'NPR', default: 'NPR' })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  currency?: string;

  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  codAvailable?: boolean;

  @ApiPropertyOptional({ example: 'Daily overnight cargo service from Kathmandu to Pokhara.' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: ['Door pickup', 'COD handling', 'SMS tracking updates'], type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  includedServices?: string[];

  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  featured?: boolean;

  @ApiPropertyOptional({ enum: RouteStatus, default: RouteStatus.DRAFT })
  @IsOptional()
  @IsEnum(RouteStatus)
  status?: RouteStatus;
}
