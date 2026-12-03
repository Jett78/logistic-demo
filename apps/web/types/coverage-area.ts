import { BaseEntity } from "./base-entity";

export type CoverageAreaType = "DOMESTIC" | "INTERNATIONAL";

export interface CoverageArea extends BaseEntity {
  name: string;
  slug: string;
  type: CoverageAreaType;
  region?: string;
  imageKey?: string;
  transitTime?: string;
  deliveryDays?: number;
  codAvailable: boolean;
  description?: string;
  sortOrder: number;
  isActive: boolean;
}
