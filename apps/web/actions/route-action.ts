"use server";

import { apiClient } from "@/lib/api-client";
import { API_ROUTES } from "@/config/api-routes";
import type { LogisticRoute } from "@/types/route";

export async function getRouteById(id: string): Promise<LogisticRoute | null> {
  try {
    const response = await apiClient<{ data: LogisticRoute }>(
      `${API_ROUTES.ROUTE}/${id}`,
      { next: { tags: [`route-${id}`] } }
    );

    if (!response || !response.data) return null;
    return response.data;
  } catch (error) {
    console.error("Error fetching route:", error);
    return null;
  }
}
