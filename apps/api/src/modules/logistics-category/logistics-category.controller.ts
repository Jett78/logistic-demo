import {
  Controller,
  Get,
  Post,
  Put,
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
import { LogisticsCategoryService } from './logistics-category.service';
import { CreateLogisticsCategoryDto } from './dto/create-logistics-category.dto';
import { UpdateLogisticsCategoryDto } from './dto/update-logistics-category.dto';
import { GetLogisticsCategoriesQueryDto } from './dto/get-logistics-categories-query.dto';
import { LogisticsCategoryEntity } from './entities/logistics_category.entity';

@ApiTags('logistics-categories')
@Controller('logistics-categories')
export class LogisticsCategoryController {
  constructor(private readonly service: LogisticsCategoryService) {}

  @Post()
  @RequirePermissions('logcategory.create')
  @ApiOperation({ summary: 'Create a new logistics category' })
  @ApiResponse({ status: 201, description: 'LogisticsCategory created successfully', type: LogisticsCategoryEntity })
  async create(@Body() dto: CreateLogisticsCategoryDto) {
    const row = await this.service.create(dto);
    return {
      success: true,
      statusCode: 201,
      message: 'LogisticsCategory created successfully',
      data: new LogisticsCategoryEntity(row),
    };
  }

  @AllowAnonymous()
  @Get()
  @ApiOperation({ summary: 'Get all logistics categories with pagination' })
  async findAll(@Query() query: GetLogisticsCategoriesQueryDto) {
    const result = await this.service.findAll(query);
    return {
      success: true,
      statusCode: 200,
      message: 'LogisticsCategories fetched successfully',
      data: result.data.map((row) => new LogisticsCategoryEntity(row)),
      total: result.total,
      skip: result.skip,
      take: result.take,
      hasMore: result.hasMore,
    };
  }

  @AllowAnonymous()
  @Get(':id')
  @ApiOperation({ summary: 'Get a logistics category by ID' })
  @ApiParam({ name: 'id', description: 'LogisticsCategory UUID' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    const row = await this.service.findOne(id);
    return {
      success: true,
      statusCode: 200,
      message: 'LogisticsCategory fetched successfully',
      data: new LogisticsCategoryEntity(row),
    };
  }

  @Put(':id')
  @RequirePermissions('logcategory.edit')
  @ApiOperation({ summary: 'Update a logistics category' })
  @ApiParam({ name: 'id', description: 'LogisticsCategory UUID' })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateLogisticsCategoryDto,
  ) {
    const row = await this.service.update(id, dto);
    return {
      success: true,
      statusCode: 200,
      message: 'LogisticsCategory updated successfully',
      data: new LogisticsCategoryEntity(row),
    };
  }

  @Delete(':id')
  @RequirePermissions('logcategory.delete')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a logistics category' })
  @ApiParam({ name: 'id', description: 'LogisticsCategory UUID' })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    const result = await this.service.remove(id);
    return {
      success: true,
      statusCode: 200,
      message: result.message,
    };
  }
}
