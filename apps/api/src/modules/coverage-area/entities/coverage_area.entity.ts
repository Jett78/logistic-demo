import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CoverageAreaEntity {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  slug: string;

  @ApiProperty()
  type: string;

  @ApiPropertyOptional()
  region?: string;

  @ApiPropertyOptional()
  imageKey?: string;

  @ApiPropertyOptional()
  transitTime?: string;

  @ApiPropertyOptional()
  deliveryDays?: number;

  @ApiProperty()
  codAvailable: boolean;

  @ApiPropertyOptional()
  description?: string;

  @ApiProperty()
  sortOrder: number;

  @ApiProperty()
  isActive: boolean;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  constructor(partial: Record<string, any>) {
    this.id = partial.id;
    this.name = partial.name;
    this.slug = partial.slug;
    this.type = partial.type;
    this.region = partial.region ?? undefined;
    this.imageKey = partial.imageKey ?? undefined;
    this.transitTime = partial.transitTime ?? undefined;
    this.deliveryDays = partial.deliveryDays ?? undefined;
    this.codAvailable = partial.codAvailable;
    this.description = partial.description ?? undefined;
    this.sortOrder = partial.sortOrder;
    this.isActive = partial.isActive;
    this.createdAt = partial.createdAt;
    this.updatedAt = partial.updatedAt;
  }
}
