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

export interface GetRoutesParams {
  skip?: number;
  take?: number;
  search?: string;
  originId?: string;
  destinationId?: string;
  categoryId?: string;
  mode?: string;
  featured?: boolean;
}

export interface RoutesResult {
  routes: LogisticRoute[];
  total: number;
  hasMore: boolean;
}

interface RoutesApiResponse {
  success: boolean;
  data: LogisticRoute[];
  total: number;
  hasMore: boolean;
}

/** Public route list — the API only returns active routes here. */
export async function getRoutes(
  params?: GetRoutesParams
): Promise<RoutesResult> {
  try {
    const searchParams = new URLSearchParams();
    searchParams.set("skip", String(params?.skip ?? 0));
    searchParams.set("take", String(params?.take ?? 12));
    if (params?.search) searchParams.set("search", params.search);
    if (params?.originId) searchParams.set("originId", params.originId);
    if (params?.destinationId)
      searchParams.set("destinationId", params.destinationId);
    if (params?.categoryId) searchParams.set("categoryId", params.categoryId);
    if (params?.mode) searchParams.set("mode", params.mode);
    if (params?.featured !== undefined)
      searchParams.set("featured", String(params.featured));

    const response = await apiClient<RoutesApiResponse>(
      `${API_ROUTES.ROUTE}?${searchParams.toString()}`,
      { next: { tags: ["routes"] } }
    );

    if (!response || !response.data)
      return { routes: [], total: 0, hasMore: false };
    return {
      routes: response.data || [],
      total: response.total || 0,
      hasMore: response.hasMore || false,
    };
  } catch (error) {
    console.error("Error fetching routes:", error);
    return { routes: [], total: 0, hasMore: false };
  }
}

export async function getRouteBySlug(
  slug: string
): Promise<LogisticRoute | null> {
  try {
    const response = await apiClient<{ data: LogisticRoute }>(
      `${API_ROUTES.ROUTE}/slug/${slug}`,
      { next: { tags: [`route-${slug}`, "routes"] } }
    );

    if (!response || !response.data) return null;
    return response.data;
  } catch (error) {
    console.error("Error fetching route by slug:", error);
    return null;
  }
}

export async function getSimilarRoutes(
  slug: string
): Promise<LogisticRoute[]> {
  try {
    const response = await apiClient<{ data: LogisticRoute[] }>(
      `${API_ROUTES.ROUTE}/slug/${slug}/similar`,
      { next: { tags: [`route-similar-${slug}`, "routes"] } }
    );

    if (!response || !response.data) return [];
    return response.data || [];
  } catch (error) {
    console.error("Error fetching similar routes:", error);
    return [];
  }
}
