import { BaseEntity } from "./base-entity";

export type QuoteRequestType = "DOMESTIC" | "INTERNATIONAL";

export type QuoteRequestStatus =
  | "NEW"
  | "QUOTED"
  | "CONFIRMED"
  | "PICKED_UP"
  | "IN_TRANSIT"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "CANCELLED";

export interface QuoteRequestRouteSummary {
  id: string;
  title: string;
  slug: string;
}

export interface QuoteRequestCategorySummary {
  id: string;
  name: string;
  slug: string;
  icon?: string;
}

export interface QuoteRequestStatusHistory {
  id: string;
  quoteRequestId: string;
  status: QuoteRequestStatus;
  notes?: string;
  createdAt: string;
}

export interface QuoteRequest extends BaseEntity {
  trackingCode?: string;
  type: QuoteRequestType;
  origin: string;
  destination: string;
  originCoverageId?: string;
  destinationCoverageId?: string;
  categoryId?: string;
  routeId?: string;
  cargoType?: string;
  weightKg?: string;
  dimensions?: string;
  pieces?: number;
  readyDate?: string;
  codAmount?: string;
  incoterm?: string;
  cargoValue?: string;
  cargoCurrency: string;
  customsHelpNeeded: boolean;
  senderName: string;
  senderPhone: string;
  senderEmail?: string;
  senderCompany?: string;
  pickupAddress?: string;
  deliveryAddress?: string;
  notes?: string;
  status: QuoteRequestStatus;
  adminNotes?: string;
  route?: QuoteRequestRouteSummary;
  category?: QuoteRequestCategorySummary;
  history?: QuoteRequestStatusHistory[];
}
