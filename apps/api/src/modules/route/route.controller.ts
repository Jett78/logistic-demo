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
import { RouteService } from './route.service';
import { CreateRouteDto } from './dto/create-route.dto';
import { UpdateRouteDto } from './dto/update-route.dto';
import { GetRoutesQueryDto } from './dto/get-routes-query.dto';
import { RouteEntity } from './entities/route.entity';

@ApiTags('routes')
@Controller('routes')
export class RouteController {
  constructor(private readonly routeService: RouteService) {}

  @Post()
  @RequirePermissions('route.create')
  @ApiOperation({ summary: 'Create a new route' })
  @ApiResponse({ status: 201, description: 'Route created successfully', type: RouteEntity })
  async create(@Body() dto: CreateRouteDto) {
    const route = await this.routeService.create(dto);
    return {
      success: true,
      statusCode: 201,
      message: 'Route created successfully',
      data: new RouteEntity(route),
    };
  }

  @AllowAnonymous()
  @Get()
  @ApiOperation({ summary: 'Get active routes with filters and pagination' })
  async findAll(@Query() query: GetRoutesQueryDto) {
    const result = await this.routeService.findAllPublic(query);
    return {
      success: true,
      statusCode: 200,
      message: 'Routes fetched successfully',
      data: result.data.map((route) => new RouteEntity(route)),
      total: result.total,
      skip: result.skip,
      take: result.take,
      hasMore: result.hasMore,
    };
  }

  @Get('admin/all')
  @RequirePermissions('route.read')
  @ApiOperation({ summary: 'Get all routes (admin, any status)' })
  async findAllAdmin(@Query() query: GetRoutesQueryDto) {
    const result = await this.routeService.findAllAdmin(query);
    return {
      success: true,
      statusCode: 200,
      message: 'Routes fetched successfully',
      data: result.data.map((route) => new RouteEntity(route)),
      total: result.total,
      skip: result.skip,
      take: result.take,
      hasMore: result.hasMore,
    };
  }

  @AllowAnonymous()
  @Get('counts/by-coverage')
  @ApiOperation({ summary: 'Count active routes per coverage area (by origin)' })
  async countByCoverage() {
    const data = await this.routeService.countByCoverage();
    return {
      success: true,
      statusCode: 200,
      message: 'Route counts fetched successfully',
      data,
    };
  }

  @AllowAnonymous()
  @Get(':id')
  @ApiOperation({ summary: 'Get a route by ID' })
  @ApiParam({ name: 'id', description: 'Route UUID' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    const route = await this.routeService.findOne(id);
    return {
      success: true,
      statusCode: 200,
      message: 'Route fetched successfully',
      data: new RouteEntity(route),
    };
  }

  @AllowAnonymous()
  @Get('slug/:slug')
  @ApiOperation({ summary: 'Get an active route by slug' })
  @ApiParam({ name: 'slug', description: 'Route slug' })
  async findBySlug(@Param('slug') slug: string) {
    const route = await this.routeService.findBySlug(slug);
    return {
      success: true,
      statusCode: 200,
      message: 'Route fetched successfully',
      data: new RouteEntity(route),
    };
  }

  @AllowAnonymous()
  @Get('slug/:slug/similar')
  @ApiOperation({ summary: 'Get similar active routes (same origin)' })
  @ApiParam({ name: 'slug', description: 'Route slug' })
  async findSimilar(@Param('slug') slug: string) {
    const routes = await this.routeService.findSimilar(slug);
    return {
      success: true,
      statusCode: 200,
      message: 'Similar routes fetched successfully',
      data: routes.map((route) => new RouteEntity(route)),
    };
  }

  @Put(':id')
  @RequirePermissions('route.edit')
  @ApiOperation({ summary: 'Update a route' })
  @ApiParam({ name: 'id', description: 'Route UUID' })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateRouteDto,
  ) {
    const route = await this.routeService.update(id, dto);
    return {
      success: true,
      statusCode: 200,
      message: 'Route updated successfully',
      data: new RouteEntity(route),
    };
  }

  @Delete(':id')
  @RequirePermissions('route.delete')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a route' })
  @ApiParam({ name: 'id', description: 'Route UUID' })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    const result = await this.routeService.remove(id);
    return {
      success: true,
      statusCode: 200,
      message: result.message,
    };
  }
}
