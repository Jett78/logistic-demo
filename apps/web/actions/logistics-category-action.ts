"use server";

import { apiClient } from "@/lib/api-client";
import { API_ROUTES } from "@/config/api-routes";
import type { LogisticsCategory } from "@/types/logistics-category";

export async function getLogisticsCategoryById(
  id: string
): Promise<LogisticsCategory | null> {
  try {
    const response = await apiClient<{ data: LogisticsCategory }>(
      `${API_ROUTES.LOGISTICS_CATEGORY}/${id}`,
      { next: { tags: [`logistics-category-${id}`] } }
    );

    if (!response || !response.data) return null;
    return response.data;
  } catch (error) {
    console.error("Error fetching logistics category:", error);
    return null;
  }
}

interface CategoriesApiResponse {
  success: boolean;
  data: LogisticsCategory[];
  total: number;
}

/** Public category list (active only), used for tiles and filters. */
export async function getLogisticsCategories(): Promise<LogisticsCategory[]> {
  try {
    const response = await apiClient<CategoriesApiResponse>(
      `${API_ROUTES.LOGISTICS_CATEGORY}?take=50&isActive=true`,
      { next: { tags: ["logistics-categories"] } }
    );

    if (!response || !response.data) return [];
    return (response.data || [])
      .filter((c) => c.isActive)
      .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  } catch (error) {
    console.error("Error fetching logistics categories:", error);
    return [];
  }
}
