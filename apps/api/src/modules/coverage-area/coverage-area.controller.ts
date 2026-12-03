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
import { CoverageAreaService } from './coverage-area.service';
import { CreateCoverageAreaDto } from './dto/create-coverage-area.dto';
import { UpdateCoverageAreaDto } from './dto/update-coverage-area.dto';
import { GetCoverageAreasQueryDto } from './dto/get-coverage-areas-query.dto';
import { CoverageAreaEntity } from './entities/coverage_area.entity';

@ApiTags('coverage-areas')
@Controller('coverage-areas')
export class CoverageAreaController {
  constructor(private readonly service: CoverageAreaService) {}

  @Post()
  @RequirePermissions('coverage.create')
  @ApiOperation({ summary: 'Create a new coverage area' })
  @ApiResponse({ status: 201, description: 'CoverageArea created successfully', type: CoverageAreaEntity })
  async create(@Body() dto: CreateCoverageAreaDto) {
    const row = await this.service.create(dto);
    return {
      success: true,
      statusCode: 201,
      message: 'CoverageArea created successfully',
      data: new CoverageAreaEntity(row),
    };
  }

  @AllowAnonymous()
  @Get()
  @ApiOperation({ summary: 'Get all coverage areas with pagination' })
  async findAll(@Query() query: GetCoverageAreasQueryDto) {
    const result = await this.service.findAll(query);
    return {
      success: true,
      statusCode: 200,
      message: 'CoverageAreas fetched successfully',
      data: result.data.map((row) => new CoverageAreaEntity(row)),
      total: result.total,
      skip: result.skip,
      take: result.take,
      hasMore: result.hasMore,
    };
  }

  @AllowAnonymous()
  @Get(':id')
  @ApiOperation({ summary: 'Get a coverage area by ID' })
  @ApiParam({ name: 'id', description: 'CoverageArea UUID' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    const row = await this.service.findOne(id);
    return {
      success: true,
      statusCode: 200,
      message: 'CoverageArea fetched successfully',
      data: new CoverageAreaEntity(row),
    };
  }

  @Put(':id')
  @RequirePermissions('coverage.edit')
  @ApiOperation({ summary: 'Update a coverage area' })
  @ApiParam({ name: 'id', description: 'CoverageArea UUID' })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateCoverageAreaDto,
  ) {
    const row = await this.service.update(id, dto);
    return {
      success: true,
      statusCode: 200,
      message: 'CoverageArea updated successfully',
      data: new CoverageAreaEntity(row),
    };
  }

  @Delete(':id')
  @RequirePermissions('coverage.delete')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a coverage area' })
  @ApiParam({ name: 'id', description: 'CoverageArea UUID' })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    const result = await this.service.remove(id);
    return {
      success: true,
      statusCode: 200,
      message: result.message,
    };
  }
}
