"use client";

import { useState } from "react";
import DashboardHeading from "@/components/dashboard/dashboard-heading";
import DataTable, { Column } from "@/components/dashboard/data-table";
import DashboardPagination from "@/components/dashboard/dashboard-pagination";
import { Search, Star, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useCrud } from "@/hooks/useCRUD";
import { API_ROUTES } from "@/config/api-routes";
import { DeleteButton } from "@/components/dashboard/delete-button";
import { EditButton } from "@/components/dashboard/edit-button";
import { revalidateRoutes } from "@/actions/revalidate-action";
import { useDebounce } from "@/hooks/useDebounce";
import type { LogisticRoute } from "@/types/route";
import type { LogisticsCategory } from "@/types/logistics-category";

const PAGE_SIZE = 10;

const STATUSES = ["draft", "active", "expired", "closed"] as const;
const MODES = ["ROAD", "AIR", "SEA", "COURIER", "MULTIMODAL"] as const;

const statusStyles: Record<string, string> = {
  active: "bg-emerald-50 text-emerald-700",
  draft: "bg-slate-100 text-slate-500",
  expired: "bg-amber-50 text-amber-700",
  closed: "bg-rose-50 text-rose-700",
};

const filterSelectClassName =
  "h-11 rounded-md border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all";

export default function RoutesPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [mode, setMode] = useState("");
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(search);

  const { getAllPaginated } = useCrud<LogisticRoute>({
    endpoint: `${API_ROUTES.ROUTE}/admin/all`,
    queryKey: "routes",
  });

  const { getAllPaginated: getCategories } = useCrud<LogisticsCategory>({
    endpoint: API_ROUTES.LOGISTICS_CATEGORY,
    queryKey: "logistics-categories",
  });

  const { data: categoriesData } = getCategories({ take: 100, skip: 0 });
  const categories = categoriesData?.items || [];

  const { data, isLoading, isError, error } = getAllPaginated({
    take: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
    ...(debouncedSearch ? { search: debouncedSearch } : {}),
    ...(status ? { status } : {}),
    ...(categoryId ? { categoryId } : {}),
    ...(mode ? { mode } : {}),
  });

  const routes = data?.items || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / PAGE_SIZE);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const columns: Column<LogisticRoute>[] = [
    {
      key: "title",
      label: "Route",
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-bold text-slate-900 leading-none flex items-center gap-1.5">
            {row.title}
            {row.featured && (
              <Star className="size-3.5 text-amber-500 fill-amber-500" />
            )}
          </span>
          <span className="text-[10px] text-slate-400 font-medium mt-1 flex items-center gap-1">
            {row.origin?.name || "—"}
            <ArrowRight className="size-3" />
            {row.destination?.name || "—"}
          </span>
        </div>
      ),
    },
    {
      key: "category",
      label: "Category",
      render: (row) => (
        <span className="text-xs font-medium text-slate-700">
          {row.category?.name || "—"}
        </span>
      ),
    },
    {
      key: "mode",
      label: "Mode",
      render: (row) => (
        <span className="inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-widest bg-blue-50 text-blue-700">
          {row.mode}
        </span>
      ),
    },
    {
      key: "startingPricePerKg",
      label: "Price",
      render: (row) => (
        <div className="flex flex-col">
          <span className="text-xs font-medium text-slate-700">
            {row.startingPricePerKg
              ? `${row.currency} ${Number(row.startingPricePerKg).toLocaleString()}/kg`
              : "—"}
          </span>
          {row.minCharge && (
            <span className="text-[10px] text-slate-400 font-medium mt-0.5">
              Min {row.currency} {Number(row.minCharge).toLocaleString()}
            </span>
          )}
        </div>
      ),
    },
    {
      key: "transitTime",
      label: "Transit",
      render: (row) => (
        <span className="text-xs font-medium text-slate-700">
          {row.transitTime || "—"}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (row) => (
        <span
          className={`inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-widest ${
            statusStyles[row.status] || "bg-slate-100 text-slate-500"
          }`}
        >
          {row.status}
        </span>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      className: "text-right",
      render: (row) => (
        <div className="flex items-center justify-end gap-2">
          <EditButton href={`/dashboard/routes/${row.id}/edit`} />
          <DeleteButton
            id={row.id}
            endpoint={API_ROUTES.ROUTE}
            queryKey="routes"
            entityName="route"
            onSuccess={revalidateRoutes}
          />
        </div>
      ),
    },
  ];

  if (isError) {
    return (
      <div className="p-8 text-center text-rose-600 font-bold">
        Error: {(error as Error).message}
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <DashboardHeading
        title="Routes"
        description="Manage route rate cards and the lanes this network runs."
        path="routes"
      />

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
          <Input
            placeholder="Search by title, origin or destination..."
            className="pl-10 h-11 bg-white border-slate-200 rounded-md focus:ring-primary/20 focus:border-primary transition-all font-medium"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
        </div>
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          className={filterSelectClassName}
        >
          <option value="">All Statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>
        <select
          value={categoryId}
          onChange={(e) => {
            setCategoryId(e.target.value);
            setPage(1);
          }}
          className={filterSelectClassName}
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        <select
          value={mode}
          onChange={(e) => {
            setMode(e.target.value);
            setPage(1);
          }}
          className={filterSelectClassName}
        >
          <option value="">All Modes</option>
          {MODES.map((m) => (
            <option key={m} value={m}>
              {m.charAt(0) + m.slice(1).toLowerCase()}
            </option>
          ))}
        </select>
      </div>

      <DataTable
        columns={columns}
        data={routes}
        isLoading={isLoading}
        className="shadow-2xl shadow-slate-200/40"
      />

      {totalPages > 1 && (
        <DashboardPagination
          page={page}
          setPage={setPage}
          totalPages={totalPages}
        />
      )}
    </div>
  );
}
