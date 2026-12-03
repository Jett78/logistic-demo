import { Injectable, NotFoundException, ConflictException, Logger } from '@nestjs/common';
import { LogisticsCategoryRepository } from './logistics-category.repository';
import { CreateLogisticsCategoryDto } from './dto/create-logistics-category.dto';
import { UpdateLogisticsCategoryDto } from './dto/update-logistics-category.dto';
import { GetLogisticsCategoriesQueryDto } from './dto/get-logistics-categories-query.dto';

@Injectable()
export class LogisticsCategoryService {
  private readonly logger = new Logger(LogisticsCategoryService.name);

  constructor(private readonly repository: LogisticsCategoryRepository) {}

  private generateSlug(name: string) {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  async create(dto: CreateLogisticsCategoryDto) {
    try {
      let slug = dto.slug || this.generateSlug(dto.name);
      const existing = await this.repository.findBySlug(slug);
      if (existing) {
        slug = `${slug}-${Date.now().toString(36)}`;
      }
      return await this.repository.create({
        name: dto.name,
        slug,
        description: dto.description,
        icon: dto.icon,
        imageKey: dto.imageKey,
        sortOrder: dto.sortOrder,
        isActive: dto.isActive,
      });
    } catch (error) {
      this.logger.error(`Failed to create logistics category: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findAll(query: GetLogisticsCategoriesQueryDto) {
    try {
      const { skip = 0, take = 10, search, isActive } = query;
      const [data, total] = await Promise.all([
        this.repository.findAll({ skip, take, search, isActive }),
        this.repository.count({ search, isActive }),
      ]);
      return { data, total, skip, take, hasMore: skip + take < total };
    } catch (error) {
      this.logger.error(`Failed to fetch logistics categories: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findOne(id: string) {
    try {
      const row = await this.repository.findById(id);
      if (!row) {
        throw new NotFoundException(`LogisticsCategory with id "${id}" not found`);
      }
      return row;
    } catch (error) {
      this.logger.error(`Failed to fetch logistics category: ${error.message}`, error.stack);
      throw error;
    }
  }

  async update(id: string, dto: UpdateLogisticsCategoryDto) {
    try {
      const existing = await this.repository.findById(id);
      if (!existing) {
        throw new NotFoundException(`LogisticsCategory with id "${id}" not found`);
      }
      if (dto.slug && dto.slug !== existing.slug) {
        const slugExists = await this.repository.findBySlug(dto.slug);
        if (slugExists) {
          throw new ConflictException(`LogisticsCategory with slug "${dto.slug}" already exists`);
        }
      }
      return await this.repository.update(id, { ...dto });
    } catch (error) {
      this.logger.error(`Failed to update logistics category: ${error.message}`, error.stack);
      throw error;
    }
  }

  async remove(id: string) {
    try {
      const existing = await this.repository.findById(id);
      if (!existing) {
        throw new NotFoundException(`LogisticsCategory with id "${id}" not found`);
      }
      await this.repository.delete(id);
      return { message: 'LogisticsCategory deleted successfully' };
    } catch (error) {
      this.logger.error(`Failed to delete logistics category: ${error.message}`, error.stack);
      throw error;
    }
  }
}
