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
