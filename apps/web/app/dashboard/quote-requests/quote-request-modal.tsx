"use client";

import { useEffect, useState } from "react";
import {
  X,
  Mail,
  Phone,
  Calendar,
  MessageSquare,
  Package,
  MapPin,
  User,
  Banknote,
  History,
  Hash,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCrud } from "@/hooks/useCRUD";
import { API_ROUTES } from "@/config/api-routes";
import { showSuccess, showError } from "@/lib/toast-helper";
import type { QuoteRequest, QuoteRequestStatus } from "@/types/quote-request";

interface QuoteRequestModalProps {
  quoteRequest: QuoteRequest | null;
  onClose: () => void;
}

export const QUOTE_REQUEST_STATUSES: { value: QuoteRequestStatus; label: string }[] = [
  { value: "NEW", label: "New" },
  { value: "QUOTED", label: "Quoted" },
  { value: "CONFIRMED", label: "Confirmed" },
  { value: "PICKED_UP", label: "Picked Up" },
  { value: "IN_TRANSIT", label: "In Transit" },
  { value: "OUT_FOR_DELIVERY", label: "Out for Delivery" },
  { value: "DELIVERED", label: "Delivered" },
  { value: "CANCELLED", label: "Cancelled" },
];

export const quoteRequestStatusStyles: Record<string, string> = {
  NEW: "bg-blue-50 text-blue-700",
  QUOTED: "bg-amber-50 text-amber-700",
  CONFIRMED: "bg-indigo-50 text-indigo-700",
  PICKED_UP: "bg-purple-50 text-purple-700",
  IN_TRANSIT: "bg-cyan-50 text-cyan-700",
  OUT_FOR_DELIVERY: "bg-teal-50 text-teal-700",
  DELIVERED: "bg-emerald-50 text-emerald-700",
  CANCELLED: "bg-rose-50 text-rose-700",
};

export const statusLabel = (status: string) =>
  QUOTE_REQUEST_STATUSES.find((s) => s.value === status)?.label || status;

const selectClassName =
  "flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary disabled:cursor-not-allowed disabled:opacity-50";

function DetailItem({ label, value }: { label: string; value?: string | number | null }) {
  return (
    <div className="p-3 bg-slate-50 rounded-xl">
      <p className="text-xs text-slate-500 font-medium">{label}</p>
      <p className="text-sm font-semibold text-slate-900 mt-0.5">
        {value !== undefined && value !== null && value !== "" ? value : "—"}
      </p>
    </div>
  );
}

function formatMoney(amount?: string | null, currency?: string) {
  if (amount === undefined || amount === null || amount === "") return undefined;
  return `${currency || "NPR"} ${Number(amount).toLocaleString()}`;
}

