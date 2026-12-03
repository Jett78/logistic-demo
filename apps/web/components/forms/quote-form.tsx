"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2, PackageCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { showError } from "@/lib/toast-helper";
import {
  createQuoteRequest,
  type CreateQuoteRequestPayload,
} from "@/actions/quote-request-action";
import type { CoverageArea } from "@/types/coverage-area";
import type { LogisticsCategory } from "@/types/logistics-category";

export interface QuotePrefill {
  routeId?: string;
  origin?: string;
  destination?: string;
  originCoverageId?: string;
  destinationCoverageId?: string;
  categoryId?: string;
  type?: "DOMESTIC" | "INTERNATIONAL";
}

interface QuoteFormProps {
  categories?: LogisticsCategory[];
  coverageAreas?: CoverageArea[];
  prefill?: QuotePrefill;
  variant?: "full" | "compact";
  dark?: boolean;
}

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-secondarymain focus:bg-white focus:ring-2 focus:ring-secondarymain/20";
const labelClass = "mb-1.5 block text-sm font-semibold text-gray-700";

function toNumber(value: string): number | undefined {
  if (!value.trim()) return undefined;
  const num = Number(value);
  return Number.isNaN(num) ? undefined : num;
}

export function QuoteForm({
  categories = [],
  coverageAreas = [],
  prefill,
  variant = "full",
  dark = false,
}: QuoteFormProps) {
  const compact = variant === "compact";
  const [type, setType] = React.useState<"DOMESTIC" | "INTERNATIONAL">(
    prefill?.type || "DOMESTIC"
  );
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [form, setForm] = React.useState({
    origin: prefill?.origin || "",
    destination: prefill?.destination || "",
    originCoverageId: prefill?.originCoverageId || "",
    destinationCoverageId: prefill?.destinationCoverageId || "",
    categoryId: prefill?.categoryId || "",
    cargoType: "",
    weightKg: "",
    dimensions: "",
    pieces: "",
    readyDate: "",
    codAmount: "",
    incoterm: "",
    cargoValue: "",
    cargoCurrency: "NPR",
    customsHelpNeeded: false,
    senderName: "",
    senderPhone: "",
    senderEmail: "",
    senderCompany: "",
    pickupAddress: "",
    deliveryAddress: "",
    notes: "",
  });

  const set = (key: keyof typeof form) => (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  // When a coverage area is picked from the dropdown, also fill the
  // matching free-text lane field the API requires.
  const setCoverage = (which: "origin" | "destination") => (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const area = coverageAreas.find((a) => a.id === e.target.value);
    setForm((prev) => ({
      ...prev,
      [`${which}CoverageId`]: e.target.value,
      [which]: area ? area.name : prev[which],
    }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload: CreateQuoteRequestPayload = {
        type,
        origin: form.origin.trim(),
        destination: form.destination.trim(),
        originCoverageId: form.originCoverageId || undefined,
        destinationCoverageId: form.destinationCoverageId || undefined,
        categoryId: form.categoryId || undefined,
        routeId: prefill?.routeId,
        cargoType: form.cargoType.trim() || undefined,
        weightKg: toNumber(form.weightKg),
        dimensions: form.dimensions.trim() || undefined,
        pieces: toNumber(form.pieces),
        readyDate: form.readyDate || undefined,
        senderName: form.senderName.trim(),
        senderPhone: form.senderPhone.trim(),
        senderEmail: form.senderEmail.trim() || undefined,
        senderCompany: form.senderCompany.trim() || undefined,
        pickupAddress: form.pickupAddress.trim() || undefined,
        deliveryAddress: form.deliveryAddress.trim() || undefined,
        notes: form.notes.trim() || undefined,
        ...(type === "DOMESTIC"
          ? { codAmount: toNumber(form.codAmount) }
          : {
              incoterm: form.incoterm.trim() || undefined,
              cargoValue: toNumber(form.cargoValue),
              cargoCurrency: form.cargoCurrency || "NPR",
              customsHelpNeeded: form.customsHelpNeeded,
            }),
      };

      const result = await createQuoteRequest(payload);
      if (result.success) {
        setSubmitted(true);
      } else {
        showError(result.message);
      }
    } catch {
      showError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        className={cn(
          "rounded-2xl p-8 text-center",
          dark ? "bg-white/10 text-white" : "bg-white text-gray-900 shadow-xs ring-1 ring-gray-950/5"
        )}
      >
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondarymain/15">
          <PackageCheck className="h-7 w-7 text-secondarymain" />
        </span>
        <h3 className="mt-5 text-xl font-bold">Quote request received</h3>
        <p
          className={cn(
            "mx-auto mt-3 max-w-md text-sm leading-relaxed",
            dark ? "text-white/75" : "text-gray-500"
          )}
        >
          Thank you — our team will review your shipment details and contact
          you with a quote. Once your shipment is confirmed, you will receive
          a tracking code (<span className="font-semibold">LOG-…</span>) so
          you can follow it on the{" "}
          <Link href="/track" className="font-semibold text-secondarymain underline underline-offset-4">
            Track page
          </Link>
          .
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-secondarymain px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:scale-[1.02]"
        >
          Send another request
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {/* Domestic / International switch */}
      <div
        className={cn(
          "grid grid-cols-2 gap-1 rounded-full p-1",
          dark ? "bg-white/10" : "bg-gray-100"
        )}
      >
        {(["DOMESTIC", "INTERNATIONAL"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setType(t)}
            className={cn(
              "rounded-full px-4 py-2.5 text-sm font-semibold capitalize transition-all duration-200",
              type === t
                ? "bg-secondarymain text-white shadow-xs"
                : dark
                  ? "text-white/70 hover:text-white"
                  : "text-gray-500 hover:text-gray-900"
            )}
          >
            {t === "DOMESTIC" ? "Domestic (Nepal)" : "International"}
          </button>
        ))}
      </div>

      {/* Lane */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass}>
            From (Origin) <span className="text-secondarymain">*</span>
          </label>
          {coverageAreas.length > 0 && (
            <select
              value={form.originCoverageId}
              onChange={setCoverage("origin")}
              className={cn(inputClass, "mb-2")}
            >
              <option value="">Select coverage area…</option>
              {coverageAreas.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} ({a.type === "DOMESTIC" ? "Domestic" : "International"})
                </option>
              ))}
            </select>
          )}
          <input
            value={form.origin}
            onChange={set("origin")}
            placeholder="e.g. Kathmandu"
            required
            minLength={2}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>
            To (Destination) <span className="text-secondarymain">*</span>
          </label>
          {coverageAreas.length > 0 && (
            <select
              value={form.destinationCoverageId}
              onChange={setCoverage("destination")}
              className={cn(inputClass, "mb-2")}
            >
              <option value="">Select coverage area…</option>
              {coverageAreas.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} ({a.type === "DOMESTIC" ? "Domestic" : "International"})
                </option>
              ))}
            </select>
          )}
          <input
            value={form.destination}
            onChange={set("destination")}
            placeholder="e.g. Pokhara"
            required
            minLength={2}
            className={inputClass}
          />
        </div>
      </div>

      {!compact && (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Service / Category</label>
              <select
                value={form.categoryId}
                onChange={set("categoryId")}
                className={inputClass}
              >
                <option value="">Select a service…</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Cargo Type</label>
              <input
                value={form.cargoType}
                onChange={set("cargoType")}
                placeholder="e.g. Garments / cartons"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-4">
            <div>
              <label className={labelClass}>Weight (kg)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.weightKg}
                onChange={set("weightKg")}
                placeholder="120"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Pieces</label>
              <input
                type="number"
                min="1"
                step="1"
                value={form.pieces}
                onChange={set("pieces")}
                placeholder="25"
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>Dimensions</label>
              <input
                value={form.dimensions}
                onChange={set("dimensions")}
                placeholder="120 x 80 x 60 cm"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Ready Date</label>
              <input
                type="date"
                value={form.readyDate}
                onChange={set("readyDate")}
                className={inputClass}
              />
            </div>
            {type === "DOMESTIC" ? (
              <div>
                <label className={labelClass}>COD Amount (NPR)</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.codAmount}
                  onChange={set("codAmount")}
                  placeholder="Amount to collect on delivery"
                  className={inputClass}
                />
              </div>
            ) : (
              <div>
                <label className={labelClass}>Incoterm</label>
                <input
                  value={form.incoterm}
                  onChange={set("incoterm")}
                  placeholder="e.g. FOB, CIF, DDP"
                  className={inputClass}
                />
              </div>
            )}
          </div>

          {type === "INTERNATIONAL" && (
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Declared Cargo Value</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.cargoValue}
                    onChange={set("cargoValue")}
                    placeholder="250000"
                    className={inputClass}
                  />
                  <select
                    value={form.cargoCurrency}
                    onChange={set("cargoCurrency")}
                    className={cn(inputClass, "w-28 shrink-0")}
                  >
                    {["NPR", "USD", "EUR", "INR", "AED"].map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <label className="flex items-end gap-3 pb-1">
                <input
                  type="checkbox"
                  checked={form.customsHelpNeeded}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      customsHelpNeeded: e.target.checked,
                    }))
                  }
                  className="h-5 w-5 rounded accent-secondarymain"
                />
                <span className="text-sm font-medium text-gray-700">
                  I need help with customs clearance
                </span>
              </label>
            </div>
          )}
        </>
      )}

      {/* Sender */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass}>
            Your Name <span className="text-secondarymain">*</span>
          </label>
          <input
            value={form.senderName}
            onChange={set("senderName")}
            placeholder="Full name"
            required
            minLength={3}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>
            Phone <span className="text-secondarymain">*</span>
          </label>
          <input
            value={form.senderPhone}
            onChange={set("senderPhone")}
            placeholder="+977-98XXXXXXXX"
            required
            minLength={7}
            className={inputClass}
          />
        </div>
      </div>

      {!compact && (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Email</label>
              <input
                type="email"
                value={form.senderEmail}
                onChange={set("senderEmail")}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Company</label>
              <input
                value={form.senderCompany}
                onChange={set("senderCompany")}
                placeholder="Company / shop name"
                className={inputClass}
              />
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Pickup Address</label>
              <input
                value={form.pickupAddress}
                onChange={set("pickupAddress")}
                placeholder="Street, area, city"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Delivery Address</label>
              <input
                value={form.deliveryAddress}
                onChange={set("deliveryAddress")}
                placeholder="Street, area, city"
                className={inputClass}
              />
            </div>
          </div>
          <div>
            <label className={labelClass}>Notes</label>
            <textarea
              value={form.notes}
              onChange={set("notes")}
              rows={3}
              placeholder="Anything we should know — fragile goods, timing, access…"
              className={inputClass}
            />
          </div>
        </>
      )}

      {compact && (
        <div>
          <label className={labelClass}>Cargo Type</label>
          <input
            value={form.cargoType}
            onChange={set("cargoType")}
            placeholder="e.g. Documents, garments, machinery"
            className={inputClass}
          />
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-secondarymain px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            <CheckCircle2 className="h-4 w-4" />
            Request a Quote
          </>
        )}
      </button>
    </form>
  );
}
