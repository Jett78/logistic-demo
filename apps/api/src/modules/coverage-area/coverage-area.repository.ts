import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DB_CONNECTION } from '../../db/db.module';
import * as schema from '../../db/schema';
import { eq, ilike, and, sql } from 'drizzle-orm';

export interface CoverageAreaFilters {
  skip?: number;
  take?: number;
  search?: string;
  type?: 'DOMESTIC' | 'INTERNATIONAL';
  isActive?: boolean;
}

@Injectable()
export class CoverageAreaRepository {
  constructor(
    @Inject(DB_CONNECTION)
    private readonly db: NodePgDatabase<typeof schema>,
  ) {}

  private buildConditions(params?: CoverageAreaFilters) {
    const conditions = [];
    if (params?.search) {
      conditions.push(ilike(schema.coverageAreas.name, `%${params.search}%`));
    }
    if (params?.type) {
      conditions.push(eq(schema.coverageAreas.type, params.type));
    }
    if (params?.isActive !== undefined) {
      conditions.push(eq(schema.coverageAreas.isActive, params.isActive));
    }
    return conditions.length > 0 ? and(...conditions) : undefined;
  }

  async create(data: typeof schema.coverageAreas.$inferInsert) {
    const [row] = await this.db.insert(schema.coverageAreas).values(data).returning();
    return row;
  }

  async findById(id: string) {
    const [row] = await this.db
      .select()
      .from(schema.coverageAreas)
      .where(eq(schema.coverageAreas.id, id));
    return row || null;
  }

  async findBySlug(slug: string) {
    const [row] = await this.db
      .select()
      .from(schema.coverageAreas)
      .where(eq(schema.coverageAreas.slug, slug));
    return row || null;
  }

  async findAll(params?: CoverageAreaFilters) {
    return this.db
      .select()
      .from(schema.coverageAreas)
      .where(this.buildConditions(params))
      .orderBy(schema.coverageAreas.sortOrder)
      .limit(params?.take || 10)
      .offset(params?.skip || 0);
  }

  async count(params?: CoverageAreaFilters) {
    const [result] = await this.db
      .select({ count: sql<number>`count(*)` })
      .from(schema.coverageAreas)
      .where(this.buildConditions(params));
    return Number(result.count);
  }

  async update(id: string, data: Partial<typeof schema.coverageAreas.$inferInsert>) {
    const [row] = await this.db
      .update(schema.coverageAreas)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(schema.coverageAreas.id, id))
      .returning();
    return row;
  }

  async delete(id: string) {
    const [row] = await this.db
      .delete(schema.coverageAreas)
      .where(eq(schema.coverageAreas.id, id))
      .returning();
    return row;
  }
}
