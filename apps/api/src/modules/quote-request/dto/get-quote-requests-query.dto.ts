import { IsOptional, IsNumber, IsString, IsEnum, IsUUID, Min, Max } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { QuoteRequestType } from './create-quote-request.dto';
import { QuoteRequestStatus } from './update-quote-request.dto';

export class GetQuoteRequestsQueryDto {
  @ApiPropertyOptional({ default: 0, minimum: 0 })
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsNumber()
  @Min(0)
  skip?: number = 0;

  @ApiPropertyOptional({ default: 10, minimum: 1, maximum: 100 })
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsNumber()
  @Min(1)
  @Max(100)
  take?: number = 10;

  @ApiPropertyOptional({ example: 'ram' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ enum: QuoteRequestStatus })
  @IsOptional()
  @IsEnum(QuoteRequestStatus)
  status?: QuoteRequestStatus;

  @ApiPropertyOptional({ enum: QuoteRequestType })
  @IsOptional()
  @IsEnum(QuoteRequestType)
  type?: QuoteRequestType;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  routeId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  categoryId?: string;
}
