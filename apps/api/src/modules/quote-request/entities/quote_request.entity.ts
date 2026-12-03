import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class QuoteRequestRouteSummary {
  @ApiProperty()
  id: string;

  @ApiProperty()
  title: string;

  @ApiProperty()
  slug: string;

  constructor(partial: Record<string, any>) {
    this.id = partial.id;
    this.title = partial.title;
    this.slug = partial.slug;
  }
}

export class QuoteRequestCategorySummary {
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

export class QuoteRequestStatusHistoryEntity {
  @ApiProperty()
  id: string;

  @ApiProperty()
  quoteRequestId: string;

  @ApiProperty()
  status: string;

  @ApiPropertyOptional()
  notes?: string;

  @ApiProperty()
  createdAt: Date;

  constructor(partial: Record<string, any>) {
    this.id = partial.id;
    this.quoteRequestId = partial.quoteRequestId;
    this.status = partial.status;
    this.notes = partial.notes ?? undefined;
    this.createdAt = partial.createdAt;
  }
}

export class QuoteRequestEntity {
  @ApiProperty()
  id: string;

  @ApiPropertyOptional()
  trackingCode?: string;

  @ApiProperty()
  type: string;

  @ApiProperty()
  origin: string;

  @ApiProperty()
  destination: string;

  @ApiPropertyOptional()
  originCoverageId?: string;

  @ApiPropertyOptional()
  destinationCoverageId?: string;

  @ApiPropertyOptional()
  categoryId?: string;

  @ApiPropertyOptional()
  routeId?: string;

  @ApiPropertyOptional()
  cargoType?: string;

  @ApiPropertyOptional({ example: '120.50' })
  weightKg?: string;

  @ApiPropertyOptional()
  dimensions?: string;

  @ApiPropertyOptional()
  pieces?: number;

  @ApiPropertyOptional()
  readyDate?: string;

  @ApiPropertyOptional({ example: '45000.00' })
  codAmount?: string;

  @ApiPropertyOptional()
  incoterm?: string;

  @ApiPropertyOptional({ example: '250000.00' })
  cargoValue?: string;

  @ApiProperty()
  cargoCurrency: string;

  @ApiProperty()
  customsHelpNeeded: boolean;

  @ApiProperty()
  senderName: string;

  @ApiProperty()
  senderPhone: string;

  @ApiPropertyOptional()
  senderEmail?: string;

  @ApiPropertyOptional()
  senderCompany?: string;

  @ApiPropertyOptional()
  pickupAddress?: string;

  @ApiPropertyOptional()
  deliveryAddress?: string;

  @ApiPropertyOptional()
  notes?: string;

  @ApiProperty()
  status: string;

  @ApiPropertyOptional()
  adminNotes?: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiPropertyOptional({ type: QuoteRequestRouteSummary })
  route?: QuoteRequestRouteSummary;

  @ApiPropertyOptional({ type: QuoteRequestCategorySummary })
  category?: QuoteRequestCategorySummary;

  @ApiPropertyOptional({ type: [QuoteRequestStatusHistoryEntity] })
  history?: QuoteRequestStatusHistoryEntity[];

  constructor(partial: Record<string, any>) {
    this.id = partial.id;
    this.trackingCode = partial.trackingCode ?? undefined;
    this.type = partial.type;
    this.origin = partial.origin;
    this.destination = partial.destination;
    this.originCoverageId = partial.originCoverageId ?? undefined;
    this.destinationCoverageId = partial.destinationCoverageId ?? undefined;
    this.categoryId = partial.categoryId ?? undefined;
    this.routeId = partial.routeId ?? undefined;
    this.cargoType = partial.cargoType ?? undefined;
    this.weightKg = partial.weightKg ?? undefined;
    this.dimensions = partial.dimensions ?? undefined;
    this.pieces = partial.pieces ?? undefined;
    this.readyDate = partial.readyDate ?? undefined;
    this.codAmount = partial.codAmount ?? undefined;
    this.incoterm = partial.incoterm ?? undefined;
    this.cargoValue = partial.cargoValue ?? undefined;
    this.cargoCurrency = partial.cargoCurrency;
    this.customsHelpNeeded = partial.customsHelpNeeded;
    this.senderName = partial.senderName;
    this.senderPhone = partial.senderPhone;
    this.senderEmail = partial.senderEmail ?? undefined;
    this.senderCompany = partial.senderCompany ?? undefined;
    this.pickupAddress = partial.pickupAddress ?? undefined;
    this.deliveryAddress = partial.deliveryAddress ?? undefined;
    this.notes = partial.notes ?? undefined;
    this.status = partial.status;
    this.adminNotes = partial.adminNotes ?? undefined;
    this.createdAt = partial.createdAt;
    this.updatedAt = partial.updatedAt;
    if (partial.route) {
      this.route = new QuoteRequestRouteSummary(partial.route);
    }
    if (partial.category) {
      this.category = new QuoteRequestCategorySummary(partial.category);
    }
    if (partial.history) {
      this.history = partial.history.map(
        (entry: Record<string, any>) => new QuoteRequestStatusHistoryEntity(entry),
      );
    }
  }
}
