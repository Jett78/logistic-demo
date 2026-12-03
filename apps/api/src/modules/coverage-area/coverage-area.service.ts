import { Injectable, NotFoundException, ConflictException, Logger } from '@nestjs/common';
import { CoverageAreaRepository } from './coverage-area.repository';
import { CreateCoverageAreaDto } from './dto/create-coverage-area.dto';
import { UpdateCoverageAreaDto } from './dto/update-coverage-area.dto';
import { GetCoverageAreasQueryDto } from './dto/get-coverage-areas-query.dto';

@Injectable()
export class CoverageAreaService {
  private readonly logger = new Logger(CoverageAreaService.name);

  constructor(private readonly repository: CoverageAreaRepository) {}

  private generateSlug(name: string) {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  async create(dto: CreateCoverageAreaDto) {
    try {
      let slug = dto.slug || this.generateSlug(dto.name);
      const existing = await this.repository.findBySlug(slug);
      if (existing) {
        slug = `${slug}-${Date.now().toString(36)}`;
      }
      return await this.repository.create({
        name: dto.name,
        slug,
        type: dto.type,
        region: dto.region,
        imageKey: dto.imageKey,
        transitTime: dto.transitTime,
        deliveryDays: dto.deliveryDays,
        codAvailable: dto.codAvailable,
        description: dto.description,
        sortOrder: dto.sortOrder,
        isActive: dto.isActive,
      });
    } catch (error) {
      this.logger.error(`Failed to create coverage area: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findAll(query: GetCoverageAreasQueryDto) {
    try {
      const { skip = 0, take = 10, search, type, isActive } = query;
      const [data, total] = await Promise.all([
        this.repository.findAll({ skip, take, search, type, isActive }),
        this.repository.count({ search, type, isActive }),
      ]);
      return { data, total, skip, take, hasMore: skip + take < total };
    } catch (error) {
      this.logger.error(`Failed to fetch coverage areas: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findOne(id: string) {
    try {
      const row = await this.repository.findById(id);
      if (!row) {
        throw new NotFoundException(`CoverageArea with id "${id}" not found`);
      }
      return row;
    } catch (error) {
      this.logger.error(`Failed to fetch coverage area: ${error.message}`, error.stack);
      throw error;
    }
  }

  async update(id: string, dto: UpdateCoverageAreaDto) {
    try {
      const existing = await this.repository.findById(id);
      if (!existing) {
        throw new NotFoundException(`CoverageArea with id "${id}" not found`);
      }
      if (dto.slug && dto.slug !== existing.slug) {
        const slugExists = await this.repository.findBySlug(dto.slug);
        if (slugExists) {
          throw new ConflictException(`CoverageArea with slug "${dto.slug}" already exists`);
        }
      }
      return await this.repository.update(id, { ...dto });
    } catch (error) {
      this.logger.error(`Failed to update coverage area: ${error.message}`, error.stack);
      throw error;
    }
  }

  async remove(id: string) {
    try {
      const existing = await this.repository.findById(id);
      if (!existing) {
        throw new NotFoundException(`CoverageArea with id "${id}" not found`);
      }
      await this.repository.delete(id);
      return { message: 'CoverageArea deleted successfully' };
    } catch (error) {
      this.logger.error(`Failed to delete coverage area: ${error.message}`, error.stack);
      throw error;
    }
  }
}
