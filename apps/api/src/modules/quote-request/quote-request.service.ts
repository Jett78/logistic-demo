import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { QuoteRequestRepository, QuoteRequestFilters } from './quote-request.repository';
import { CreateQuoteRequestDto } from './dto/create-quote-request.dto';
import { UpdateQuoteRequestDto } from './dto/update-quote-request.dto';
import { GetQuoteRequestsQueryDto } from './dto/get-quote-requests-query.dto';

@Injectable()
export class QuoteRequestService {
  private readonly logger = new Logger(QuoteRequestService.name);

  constructor(private readonly repository: QuoteRequestRepository) {}

  private generateTrackingCode() {
    const random = Math.random().toString(36).slice(2, 6).toUpperCase();
    return `LOG-${Date.now().toString(36).toUpperCase()}${random}`;
  }

  async create(dto: CreateQuoteRequestDto) {
    try {
      const created = await this.repository.create({
        type: dto.type ?? 'DOMESTIC',
        origin: dto.origin,
        destination: dto.destination,
        originCoverageId: dto.originCoverageId,
        destinationCoverageId: dto.destinationCoverageId,
        categoryId: dto.categoryId,
        routeId: dto.routeId,
        cargoType: dto.cargoType,
        weightKg: dto.weightKg !== undefined ? String(dto.weightKg) : undefined,
        dimensions: dto.dimensions,
        pieces: dto.pieces,
        readyDate: dto.readyDate,
        codAmount: dto.codAmount !== undefined ? String(dto.codAmount) : undefined,
        incoterm: dto.incoterm,
        cargoValue: dto.cargoValue !== undefined ? String(dto.cargoValue) : undefined,
        cargoCurrency: dto.cargoCurrency ?? 'NPR',
        customsHelpNeeded: dto.customsHelpNeeded ?? false,
        senderName: dto.senderName,
        senderPhone: dto.senderPhone,
        senderEmail: dto.senderEmail,
        senderCompany: dto.senderCompany,
        pickupAddress: dto.pickupAddress,
        deliveryAddress: dto.deliveryAddress,
        notes: dto.notes,
        status: 'NEW',
      });
      await this.repository.addStatusHistory(created.id, 'NEW', 'Quote request received');
      return created;
    } catch (error) {
      this.logger.error(`Failed to create quote request: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findAll(query: GetQuoteRequestsQueryDto) {
    try {
      const { skip = 0, take = 10, search, status, type, routeId, categoryId } = query;
      const filters: QuoteRequestFilters = {
        skip,
        take,
        search,
        status: status as QuoteRequestFilters['status'],
        type,
        routeId,
        categoryId,
      };
      const [data, total] = await Promise.all([
        this.repository.findAll(filters),
        this.repository.count(filters),
      ]);
      return { data, total, skip, take, hasMore: skip + take < total };
    } catch (error) {
      this.logger.error(`Failed to fetch quote requests: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findOne(id: string) {
    try {
      const quoteRequest = await this.repository.findById(id);
      if (!quoteRequest) {
        throw new NotFoundException(`QuoteRequest with id "${id}" not found`);
      }
      const history = await this.repository.findStatusHistory(id);
      return { ...quoteRequest, history };
    } catch (error) {
      this.logger.error(`Failed to fetch quote request: ${error.message}`, error.stack);
      throw error;
    }
  }

  async trackByCode(trackingCode: string) {
    try {
      const quoteRequest = await this.repository.findByTrackingCode(trackingCode);
      if (!quoteRequest) {
        throw new NotFoundException(
          `Shipment with tracking code "${trackingCode}" not found`,
        );
      }
      const history = await this.repository.findStatusHistory(quoteRequest.id);
      return { ...quoteRequest, history };
    } catch (error) {
      this.logger.error(`Failed to track shipment: ${error.message}`, error.stack);
      throw error;
    }
  }

  async update(id: string, dto: UpdateQuoteRequestDto) {
    try {
      const existing = await this.repository.findById(id);
      if (!existing) {
        throw new NotFoundException(`QuoteRequest with id "${id}" not found`);
      }

      const statusChanged = dto.status !== undefined && dto.status !== existing.status;
      const trackingCode =
        dto.status === 'CONFIRMED' && !existing.trackingCode
          ? this.generateTrackingCode()
          : undefined;

      const updated = await this.repository.update(id, {
        status: dto.status as QuoteRequestFilters['status'],
        adminNotes: dto.adminNotes,
        ...(trackingCode ? { trackingCode } : {}),
      });

      if (statusChanged) {
        await this.repository.addStatusHistory(id, dto.status!, dto.adminNotes);
      }
      return updated;
    } catch (error) {
      this.logger.error(`Failed to update quote request: ${error.message}`, error.stack);
      throw error;
    }
  }

  async remove(id: string) {
    try {
      const quoteRequest = await this.repository.findById(id);
      if (!quoteRequest) {
        throw new NotFoundException(`QuoteRequest with id "${id}" not found`);
      }
      await this.repository.delete(id);
      return { message: 'QuoteRequest deleted successfully' };
    } catch (error) {
      this.logger.error(`Failed to delete quote request: ${error.message}`, error.stack);
      throw error;
    }
  }
}
