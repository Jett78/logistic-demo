import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DB_CONNECTION } from '../../db/db.module';
import * as schema from '../../db/schema';
import { eq, ilike, and, sql } from 'drizzle-orm';

@Injectable()
export class LogisticsCategoryRepository {
  constructor(
    @Inject(DB_CONNECTION)
    private readonly db: NodePgDatabase<typeof schema>,
  ) {}

  private buildConditions(params?: { search?: string; isActive?: boolean }) {
    const conditions = [];
    if (params?.search) {
      conditions.push(ilike(schema.logisticsCategories.name, `%${params.search}%`));
    }
    if (params?.isActive !== undefined) {
      conditions.push(eq(schema.logisticsCategories.isActive, params.isActive));
    }
    return conditions.length > 0 ? and(...conditions) : undefined;
  }

  async create(data: typeof schema.logisticsCategories.$inferInsert) {
    const [row] = await this.db.insert(schema.logisticsCategories).values(data).returning();
    return row;
  }

  async findById(id: string) {
    const [row] = await this.db
      .select()
      .from(schema.logisticsCategories)
      .where(eq(schema.logisticsCategories.id, id));
    return row || null;
  }

  async findBySlug(slug: string) {
    const [row] = await this.db
      .select()
      .from(schema.logisticsCategories)
      .where(eq(schema.logisticsCategories.slug, slug));
    return row || null;
  }

  async findAll(params?: { skip?: number; take?: number; search?: string; isActive?: boolean }) {
    return this.db
      .select()
      .from(schema.logisticsCategories)
      .where(this.buildConditions(params))
      .orderBy(schema.logisticsCategories.sortOrder)
      .limit(params?.take || 10)
      .offset(params?.skip || 0);
  }

  async count(params?: { search?: string; isActive?: boolean }) {
    const [result] = await this.db
      .select({ count: sql<number>`count(*)` })
      .from(schema.logisticsCategories)
      .where(this.buildConditions(params));
    return Number(result.count);
  }

  async update(id: string, data: Partial<typeof schema.logisticsCategories.$inferInsert>) {
    const [row] = await this.db
      .update(schema.logisticsCategories)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(schema.logisticsCategories.id, id))
      .returning();
    return row;
  }

  async delete(id: string) {
    const [row] = await this.db
      .delete(schema.logisticsCategories)
      .where(eq(schema.logisticsCategories.id, id))
      .returning();
    return row;
  }
}
