import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, Clock, Star } from "lucide-react";
import type { LogisticRoute } from "@/types/route";

export const MODE_LABELS: Record<string, string> = {
  ROAD: "Road Freight",
  AIR: "Air Freight",
  SEA: "Sea Freight",
  COURIER: "Courier",
  MULTIMODAL: "Multimodal",
};

export function formatMoney(value?: string, currency = "NPR"): string | null {
  if (value === undefined || value === null || value === "") return null;
  const num = Number(value);
  if (Number.isNaN(num)) return null;
  return `${currency} ${num.toLocaleString("en-US", {
    maximumFractionDigits: 2,
  })}`;
}

export function RouteCard({ route }: { route: LogisticRoute }) {
  const price = formatMoney(route.startingPricePerKg, route.currency);

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-xs ring-1 ring-gray-950/5 transition-all duration-300 hover:shadow-xs hover:-translate-y-0.5">
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primarymain/5 px-3 py-1 text-xs font-semibold text-primarymain">
            {MODE_LABELS[route.mode] || route.mode}
          </span>
          {route.featured && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-secondarymain">
              <Star className="h-3.5 w-3.5 fill-secondarymain" />
              Featured
            </span>
          )}
        </div>

        <div className="mt-5 flex items-center gap-2 text-base font-bold tracking-tight text-gray-900">
          <span>{route.origin?.name || "Origin"}</span>
          <ArrowRight className="h-4 w-4 shrink-0 text-secondarymain" />
          <span>{route.destination?.name || "Destination"}</span>
        </div>
        <p className="mt-1.5 line-clamp-1 text-sm text-gray-500">
          {route.title}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-gray-500">
          {route.transitTime && (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-secondarymain" />
              {route.transitTime}
            </span>
          )}
          {route.codAvailable && (
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck className="h-3.5 w-3.5 text-secondarymain" />
              COD Available
            </span>
          )}
          {route.category?.name && <span>{route.category.name}</span>}
        </div>

        <div className="min-h-6 flex-1" />
        <div className="flex items-end justify-between border-t border-gray-100 pt-5">

          <div>
            {price ? (
              <>
                <p className="text-lg font-extrabold text-primarymain">
                  {price}
                  <span className="text-xs font-semibold text-gray-400">
                    {" "}
                    / kg
                  </span>
                </p>
                <p className="text-xs text-gray-400">Starting rate</p>
              </>
            ) : (
              <p className="text-sm font-semibold text-primarymain">
                Price on request
              </p>
            )}
          </div>
          <Link
            href={`/routes/${route.slug}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondarymain text-white shadow-xs transition-all duration-300 group-hover:scale-110"
            aria-label={`View route ${route.title}`}
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
