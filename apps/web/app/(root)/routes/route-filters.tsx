"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import type { CoverageArea } from "@/types/coverage-area";
import type { LogisticsCategory } from "@/types/logistics-category";

const MODES = [
  { value: "", label: "All Modes" },
  { value: "ROAD", label: "Road Freight" },
  { value: "AIR", label: "Air Freight" },
  { value: "SEA", label: "Sea Freight" },
  { value: "COURIER", label: "Courier" },
  { value: "MULTIMODAL", label: "Multimodal" },
];

const selectClass =
  "w-full rounded-full border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-xs outline-none transition-all focus:border-secondarymain focus:ring-2 focus:ring-secondarymain/20";

interface RouteFiltersProps {
  coverageAreas: CoverageArea[];
  categories: LogisticsCategory[];
}

export function RouteFilters({ coverageAreas, categories }: RouteFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = React.useState(searchParams.get("search") || "");

  const update = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`/routes?${params.toString()}`, { scroll: false });
  };

  const onSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    update("search", search.trim());
  };

  return (
    <div className="rounded-3xl bg-white p-5 shadow-xs ring-1 ring-gray-950/5 sm:p-6">
      <form
        onSubmit={onSearchSubmit}
        className="flex flex-col gap-2 rounded-3xl bg-gray-50 p-2 ring-1 ring-gray-950/5 sm:flex-row sm:items-center sm:rounded-full"
      >
        <label className="flex flex-1 items-center gap-2.5 px-4 py-1.5">
          <Search className="h-5 w-5 shrink-0 text-secondarymain" />
          <span className="sr-only">Search routes</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by route, city or country…"
            className="w-full bg-transparent text-sm font-medium text-gray-900 outline-none placeholder:text-gray-400"
          />
        </label>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-secondarymain px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:scale-[1.02]"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Search
        </button>
      </form>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <select
          value={searchParams.get("originId") || ""}
          onChange={(e) => update("originId", e.target.value)}
          className={selectClass}
          aria-label="Filter by origin"
        >
          <option value="">All Origins</option>
          {coverageAreas.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
        <select
          value={searchParams.get("destinationId") || ""}
          onChange={(e) => update("destinationId", e.target.value)}
          className={selectClass}
          aria-label="Filter by destination"
        >
          <option value="">All Destinations</option>
          {coverageAreas.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
        <select
          value={searchParams.get("categoryId") || ""}
          onChange={(e) => update("categoryId", e.target.value)}
          className={selectClass}
          aria-label="Filter by category"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          value={searchParams.get("mode") || ""}
          onChange={(e) => update("mode", e.target.value)}
          className={selectClass}
          aria-label="Filter by mode"
        >
          {MODES.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
