"use server";

import { apiClient } from "@/lib/api-client";
import { API_ROUTES } from "@/config/api-routes";
import type { CoverageArea } from "@/types/coverage-area";
import type { PaginatedResponse } from "@/types/base-entity";

export interface CoverageAreasResult {
  coverageAreas: CoverageArea[];
  total: number;
  skip: number;
  take: number;
  hasMore: boolean;
}

const EMPTY_RESULT: CoverageAreasResult = {
  coverageAreas: [],
  total: 0,
  skip: 0,
  take: 10,
  hasMore: false,
};

export async function getCoverageAreas(params?: {
  skip?: number;
  take?: number;
  search?: string;
  type?: string;
  isActive?: boolean;
}): Promise<CoverageAreasResult> {
  try {
    const searchParams = new URLSearchParams();
    if (params?.skip !== undefined) searchParams.set("skip", String(params.skip));
    if (params?.take !== undefined) searchParams.set("take", String(params.take));
    else searchParams.set("take", "10");
    if (params?.search) searchParams.set("search", params.search);
    if (params?.type) searchParams.set("type", params.type);
    if (params?.isActive !== undefined)
      searchParams.set("isActive", String(params.isActive));

    const query = searchParams.toString();
    const url = query ? `${API_ROUTES.COVERAGE_AREA}?${query}` : API_ROUTES.COVERAGE_AREA;

    const response = await apiClient<PaginatedResponse<CoverageArea>>(url, {
      next: { tags: ["coverage-areas"] },
    });

    if (!response || !response.data) return EMPTY_RESULT;
    return {
      coverageAreas: response.data || [],
      total: response.total || 0,
      skip: response.skip || 0,
      take: response.take || 10,
      hasMore: response.hasMore || false,
    };
  } catch (error) {
    console.error("Error fetching coverage areas:", error);
    return EMPTY_RESULT;
  }
}

export async function getCoverageAreaById(id: string): Promise<CoverageArea | null> {
  try {
    const response = await apiClient<{ data: CoverageArea }>(
      `${API_ROUTES.COVERAGE_AREA}/${id}`,
      { next: { tags: [`coverage-area-${id}`] } }
    );

    if (!response || !response.data) return null;
    return response.data;
  } catch (error) {
    console.error("Error fetching coverage area:", error);
    return null;
  }
}