export default function QuoteRequestModal({ quoteRequest, onClose }: QuoteRequestModalProps) {
  const [status, setStatus] = useState<string>("");
  const [adminNotes, setAdminNotes] = useState<string>("");

  const { update, getOne } = useCrud<QuoteRequest>({
    endpoint: API_ROUTES.QUOTE_REQUEST,
    queryKey: "quote-requests",
    isAuthenticated: true,
  });

  const { data: detail } = getOne(quoteRequest?.id ?? "");
  const request: QuoteRequest | null = detail ?? quoteRequest;

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  useEffect(() => {
    if (quoteRequest) {
      document.body.style.overflow = "hidden";
      setStatus(quoteRequest.status);
      setAdminNotes(quoteRequest.adminNotes || "");
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [quoteRequest]);

  if (!quoteRequest || !request) return null;

  const handleSave = () => {
    update.mutate(
      {
        id: quoteRequest.id,
        data: { status, adminNotes: adminNotes || undefined } as QuoteRequest,
      },
      {
        onSuccess: (res: any) => {
          if (res?.success) {
            showSuccess("Quote request updated successfully");
            onClose();
          }
        },
        onError: (error: Error) => {
          showError(error.message || "Failed to update quote request");
        },
      }
    );
  };

  const formatDate = (value?: string) =>
    value
      ? new Date(value).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : undefined;

  const history = [...(request.history || [])].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-900">Quote Request Details</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Close"
          >
            <X className="size-5 text-slate-500" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-center gap-4">
            <div className="size-14 rounded-full bg-primarymain flex items-center justify-center text-white text-xl font-bold shadow-lg">
              {request.senderName.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-lg font-bold text-slate-900">{request.senderName}</p>
              <div className="flex items-center gap-2 mt-1">
                <span
                  className={`inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-widest ${
                    quoteRequestStatusStyles[request.status] || "bg-slate-100 text-slate-500"
                  }`}
                >
                  {statusLabel(request.status)}
                </span>
                <span className="inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-widest bg-slate-100 text-slate-600">
                  {request.type}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
              <div className="size-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                <Hash className="size-5 text-primarymain" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Tracking Code</p>
                <p className="text-sm font-semibold text-slate-900">
                  {request.trackingCode || "Issued when the request is confirmed"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
              <div className="size-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                <MapPin className="size-5 text-primarymain" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Lane</p>
                <p className="text-sm font-semibold text-slate-900">
                  {request.origin} → {request.destination}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
              <div className="size-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                <Calendar className="size-5 text-primarymain" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Requested On</p>
                <p className="text-sm font-semibold text-slate-900">
                  {new Date(request.createdAt as unknown as string).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-slate-700 mb-3">
              <Package className="size-4" />
              <span className="text-sm font-semibold">Shipment</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <DetailItem label="Route" value={request.route?.title} />
              <DetailItem label="Category" value={request.category?.name} />
              <DetailItem label="Cargo Type" value={request.cargoType} />
              <DetailItem
                label="Weight"
                value={request.weightKg ? `${Number(request.weightKg).toLocaleString()} kg` : undefined}
              />
              <DetailItem label="Dimensions" value={request.dimensions} />
              <DetailItem label="Pieces" value={request.pieces} />
              <DetailItem label="Ready Date" value={formatDate(request.readyDate)} />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-slate-700 mb-3">
              <Banknote className="size-4" />
              <span className="text-sm font-semibold">Charges & International</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <DetailItem label="COD Amount" value={formatMoney(request.codAmount, "NPR")} />
              <DetailItem label="Incoterm" value={request.incoterm} />
              <DetailItem
                label="Cargo Value"
                value={formatMoney(request.cargoValue, request.cargoCurrency)}
              />
              <DetailItem
                label="Customs Help Needed"
                value={request.customsHelpNeeded ? "Yes" : "No"}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-slate-700 mb-3">
              <User className="size-4" />
              <span className="text-sm font-semibold">Sender</span>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                <div className="size-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <Phone className="size-5 text-primarymain" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Phone</p>
                  <p className="text-sm font-semibold text-slate-900">{request.senderPhone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                <div className="size-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <Mail className="size-5 text-primarymain" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Email</p>
                  <p className="text-sm font-semibold text-slate-900">
                    {request.senderEmail || "—"}
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-3">
              <DetailItem label="Company" value={request.senderCompany} />
              <DetailItem label="Pickup Address" value={request.pickupAddress} />
              <DetailItem label="Delivery Address" value={request.deliveryAddress} />
            </div>
          </div>

          {request.notes && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-slate-700">
                <MessageSquare className="size-4" />
                <span className="text-sm font-semibold">Customer Notes</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl">
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {request.notes}
                </p>
              </div>
            </div>
          )}

          <div>
            <div className="flex items-center gap-2 text-slate-700 mb-3">
              <History className="size-4" />
              <span className="text-sm font-semibold">Status History</span>
            </div>
            {history.length === 0 ? (
              <p className="text-sm text-slate-500">No status history yet.</p>
            ) : (
              <div className="relative ml-2 space-y-4 border-l-2 border-slate-100 pl-6">
                {history.map((entry) => (
                  <div key={entry.id} className="relative">
                    <span className="absolute -left-[31px] top-1 size-2.5 rounded-full bg-primarymain ring-4 ring-white" />
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-widest ${
                          quoteRequestStatusStyles[entry.status] || "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {statusLabel(entry.status)}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium">
                        {new Date(entry.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    {entry.notes && (
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{entry.notes}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-4 border-t border-slate-100 pt-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className={selectClassName}
                >
                  {QUOTE_REQUEST_STATUSES.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <p className="text-xs text-slate-500">
              Moving a request to Confirmed issues its tracking code (LOG-…) automatically.
            </p>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Admin Notes</label>
              <textarea
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                rows={3}
                placeholder="Internal notes about this quote request..."
                className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-slate-100 flex gap-3">
          <Button
            onClick={handleSave}
            disabled={update.isPending}
            className="flex-1 bg-primarymain hover:bg-secondarymain text-white font-semibold"
          >
            {update.isPending ? "Saving..." : "Save Changes"}
          </Button>
          <button
            onClick={onClose}
            className="flex-1 py-2.5 bg-slate-900 text-white font-semibold rounded-md hover:bg-slate-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
