import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DB_CONNECTION } from '../../db/db.module';
import * as schema from '../../db/schema';
import { eq, ilike, or, and, sql, desc, ne } from 'drizzle-orm';
import { alias } from 'drizzle-orm/pg-core';

export interface RouteFilters {
  skip?: number;
  take?: number;
  search?: string;
  originId?: string;
  destinationId?: string;
  categoryId?: string;
  mode?: 'ROAD' | 'AIR' | 'SEA' | 'COURIER' | 'MULTIMODAL';
  status?: 'draft' | 'active' | 'expired' | 'closed';
  featured?: boolean;
}

const originCoverage = alias(schema.coverageAreas, 'origin_coverage');
const destinationCoverage = alias(schema.coverageAreas, 'destination_coverage');

@Injectable()
export class RouteRepository {
  constructor(
    @Inject(DB_CONNECTION)
    private readonly db: NodePgDatabase<typeof schema>,
  ) {}

  private buildConditions(params?: RouteFilters) {
    const conditions = [];

    if (params?.search) {
      conditions.push(
        or(
          ilike(schema.routes.title, `%${params.search}%`),
          ilike(originCoverage.name, `%${params.search}%`),
          ilike(destinationCoverage.name, `%${params.search}%`),
        ),
      );
    }
    if (params?.originId) {
      conditions.push(eq(schema.routes.originId, params.originId));
    }
    if (params?.destinationId) {
      conditions.push(eq(schema.routes.destinationId, params.destinationId));
    }
    if (params?.categoryId) {
      conditions.push(eq(schema.routes.categoryId, params.categoryId));
    }
    if (params?.mode) {
      conditions.push(eq(schema.routes.mode, params.mode));
    }
    if (params?.status) {
      conditions.push(eq(schema.routes.status, params.status));
    }
    if (params?.featured !== undefined) {
      conditions.push(eq(schema.routes.featured, params.featured));
    }

    return conditions.length > 0 ? and(...conditions) : undefined;
  }

  private withRelations() {
    return {
      origin: {
        id: originCoverage.id,
        name: originCoverage.name,
        slug: originCoverage.slug,
        type: originCoverage.type,
        region: originCoverage.region,
        imageKey: originCoverage.imageKey,
      },
      destination: {
        id: destinationCoverage.id,
        name: destinationCoverage.name,
        slug: destinationCoverage.slug,
        type: destinationCoverage.type,
        region: destinationCoverage.region,
        imageKey: destinationCoverage.imageKey,
      },
      category: {
        id: schema.logisticsCategories.id,
        name: schema.logisticsCategories.name,
        slug: schema.logisticsCategories.slug,
        icon: schema.logisticsCategories.icon,
      },
    };
  }

  private baseQuery() {
    const rel = this.withRelations();
    return this.db
      .select({ route: schema.routes, origin: rel.origin, destination: rel.destination, category: rel.category })
      .from(schema.routes)
      .leftJoin(originCoverage, eq(schema.routes.originId, originCoverage.id))
      .leftJoin(destinationCoverage, eq(schema.routes.destinationId, destinationCoverage.id))
      .leftJoin(schema.logisticsCategories, eq(schema.routes.categoryId, schema.logisticsCategories.id));
  }

  private mapRow(row: any) {
    return {
      ...row.route,
      origin: row.origin?.id ? row.origin : undefined,
      destination: row.destination?.id ? row.destination : undefined,
      category: row.category?.id ? row.category : undefined,
    };
  }

  async create(data: typeof schema.routes.$inferInsert) {
    const [route] = await this.db.insert(schema.routes).values(data).returning();
    return this.findById(route.id);
  }

  async findById(id: string) {
    const [row] = await this.baseQuery().where(eq(schema.routes.id, id));
    if (!row) return null;
    return this.mapRow(row);
  }

  async findBySlug(slug: string) {
    const [row] = await this.baseQuery().where(eq(schema.routes.slug, slug));
    if (!row) return null;
    return this.mapRow(row);
  }

  async findAll(params?: RouteFilters) {
    const rows = await this.baseQuery()
      .where(this.buildConditions(params))
      .orderBy(desc(schema.routes.createdAt))
      .limit(params?.take || 10)
      .offset(params?.skip || 0);

    return rows.map((row) => this.mapRow(row));
  }

  async count(params?: RouteFilters) {
    const [result] = await this.db
      .select({ count: sql<number>`count(*)` })
      .from(schema.routes)
      .leftJoin(originCoverage, eq(schema.routes.originId, originCoverage.id))
      .leftJoin(destinationCoverage, eq(schema.routes.destinationId, destinationCoverage.id))
      .where(this.buildConditions(params));

    return Number(result.count);
  }

  async findSimilar(route: { id: string; originId: string }, take = 3) {
    const rows = await this.baseQuery()
      .where(
        and(
          eq(schema.routes.originId, route.originId),
          eq(schema.routes.status, 'active'),
          ne(schema.routes.id, route.id),
        ),
      )
      .orderBy(desc(schema.routes.createdAt))
      .limit(take);

    return rows.map((row) => this.mapRow(row));
  }

  async countActiveByCoverage() {
    const rows = await this.db
      .select({
        coverageId: schema.routes.originId,
        count: sql<number>`count(*)`,
      })
      .from(schema.routes)
      .where(eq(schema.routes.status, 'active'))
      .groupBy(schema.routes.originId);

    return rows.map((row) => ({ coverageId: row.coverageId, count: Number(row.count) }));
  }

  async update(id: string, data: Partial<typeof schema.routes.$inferInsert>) {
    await this.db
      .update(schema.routes)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(schema.routes.id, id))
      .returning();

    return this.findById(id);
  }

  async delete(id: string) {
    const [route] = await this.db
      .delete(schema.routes)
      .where(eq(schema.routes.id, id))
      .returning();

    return route;
  }
}
