"use client";

import Link from "next/link";
import {
  Users,
  FileText,
  MessageSquare,
  Star,
  Route as RouteIcon,
  MapPinned,
  ClipboardList,
  ClipboardPlus,
  Truck,
  PackageCheck,
} from "lucide-react";
import { StatsCard } from "@/components/dashboard/stats-card";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { useCrud } from "@/hooks/useCRUD";
import { API_ROUTES } from "@/config/api-routes";
import {
  quoteRequestStatusStyles,
  statusLabel,
} from "./quote-requests/quote-request-modal";
import type { QuoteRequest } from "@/types/quote-request";
import type { LogisticRoute } from "@/types/route";
import type { CoverageArea } from "@/types/coverage-area";

interface DashboardStats {
  blogs: number;
  testimonials: number;
  inquiries: number;
  users: number;
  services: number;
  team: number;
  faqs: number;
}

export default function DashboardPage() {
  const { getAll } = useCrud<DashboardStats>({
    endpoint: API_ROUTES.DASHBOARD_STATS,
    queryKey: "dashboard-stats",
    isAuthenticated: true,
  });

  const { getAllPaginated: getRoutes } = useCrud<LogisticRoute>({
    endpoint: `${API_ROUTES.ROUTE}/admin/all`,
    queryKey: "routes",
    isAuthenticated: true,
  });

  const { getAllPaginated: getCoverageAreas } = useCrud<CoverageArea>({
    endpoint: API_ROUTES.COVERAGE_AREA,
    queryKey: "coverage-areas",
    isAuthenticated: true,
  });

  const { getAllPaginated: getQuoteRequests } = useCrud<QuoteRequest>({
    endpoint: API_ROUTES.QUOTE_REQUEST,
    queryKey: "quote-requests",
    isAuthenticated: true,
  });

  const { data } = getAll();
  const stats = data as DashboardStats | undefined;

  const { data: routesData } = getRoutes({ take: 1, skip: 0 });
  const { data: activeRoutesData } = getRoutes({ take: 1, skip: 0, status: "active" });
  const { data: coverageData } = getCoverageAreas({ take: 1, skip: 0 });
  const { data: quoteRequestsData } = getQuoteRequests({ take: 1, skip: 0 });
  const { data: newQuoteRequestsData } = getQuoteRequests({ take: 1, skip: 0, status: "NEW" });
  const { data: inTransitData } = getQuoteRequests({ take: 1, skip: 0, status: "IN_TRANSIT" });
  const { data: deliveredData } = getQuoteRequests({ take: 1, skip: 0, status: "DELIVERED" });

  const { data: latestData, isLoading: latestLoading } = getQuoteRequests({
    take: 5,
    skip: 0,
  });
  const latestQuoteRequests = latestData?.items || [];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-slate-500 mt-1 text-xs">
          Welcome back! Here&apos;s what&apos;s happening with your site today.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard label="Total Routes" value={routesData?.total ?? 0} icon={RouteIcon} />
        <StatsCard label="Active Routes" value={activeRoutesData?.total ?? 0} icon={RouteIcon} />
        <StatsCard label="Coverage Areas" value={coverageData?.total ?? 0} icon={MapPinned} />
        <StatsCard label="Quote Requests" value={quoteRequestsData?.total ?? 0} icon={ClipboardList} />
        <StatsCard label="New Quote Requests" value={newQuoteRequestsData?.total ?? 0} icon={ClipboardPlus} />
        <StatsCard label="In Transit" value={inTransitData?.total ?? 0} icon={Truck} />
        <StatsCard label="Delivered" value={deliveredData?.total ?? 0} icon={PackageCheck} />
        <StatsCard label="Total Blogs" value={stats?.blogs ?? 0} icon={FileText} />
        <StatsCard label="Testimonials" value={stats?.testimonials ?? 0} icon={Star} />
        <StatsCard label="Inquiries" value={stats?.inquiries ?? 0} icon={MessageSquare} />
        <StatsCard label="Total Users" value={stats?.users ?? 0} icon={Users} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-900">Latest Quote Requests</h3>
            <Link
              href="/dashboard/quote-requests"
              className="text-xs font-semibold text-primarymain hover:underline"
            >
              View All
            </Link>
          </div>

          {latestLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-12 rounded-lg bg-slate-100 animate-pulse" />
              ))}
            </div>
          ) : latestQuoteRequests.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">
              No quote requests yet. New shipment requests will appear here.
            </p>
          ) : (
            <div className="space-y-3">
              {latestQuoteRequests.map((request) => (
                <div
                  key={request.id}
                  className="flex items-center gap-3 rounded-lg border border-slate-100 p-3"
                >
                  <div className="size-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-sm border border-slate-200 shrink-0">
                    {request.senderName.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex flex-col min-w-0 flex-1">
                    <span className="text-sm font-bold text-slate-900 leading-none truncate">
                      {request.senderName}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium mt-1 truncate">
                      {request.origin} → {request.destination}
                      {request.trackingCode ? ` · ${request.trackingCode}` : ""}
                    </span>
                  </div>
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-widest shrink-0 ${
                      quoteRequestStatusStyles[request.status] ||
                      "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {statusLabel(request.status)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <QuickActions />
        </div>
      </div>
    </div>
  );
}
