import { BaseEntity } from "./base-entity";

export type RouteMode = "ROAD" | "AIR" | "SEA" | "COURIER" | "MULTIMODAL";
export type RouteStatus = "draft" | "active" | "expired" | "closed";

export interface RouteCoverageSummary {
  id: string;
  name: string;
  slug: string;
  type: string;
  region?: string;
  imageKey?: string;
}

export interface RouteCategorySummary {
  id: string;
  name: string;
  slug: string;
  icon?: string;
}

export interface LogisticRoute extends BaseEntity {
  title: string;
  slug: string;
  originId: string;
  destinationId: string;
  categoryId?: string;
  mode: RouteMode;
  transitTime?: string;
  startingPricePerKg?: string;
  minCharge?: string;
  currency: string;
  codAvailable: boolean;
  description?: string;
  includedServices?: string[];
  featured: boolean;
  status: RouteStatus;
  origin?: RouteCoverageSummary;
  destination?: RouteCoverageSummary;
  category?: RouteCategorySummary;
}
