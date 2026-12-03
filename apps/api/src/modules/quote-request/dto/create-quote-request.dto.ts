import {
  IsString, IsOptional, IsBoolean, IsNumber, IsEnum, IsUUID, IsEmail, IsDateString,
  MaxLength, MinLength, Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum QuoteRequestType {
  DOMESTIC = 'DOMESTIC',
  INTERNATIONAL = 'INTERNATIONAL',
}

export class CreateQuoteRequestDto {
  @ApiPropertyOptional({ enum: QuoteRequestType, default: QuoteRequestType.DOMESTIC })
  @IsOptional()
  @IsEnum(QuoteRequestType)
  type?: QuoteRequestType;

  @ApiProperty({ example: 'Kathmandu' })
  @IsString()
  @MinLength(2)
  @MaxLength(255)
  origin: string;

  @ApiProperty({ example: 'Pokhara' })
  @IsString()
  @MinLength(2)
  @MaxLength(255)
  destination: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  originCoverageId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  destinationCoverageId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  categoryId?: string;

  @ApiPropertyOptional({ description: 'Route ID (omit for a general quote request)' })
  @IsOptional()
  @IsUUID()
  routeId?: string;

  @ApiPropertyOptional({ example: 'Garments / cartons' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  cargoType?: string;

  @ApiPropertyOptional({ example: 120.5 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  weightKg?: number;

  @ApiPropertyOptional({ example: '120 x 80 x 60 cm' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  dimensions?: string;

  @ApiPropertyOptional({ example: 25 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  pieces?: number;

  @ApiPropertyOptional({ example: '2026-12-10' })
  @IsOptional()
  @IsDateString()
  readyDate?: string;

  @ApiPropertyOptional({ example: 45000, description: 'COD amount to collect on delivery (domestic)' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  codAmount?: number;

  @ApiPropertyOptional({ example: 'FOB', description: 'International shipments' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  incoterm?: string;

  @ApiPropertyOptional({ example: 250000, description: 'Declared cargo value (international)' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  cargoValue?: number;

  @ApiPropertyOptional({ example: 'NPR', default: 'NPR' })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  cargoCurrency?: string;

  @ApiPropertyOptional({ default: false, description: 'International shipments' })
  @IsOptional()
  @IsBoolean()
  customsHelpNeeded?: boolean;

  @ApiProperty({ example: 'Ram Bahadur Thapa' })
  @IsString()
  @MinLength(3)
  @MaxLength(255)
  senderName: string;

  @ApiProperty({ example: '+977-9800000000' })
  @IsString()
  @MinLength(7)
  @MaxLength(50)
  senderPhone: string;

  @ApiPropertyOptional({ example: 'ram@example.com' })
  @IsOptional()
  @IsEmail()
  @MaxLength(255)
  senderEmail?: string;

  @ApiPropertyOptional({ example: 'Thapa Traders Pvt. Ltd.' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  senderCompany?: string;

  @ApiPropertyOptional({ example: 'Baneshwor, Kathmandu' })
  @IsOptional()
  @IsString()
  pickupAddress?: string;

  @ApiPropertyOptional({ example: 'Lakeside, Pokhara' })
  @IsOptional()
  @IsString()
  deliveryAddress?: string;

  @ApiPropertyOptional({ example: 'Fragile cartons, keep upright.' })
  @IsOptional()
  @IsString()
  notes?: string;
}
