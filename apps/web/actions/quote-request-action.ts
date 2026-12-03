"use server";

import { apiClient } from "@/lib/api-client";
import { API_ROUTES } from "@/config/api-routes";
import type { QuoteRequest } from "@/types/quote-request";

/** Payload shape mirrors the API's CreateQuoteRequestDto exactly. */
export interface CreateQuoteRequestPayload {
  type?: "DOMESTIC" | "INTERNATIONAL";
  origin: string;
  destination: string;
  originCoverageId?: string;
  destinationCoverageId?: string;
  categoryId?: string;
  routeId?: string;
  cargoType?: string;
  weightKg?: number;
  dimensions?: string;
  pieces?: number;
  readyDate?: string;
  codAmount?: number;
  incoterm?: string;
  cargoValue?: number;
  cargoCurrency?: string;
  customsHelpNeeded?: boolean;
  senderName: string;
  senderPhone: string;
  senderEmail?: string;
  senderCompany?: string;
  pickupAddress?: string;
  deliveryAddress?: string;
  notes?: string;
}

export async function createQuoteRequest(
  payload: CreateQuoteRequestPayload
): Promise<{ success: boolean; message: string }> {
  try {
    const response = await apiClient<{ success: boolean; message: string }>(
      API_ROUTES.QUOTE_REQUEST,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );
    return {
      success: true,
      message:
        response?.message || "Quote request submitted successfully.",
    };
  } catch (error) {
    const message =
      error && typeof error === "object" && "message" in error
        ? String((error as { message: unknown }).message)
        : "Failed to submit the quote request. Please try again.";
    console.error("Error creating quote request:", error);
    return { success: false, message };
  }
}

/** Public tracking lookup — returns null when the code is unknown. */
export async function trackQuoteRequest(
  trackingCode: string
): Promise<QuoteRequest | null> {
  try {
    const response = await apiClient<{ data: QuoteRequest }>(
      `${API_ROUTES.QUOTE_REQUEST}/track/${encodeURIComponent(trackingCode.trim())}`,
      { cache: "no-store" }
    );

    if (!response || !response.data) return null;
    return response.data;
  } catch (error) {
    console.error("Error tracking quote request:", error);
    return null;
  }
}
