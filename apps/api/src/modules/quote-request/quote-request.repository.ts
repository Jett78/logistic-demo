import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DB_CONNECTION } from '../../db/db.module';
import * as schema from '../../db/schema';
import { eq, ilike, or, and, sql, desc, asc } from 'drizzle-orm';

export type QuoteRequestStatusValue =
  | 'NEW'
  | 'QUOTED'
  | 'CONFIRMED'
  | 'PICKED_UP'
  | 'IN_TRANSIT'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED';

export interface QuoteRequestFilters {
  skip?: number;
  take?: number;
  search?: string;
  status?: QuoteRequestStatusValue;
  type?: 'DOMESTIC' | 'INTERNATIONAL';
  routeId?: string;
  categoryId?: string;
}

@Injectable()
export class QuoteRequestRepository {
  constructor(
    @Inject(DB_CONNECTION)
    private readonly db: NodePgDatabase<typeof schema>,
  ) {}

  private buildConditions(params?: QuoteRequestFilters) {
    const conditions = [];

    if (params?.search) {
      conditions.push(
        or(
          ilike(schema.quoteRequests.senderName, `%${params.search}%`),
          ilike(schema.quoteRequests.senderPhone, `%${params.search}%`),
          ilike(schema.quoteRequests.senderEmail, `%${params.search}%`),
          ilike(schema.quoteRequests.trackingCode, `%${params.search}%`),
          ilike(schema.quoteRequests.origin, `%${params.search}%`),
          ilike(schema.quoteRequests.destination, `%${params.search}%`),
        ),
      );
    }
    if (params?.status) {
      conditions.push(eq(schema.quoteRequests.status, params.status));
    }
    if (params?.type) {
      conditions.push(eq(schema.quoteRequests.type, params.type));
    }
    if (params?.routeId) {
      conditions.push(eq(schema.quoteRequests.routeId, params.routeId));
    }
    if (params?.categoryId) {
      conditions.push(eq(schema.quoteRequests.categoryId, params.categoryId));
    }

    return conditions.length > 0 ? and(...conditions) : undefined;
  }

  private withRelations() {
    return {
      route: {
        id: schema.routes.id,
        title: schema.routes.title,
        slug: schema.routes.slug,
      },
      category: {
        id: schema.logisticsCategories.id,
        name: schema.logisticsCategories.name,
        slug: schema.logisticsCategories.slug,
        icon: schema.logisticsCategories.icon,
      },
    };
  }

  async create(data: typeof schema.quoteRequests.$inferInsert) {
    const [row] = await this.db.insert(schema.quoteRequests).values(data).returning();
    return row;
  }

  async findById(id: string) {
    const rel = this.withRelations();
    const [row] = await this.db
      .select({ quoteRequest: schema.quoteRequests, route: rel.route, category: rel.category })
      .from(schema.quoteRequests)
      .leftJoin(schema.routes, eq(schema.quoteRequests.routeId, schema.routes.id))
      .leftJoin(schema.logisticsCategories, eq(schema.quoteRequests.categoryId, schema.logisticsCategories.id))
      .where(eq(schema.quoteRequests.id, id));

    if (!row) return null;
    return {
      ...row.quoteRequest,
      route: row.route?.id ? row.route : undefined,
      category: row.category?.id ? row.category : undefined,
    };
  }

  async findByTrackingCode(trackingCode: string) {
    const rel = this.withRelations();
    const [row] = await this.db
      .select({ quoteRequest: schema.quoteRequests, route: rel.route, category: rel.category })
      .from(schema.quoteRequests)
      .leftJoin(schema.routes, eq(schema.quoteRequests.routeId, schema.routes.id))
      .leftJoin(schema.logisticsCategories, eq(schema.quoteRequests.categoryId, schema.logisticsCategories.id))
      .where(eq(schema.quoteRequests.trackingCode, trackingCode));

    if (!row) return null;
    return {
      ...row.quoteRequest,
      route: row.route?.id ? row.route : undefined,
      category: row.category?.id ? row.category : undefined,
    };
  }

  async findAll(params?: QuoteRequestFilters) {
    const rel = this.withRelations();
    const rows = await this.db
      .select({ quoteRequest: schema.quoteRequests, route: rel.route, category: rel.category })
      .from(schema.quoteRequests)
      .leftJoin(schema.routes, eq(schema.quoteRequests.routeId, schema.routes.id))
      .leftJoin(schema.logisticsCategories, eq(schema.quoteRequests.categoryId, schema.logisticsCategories.id))
      .where(this.buildConditions(params))
      .orderBy(desc(schema.quoteRequests.createdAt))
      .limit(params?.take || 10)
      .offset(params?.skip || 0);

    return rows.map((row) => ({
      ...row.quoteRequest,
      route: row.route?.id ? row.route : undefined,
      category: row.category?.id ? row.category : undefined,
    }));
  }

  async count(params?: QuoteRequestFilters) {
    const [result] = await this.db
      .select({ count: sql<number>`count(*)` })
      .from(schema.quoteRequests)
      .where(this.buildConditions(params));

    return Number(result.count);
  }

  async update(id: string, data: Partial<typeof schema.quoteRequests.$inferInsert>) {
    const [row] = await this.db
      .update(schema.quoteRequests)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(schema.quoteRequests.id, id))
      .returning();

    return row;
  }

  async delete(id: string) {
    const [row] = await this.db
      .delete(schema.quoteRequests)
      .where(eq(schema.quoteRequests.id, id))
      .returning();

    return row;
  }

  async addStatusHistory(quoteRequestId: string, status: QuoteRequestStatusValue, notes?: string) {
    const [row] = await this.db
      .insert(schema.quoteRequestStatusHistory)
      .values({ quoteRequestId, status, notes })
      .returning();
    return row;
  }

  async findStatusHistory(quoteRequestId: string) {
    return this.db
      .select()
      .from(schema.quoteRequestStatusHistory)
      .where(eq(schema.quoteRequestStatusHistory.quoteRequestId, quoteRequestId))
      .orderBy(asc(schema.quoteRequestStatusHistory.createdAt));
  }
}
