import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RouteCoverageSummary {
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

  constructor(partial: Record<string, any>) {
    this.id = partial.id;
    this.name = partial.name;
    this.slug = partial.slug;
    this.type = partial.type;
    this.region = partial.region ?? undefined;
    this.imageKey = partial.imageKey ?? undefined;
  }
}

export class RouteCategorySummary {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  slug: string;

  @ApiPropertyOptional()
  icon?: string;

  constructor(partial: Record<string, any>) {
    this.id = partial.id;
    this.name = partial.name;
    this.slug = partial.slug;
    this.icon = partial.icon ?? undefined;
  }
}

export class RouteEntity {
  @ApiProperty()
  id: string;

  @ApiProperty()
  title: string;

  @ApiProperty()
  slug: string;

  @ApiProperty()
  originId: string;

  @ApiProperty()
  destinationId: string;

  @ApiPropertyOptional()
  categoryId?: string;

  @ApiProperty()
  mode: string;

  @ApiPropertyOptional()
  transitTime?: string;

  @ApiPropertyOptional({ example: '85.00' })
  startingPricePerKg?: string;

  @ApiPropertyOptional({ example: '350.00' })
  minCharge?: string;

  @ApiProperty()
  currency: string;

  @ApiProperty()
  codAvailable: boolean;

  @ApiPropertyOptional()
  description?: string;

  @ApiPropertyOptional({ type: [String] })
  includedServices?: string[];

  @ApiProperty()
  featured: boolean;

  @ApiProperty()
  status: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiPropertyOptional({ type: RouteCoverageSummary })
  origin?: RouteCoverageSummary;

  @ApiPropertyOptional({ type: RouteCoverageSummary })
  destination?: RouteCoverageSummary;

  @ApiPropertyOptional({ type: RouteCategorySummary })
  category?: RouteCategorySummary;

  constructor(partial: Record<string, any>) {
    this.id = partial.id;
    this.title = partial.title;
    this.slug = partial.slug;
    this.originId = partial.originId;
    this.destinationId = partial.destinationId;
    this.categoryId = partial.categoryId ?? undefined;
    this.mode = partial.mode;
    this.transitTime = partial.transitTime ?? undefined;
    this.startingPricePerKg = partial.startingPricePerKg ?? undefined;
    this.minCharge = partial.minCharge ?? undefined;
    this.currency = partial.currency;
    this.codAvailable = partial.codAvailable;
    this.description = partial.description ?? undefined;
    this.includedServices = partial.includedServices ?? undefined;
    this.featured = partial.featured;
    this.status = partial.status;
    this.createdAt = partial.createdAt;
    this.updatedAt = partial.updatedAt;
    if (partial.origin) {
      this.origin = new RouteCoverageSummary(partial.origin);
    }
    if (partial.destination) {
      this.destination = new RouteCoverageSummary(partial.destination);
    }
    if (partial.category) {
      this.category = new RouteCategorySummary(partial.category);
    }
  }
}
