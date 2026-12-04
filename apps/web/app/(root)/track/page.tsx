import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  PackageSearch,
  PackageX,
  XCircle,
} from "lucide-react";
import { trackQuoteRequest } from "@/actions/quote-request-action";
import { getPageSeoForMetadata } from "@/actions/page-seo-action";
import { TrackingForm } from "@/components/forms/tracking-form";
import { PageHero } from "@/components/sections/page-hero";
import { HERO_IMAGES } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { QuoteRequestStatus } from "@/types/quote-request";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeoForMetadata("/track");

  return {
    title: seo?.metaTitle ?? "Track Your Shipment",
    description:
      seo?.metaDescription ??
      "Enter your LOG- tracking code to see the live status of your shipment.",
    openGraph: {
      title: seo?.ogTitle ?? seo?.metaTitle ?? "Track Your Shipment",
      description: seo?.ogDescription ?? seo?.metaDescription ?? "",
      images: seo?.ogImageKey ? [{ url: seo.ogImageKey }] : [],
    },
  };
}

const STATUS_LABELS: Record<QuoteRequestStatus, string> = {
  NEW: "Request Received",
  QUOTED: "Quoted",
  CONFIRMED: "Confirmed",
  PICKED_UP: "Picked Up",
  IN_TRANSIT: "In Transit",
  OUT_FOR_DELIVERY: "Out for Delivery",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

const PRE_PICKUP_STEPS: QuoteRequestStatus[] = ["NEW", "QUOTED", "CONFIRMED"];
const DELIVERY_STEPS: QuoteRequestStatus[] = [
  "PICKED_UP",
  "IN_TRANSIT",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
];

function formatDate(value?: string) {
  if (!value) return "";
  return new Date(value).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

interface TrackPageProps {
  searchParams: Promise<{ code?: string }>;
}

export default async function TrackPage({ searchParams }: TrackPageProps) {
  const { code } = await searchParams;
  const trimmedCode = code?.trim() || "";
  const result = trimmedCode ? await trackQuoteRequest(trimmedCode) : null;
  const searched = trimmedCode.length > 0;

  const status = result?.status;
  const isCancelled = status === "CANCELLED";
  const prePickupIndex = status ? PRE_PICKUP_STEPS.indexOf(status) : -1;
  const deliveryIndex = status ? DELIVERY_STEPS.indexOf(status) : -1;
  const history = [...(result?.history || [])].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <PageHero
        image={HERO_IMAGES.containers}
        breadcrumb="Track Shipment"
        eyebrow="Shipment Tracking"
        icon={PackageSearch}
        title={
          <>
            Track your <span className="text-secondarymain">shipment</span>
          </>
        }
        description="Tracking codes are issued when a shipment is confirmed. Enter yours below to see exactly where things stand."
      />

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <TrackingForm initialCode={trimmedCode} size="large" />

        {/* Not found */}
        {searched && !result && (
          <div className="mt-10 rounded-3xl bg-white p-10 text-center shadow-xs ring-1 ring-gray-950/5">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondarymain/10">
              <PackageX className="h-7 w-7 text-secondarymain" />
            </span>
            <h2 className="mt-5 text-xl font-bold text-gray-900">
              We couldn&apos;t find that tracking code
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-gray-500">
              No shipment matches{" "}
              <span className="font-semibold text-gray-700">{trimmedCode}</span>.
              Check the code on your confirmation and try again — or contact
              us and we&apos;ll look it up for you.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primarymain px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:scale-[1.02]"
            >
              Contact Support
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}

        {/* Result */}
        {result && status && (
          <div className="mt-10 space-y-6">
            <div className="rounded-3xl bg-white p-8 shadow-xs ring-1 ring-gray-950/5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-400">
                    Tracking Code
                  </p>
                  <p className="mt-1 font-mono text-xl font-extrabold text-primarymain">
                    {result.trackingCode}
                  </p>
                  <p className="mt-2 text-sm font-medium text-gray-500">
                    {result.origin} → {result.destination}
                    {result.cargoType ? ` · ${result.cargoType}` : ""}
                  </p>
                </div>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold",
                    isCancelled
                      ? "bg-red-50 text-red-600"
                      : "bg-secondarymain/10 text-secondarymain"
                  )}
                >
                  {isCancelled && <XCircle className="h-4 w-4" />}
                  {STATUS_LABELS[status]}
                </span>
              </div>

              {/* Cancelled */}
              {isCancelled && (
                <p className="mt-6 rounded-2xl bg-red-50 px-5 py-4 text-sm font-medium text-red-600">
                  This shipment request was cancelled. If you believe this is a
                  mistake, please contact our team.
                </p>
              )}

              {/* Pre-pickup progress — shown honestly, shipment not yet moving */}
              {!isCancelled && prePickupIndex >= 0 && (
                <>
                  <div className="mt-9 grid grid-cols-3 gap-3">
                    {PRE_PICKUP_STEPS.map((step, i) => (
                      <div key={step} className="text-center">
                        <div
                          className={cn(
                            "mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold",
                            i < prePickupIndex
                              ? "bg-secondarymain text-white"
                              : i === prePickupIndex
                                ? "bg-primarymain text-white ring-4 ring-secondarymain/25"
                                : "bg-gray-100 text-gray-400"
                          )}
                        >
                          {i < prePickupIndex ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            i + 1
                          )}
                        </div>
                        <p
                          className={cn(
                            "mt-2.5 text-xs font-semibold sm:text-sm",
                            i <= prePickupIndex
                              ? "text-gray-900"
                              : "text-gray-400"
                          )}
                        >
                          {STATUS_LABELS[step]}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-7 rounded-2xl bg-[#F5F7FA] px-5 py-4 text-center text-sm font-medium text-gray-500">
                    Your shipment hasn&apos;t been picked up yet — it will
                    appear on the delivery timeline below as soon as it is.
                  </p>
                </>
              )}

              {/* Delivery timeline */}
              {!isCancelled && deliveryIndex >= 0 && (
                <div className="mt-10">
                  <div className="relative grid grid-cols-4 gap-2">
                    <div className="absolute top-5 right-[12%] left-[12%] border-t-2 border-gray-100" />
                    <div
                      className="absolute top-5 left-[12%] border-t-2 border-secondarymain transition-all"
                      style={{
                        width: `${Math.max(0, (deliveryIndex / (DELIVERY_STEPS.length - 1)) * 76)}%`,
                      }}
                    />
                    {DELIVERY_STEPS.map((step, i) => (
                      <div key={step} className="relative text-center">
                        <div
                          className={cn(
                            "mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold",
                            i < deliveryIndex
                              ? "bg-secondarymain text-white"
                              : i === deliveryIndex
                                ? "bg-primarymain text-white ring-4 ring-secondarymain/25"
                                : "bg-gray-100 text-gray-400"
                          )}
                        >
                          {i < deliveryIndex ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            i + 1
                          )}
                        </div>
                        <p
                          className={cn(
                            "mt-2.5 text-xs font-semibold sm:text-sm",
                            i <= deliveryIndex
                              ? "text-gray-900"
                              : "text-gray-400"
                          )}
                        >
                          {STATUS_LABELS[step]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Shipment facts */}
              <dl className="mt-9 grid gap-4 border-t border-gray-100 pt-7 text-sm sm:grid-cols-3">
                <div>
                  <dt className="font-semibold text-gray-400">Type</dt>
                  <dd className="mt-1 font-bold text-gray-900">
                    {result.type === "INTERNATIONAL"
                      ? "International"
                      : "Domestic (Nepal)"}
                  </dd>
                </div>
                {result.route?.title && (
                  <div>
                    <dt className="font-semibold text-gray-400">Route</dt>
                    <dd className="mt-1 font-bold text-gray-900">
                      {result.route.title}
                    </dd>
                  </div>
                )}
                {result.category?.name && (
                  <div>
                    <dt className="font-semibold text-gray-400">Service</dt>
                    <dd className="mt-1 font-bold text-gray-900">
                      {result.category.name}
                    </dd>
                  </div>
                )}
                {result.weightKg && (
                  <div>
                    <dt className="font-semibold text-gray-400">Weight</dt>
                    <dd className="mt-1 font-bold text-gray-900">
                      {result.weightKg} kg
                    </dd>
                  </div>
                )}
                {result.pieces && (
                  <div>
                    <dt className="font-semibold text-gray-400">Pieces</dt>
                    <dd className="mt-1 font-bold text-gray-900">
                      {result.pieces}
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="font-semibold text-gray-400">Last updated</dt>
                  <dd className="mt-1 font-bold text-gray-900">
                    {formatDate(result.updatedAt?.toString())}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Status history */}
            {history.length > 0 && (
              <div className="rounded-3xl bg-white p-8 shadow-xs ring-1 ring-gray-950/5">
                <h2 className="text-lg font-bold text-gray-900">
                  Status history
                </h2>
                <ol className="mt-6 space-y-0">
                  {history.map((entry, i) => (
                    <li key={entry.id} className="relative flex gap-4 pb-6 last:pb-0">
                      {i < history.length - 1 && (
                        <span className="absolute top-6 left-[9px] h-[calc(100%-20px)] w-px bg-gray-100" />
                      )}
                      <span
                        className={cn(
                          "relative mt-1 h-[19px] w-[19px] shrink-0 rounded-full border-[3px]",
                          i === 0
                            ? "border-secondarymain bg-white"
                            : "border-gray-200 bg-white"
                        )}
                      />
                      <div>
                        <p className="text-sm font-bold text-gray-900">
                          {STATUS_LABELS[entry.status] || entry.status}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-gray-400">
                          {formatDate(entry.createdAt)}
                        </p>
                        {entry.notes && (
                          <p className="mt-1 text-sm text-gray-500">
                            {entry.notes}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        )}

        {/* Empty state */}
        {!searched && (
          <p className="mt-8 text-center text-sm font-medium text-gray-400">
            Don&apos;t have a tracking code yet?{" "}
            <Link href="/quote" className="font-semibold text-secondarymain hover:underline">
              Request a quote
            </Link>{" "}
            — codes are issued as soon as a shipment is confirmed.
          </p>
        )}
      </section>
    </div>
  );
}
