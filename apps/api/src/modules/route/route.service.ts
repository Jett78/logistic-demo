import { Injectable, NotFoundException, ConflictException, Logger } from '@nestjs/common';
import { RouteRepository } from './route.repository';
import { CreateRouteDto } from './dto/create-route.dto';
import { UpdateRouteDto } from './dto/update-route.dto';
import { GetRoutesQueryDto } from './dto/get-routes-query.dto';

@Injectable()
export class RouteService {
  private readonly logger = new Logger(RouteService.name);

  constructor(private readonly repository: RouteRepository) {}

  private generateSlug(title: string) {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  async create(dto: CreateRouteDto) {
    try {
      let slug = dto.slug || this.generateSlug(dto.title);
      const existing = await this.repository.findBySlug(slug);
      if (existing) {
        slug = `${slug}-${Date.now().toString(36)}`;
      }

      const created = await this.repository.create({
        title: dto.title,
        slug,
        originId: dto.originId,
        destinationId: dto.destinationId,
        categoryId: dto.categoryId,
        mode: dto.mode ?? 'ROAD',
        transitTime: dto.transitTime,
        startingPricePerKg:
          dto.startingPricePerKg !== undefined ? String(dto.startingPricePerKg) : undefined,
        minCharge: dto.minCharge !== undefined ? String(dto.minCharge) : undefined,
        currency: dto.currency ?? 'NPR',
        codAvailable: dto.codAvailable ?? false,
        description: dto.description,
        includedServices: dto.includedServices,
        featured: dto.featured ?? false,
        status: dto.status ?? 'draft',
      });
      return created!;
    } catch (error) {
      this.logger.error(`Failed to create route: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findAllPublic(query: GetRoutesQueryDto) {
    try {
      const { skip = 0, take = 10 } = query;
      const filters = { ...query, skip, take, status: 'active' as const };
      const [data, total] = await Promise.all([
        this.repository.findAll(filters),
        this.repository.count(filters),
      ]);
      return { data, total, skip, take, hasMore: skip + take < total };
    } catch (error) {
      this.logger.error(`Failed to fetch routes: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findAllAdmin(query: GetRoutesQueryDto) {
    try {
      const { skip = 0, take = 10 } = query;
      const filters = { ...query, skip, take };
      const [data, total] = await Promise.all([
        this.repository.findAll(filters),
        this.repository.count(filters),
      ]);
      return { data, total, skip, take, hasMore: skip + take < total };
    } catch (error) {
      this.logger.error(`Failed to fetch routes: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findOne(id: string) {
    try {
      const route = await this.repository.findById(id);
      if (!route) {
        throw new NotFoundException(`Route with id "${id}" not found`);
      }
      return route;
    } catch (error) {
      this.logger.error(`Failed to fetch route: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findBySlug(slug: string) {
    try {
      const route = await this.repository.findBySlug(slug);
      if (!route || route.status !== 'active') {
        throw new NotFoundException(`Route with slug "${slug}" not found`);
      }
      return route;
    } catch (error) {
      this.logger.error(`Failed to fetch route by slug: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findSimilar(slug: string) {
    try {
      const route = await this.repository.findBySlug(slug);
      if (!route || route.status !== 'active') {
        throw new NotFoundException(`Route with slug "${slug}" not found`);
      }
      return this.repository.findSimilar(route, 3);
    } catch (error) {
      this.logger.error(`Failed to fetch similar routes: ${error.message}`, error.stack);
      throw error;
    }
  }

  async countByCoverage() {
    return this.repository.countActiveByCoverage();
  }

  async update(id: string, dto: UpdateRouteDto) {
    try {
      const existing = await this.repository.findById(id);
      if (!existing) {
        throw new NotFoundException(`Route with id "${id}" not found`);
      }

      if (dto.slug && dto.slug !== existing.slug) {
        const slugExists = await this.repository.findBySlug(dto.slug);
        if (slugExists) {
          throw new ConflictException(`Route with slug "${dto.slug}" already exists`);
        }
      }

      const { startingPricePerKg, minCharge, ...rest } = dto;
      const updated = await this.repository.update(id, {
        ...rest,
        startingPricePerKg:
          startingPricePerKg !== undefined ? String(startingPricePerKg) : undefined,
        minCharge: minCharge !== undefined ? String(minCharge) : undefined,
      });
      return updated!;
    } catch (error) {
      this.logger.error(`Failed to update route: ${error.message}`, error.stack);
      throw error;
    }
  }

  async remove(id: string) {
    try {
      const route = await this.repository.findById(id);
      if (!route) {
        throw new NotFoundException(`Route with id "${id}" not found`);
      }
      await this.repository.delete(id);
      return { message: 'Route deleted successfully' };
    } catch (error) {
      this.logger.error(`Failed to delete route: ${error.message}`, error.stack);
      throw error;
    }
  }
}
