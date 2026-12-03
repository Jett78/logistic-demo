import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';
import { AllowAnonymous } from '@thallesp/nestjs-better-auth';
import { RequirePermissions } from '../../decorators/require-permissions.decorator';
import { QuoteRequestService } from './quote-request.service';
import { CreateQuoteRequestDto } from './dto/create-quote-request.dto';
import { UpdateQuoteRequestDto } from './dto/update-quote-request.dto';
import { GetQuoteRequestsQueryDto } from './dto/get-quote-requests-query.dto';
import { QuoteRequestEntity } from './entities/quote_request.entity';

@ApiTags('quote-requests')
@Controller('quote-requests')
export class QuoteRequestController {
  constructor(private readonly quoteRequestService: QuoteRequestService) {}

  @AllowAnonymous()
  @Post()
  @ApiOperation({ summary: 'Submit a quote request (public)' })
  @ApiResponse({ status: 201, description: 'Quote request submitted successfully', type: QuoteRequestEntity })
  async create(@Body() dto: CreateQuoteRequestDto) {
    const quoteRequest = await this.quoteRequestService.create(dto);
    return {
      success: true,
      statusCode: 201,
      message: 'Quote request submitted successfully',
      data: new QuoteRequestEntity(quoteRequest),
    };
  }

  @AllowAnonymous()
  @Get('track/:trackingCode')
  @ApiOperation({ summary: 'Track a shipment by tracking code (public)' })
  @ApiParam({ name: 'trackingCode', description: 'Tracking code issued when a quote request is confirmed' })
  async track(@Param('trackingCode') trackingCode: string) {
    const quoteRequest = await this.quoteRequestService.trackByCode(trackingCode);
    return {
      success: true,
      statusCode: 200,
      message: 'Shipment tracking fetched successfully',
      data: new QuoteRequestEntity(quoteRequest),
    };
  }

  @Get()
  @RequirePermissions('quoterequest.read')
  @ApiOperation({ summary: 'Get all quote requests with filters and pagination' })
  async findAll(@Query() query: GetQuoteRequestsQueryDto) {
    const result = await this.quoteRequestService.findAll(query);
    return {
      success: true,
      statusCode: 200,
      message: 'QuoteRequests fetched successfully',
      data: result.data.map((quoteRequest) => new QuoteRequestEntity(quoteRequest)),
      total: result.total,
      skip: result.skip,
      take: result.take,
      hasMore: result.hasMore,
    };
  }

  @Get(':id')
  @RequirePermissions('quoterequest.read')
  @ApiOperation({ summary: 'Get a quote request by ID (with status history)' })
  @ApiParam({ name: 'id', description: 'QuoteRequest UUID' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    const quoteRequest = await this.quoteRequestService.findOne(id);
    return {
      success: true,
      statusCode: 200,
      message: 'QuoteRequest fetched successfully',
      data: new QuoteRequestEntity(quoteRequest),
    };
  }

  @Patch(':id')
  @RequirePermissions('quoterequest.edit')
  @ApiOperation({ summary: 'Update a quote request status / admin notes' })
  @ApiParam({ name: 'id', description: 'QuoteRequest UUID' })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateQuoteRequestDto,
  ) {
    const quoteRequest = await this.quoteRequestService.update(id, dto);
    return {
      success: true,
      statusCode: 200,
      message: 'QuoteRequest updated successfully',
      data: new QuoteRequestEntity(quoteRequest),
    };
  }

  @Delete(':id')
  @RequirePermissions('quoterequest.delete')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a quote request' })
  @ApiParam({ name: 'id', description: 'QuoteRequest UUID' })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    const result = await this.quoteRequestService.remove(id);
    return {
      success: true,
      statusCode: 200,
      message: result.message,
    };
  }
}
