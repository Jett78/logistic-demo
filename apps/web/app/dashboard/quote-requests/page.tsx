"use client";

import { useState } from "react";
import DashboardHeading from "@/components/dashboard/dashboard-heading";
import DataTable, { Column } from "@/components/dashboard/data-table";
import DashboardPagination from "@/components/dashboard/dashboard-pagination";
import { Search, Mail, Phone, Eye, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCrud } from "@/hooks/useCRUD";
import { API_ROUTES } from "@/config/api-routes";
import { DeleteButton } from "@/components/dashboard/delete-button";
import { useDebounce } from "@/hooks/useDebounce";
import QuoteRequestModal, {
  QUOTE_REQUEST_STATUSES,
  quoteRequestStatusStyles,
  statusLabel,
} from "./quote-request-modal";
import type { QuoteRequest } from "@/types/quote-request";

const PAGE_SIZE = 10;

const TYPES = ["DOMESTIC", "INTERNATIONAL"] as const;

const filterSelectClassName =
  "h-11 rounded-md border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all";

export default function QuoteRequestsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);
  const [selectedRequest, setSelectedRequest] = useState<QuoteRequest | null>(null);
  const debouncedSearch = useDebounce(search);

  const { getAllPaginated } = useCrud<QuoteRequest>({
    endpoint: API_ROUTES.QUOTE_REQUEST,
    queryKey: "quote-requests",
    isAuthenticated: true,
  });

  const { data, isLoading, isError, error } = getAllPaginated({
    take: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
    ...(debouncedSearch ? { search: debouncedSearch } : {}),
    ...(status ? { status } : {}),
    ...(type ? { type } : {}),
  });

  const quoteRequests = data?.items || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / PAGE_SIZE);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const columns: Column<QuoteRequest>[] = [
    {
      key: "senderName",
      label: "Sender",
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-sm border border-slate-200">
            {row.senderName.charAt(0).toUpperCase()}
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-slate-900 leading-none">
              {row.senderName}
            </span>
            {row.senderEmail && (
              <div className="flex items-center gap-1 mt-1">
                <Mail className="size-3 text-slate-400" />
                <span className="text-[10px] text-slate-400 font-medium">
                  {row.senderEmail}
                </span>
              </div>
            )}
            <div className="flex items-center gap-1 mt-0.5">
              <Phone className="size-3 text-slate-400" />
              <span className="text-[10px] text-slate-400 font-medium">
                {row.senderPhone}
              </span>
            </div>
          </div>
        </div>
      ),
    },
    {
      key: "origin",
      label: "Lane",
      render: (row) => (
        <div className="flex flex-col">
          <span className="text-xs font-medium text-slate-700 flex items-center gap-1">
            {row.origin}
            <ArrowRight className="size-3 text-slate-400" />
            {row.destination}
          </span>
          <span className="text-[10px] text-slate-400 font-medium mt-0.5">
            {row.type.charAt(0) + row.type.slice(1).toLowerCase()}
            {row.route ? ` · ${row.route.title}` : ""}
          </span>
        </div>
      ),
    },
    {
      key: "cargoType",
      label: "Cargo",
      render: (row) => (
        <div className="flex flex-col">
          <span className="text-xs font-medium text-slate-700">
            {row.cargoType || "—"}
          </span>
          {row.weightKg && (
            <span className="text-[10px] text-slate-400 font-medium mt-0.5">
              {Number(row.weightKg).toLocaleString()} kg
              {row.pieces ? ` · ${row.pieces} pcs` : ""}
            </span>
          )}
        </div>
      ),
    },
    {
      key: "trackingCode",
      label: "Tracking Code",
      render: (row) =>
        row.trackingCode ? (
          <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-1 font-mono text-[11px] font-bold text-slate-700">
            {row.trackingCode}
          </span>
        ) : (
          <span className="text-xs text-slate-400">—</span>
        ),
    },
    {
      key: "status",
      label: "Status",
      render: (row) => (
        <span
          className={`inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-widest ${
            quoteRequestStatusStyles[row.status] || "bg-slate-100 text-slate-500"
          }`}
        >
          {statusLabel(row.status)}
        </span>
      ),
    },
    {
      key: "createdAt",
      label: "Requested On",
      render: (row) => (
        <span className="text-xs font-medium text-slate-700">
          {new Date(row.createdAt as unknown as string).toLocaleDateString()}
        </span>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      className: "text-right",
      render: (row) => (
        <div className="flex items-center justify-end gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSelectedRequest(row)}
            className="h-8 px-3"
          >
            <Eye className="size-3.5 mr-1" />
            View
          </Button>
          <DeleteButton
            id={row.id}
            endpoint={API_ROUTES.QUOTE_REQUEST}
            queryKey="quote-requests"
            entityName="quote request"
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
        title="Quote Requests"
        description="Manage shipment quote requests submitted from the public site."
      />

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
          <Input
            placeholder="Search by sender, phone or lane..."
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
          {QUOTE_REQUEST_STATUSES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setPage(1);
          }}
          className={filterSelectClassName}
        >
          <option value="">All Types</option>
          {TYPES.map((t) => (
            <option key={t} value={t}>
              {t.charAt(0) + t.slice(1).toLowerCase()}
            </option>
          ))}
        </select>
      </div>

      <DataTable
        columns={columns}
        data={quoteRequests}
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

      <QuoteRequestModal
        quoteRequest={selectedRequest}
        onClose={() => setSelectedRequest(null)}
      />
    </div>
  );
}
