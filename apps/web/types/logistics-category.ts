import { BaseEntity } from "./base-entity";

export interface LogisticsCategory extends BaseEntity {
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  imageKey?: string;
  sortOrder: number;
  isActive: boolean;
}
