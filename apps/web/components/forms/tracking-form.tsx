"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { PackageSearch, Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrackingFormProps {
  initialCode?: string;
  size?: "hero" | "large";
  className?: string;
}

/** Pill tracking input — sends the visitor to /track?code=… */
export function TrackingForm({
  initialCode = "",
  size = "hero",
  className,
}: TrackingFormProps) {
  const router = useRouter();
  const [code, setCode] = React.useState(initialCode);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = code.trim();
    if (!trimmed) return;
    router.push(`/track?code=${encodeURIComponent(trimmed)}`);
  };

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        "flex flex-col gap-2 rounded-3xl bg-white p-2 shadow-xs ring-1 ring-gray-950/5 sm:flex-row sm:items-center sm:rounded-full",
        className
      )}
    >
      <label className="flex flex-1 items-center gap-2.5 px-4 py-2">
        <PackageSearch className="h-5 w-5 shrink-0 text-secondarymain" />
        <span className="sr-only">Tracking code</span>
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter your tracking code (e.g. LOG-XXXXXX)"
          className={cn(
            "w-full bg-transparent font-medium text-gray-900 outline-none placeholder:text-gray-400",
            size === "large" ? "py-2 text-base" : "text-sm"
          )}
        />
      </label>
      <button
        type="submit"
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full bg-secondarymain font-semibold text-white shadow-xs transition-all duration-300 hover:scale-[1.02]",
          size === "large" ? "px-8 py-3.5 text-base" : "px-7 py-3 text-sm"
        )}
      >
        <Search className="h-4 w-4" />
        Track Shipment
      </button>
    </form>
  );
}
