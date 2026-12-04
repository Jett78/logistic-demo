import { Suspense } from "react";
import type { Metadata } from "next";
import { Route as RouteIcon } from "lucide-react";
import { getRoutes } from "@/actions/route-action";
import { getCoverageAreas } from "@/actions/coverage-area-action";
import { getLogisticsCategories } from "@/actions/logistics-category-action";
import { getPageSeoForMetadata } from "@/actions/page-seo-action";
import { PageHero } from "@/components/sections/page-hero";
import { HERO_IMAGES } from "@/lib/site";
import { RouteCard } from "@/components/cards/route-card";
import NoData from "@/components/no-data";
import { RouteFilters } from "./route-filters";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeoForMetadata("/routes");

  return {
    title: seo?.metaTitle ?? "Routes & Rates",
    description:
      seo?.metaDescription ??
      "Domestic and international freight routes with transit times and starting rates per kg.",
    openGraph: {
      title: seo?.ogTitle ?? seo?.metaTitle ?? "Routes & Rates",
      description: seo?.ogDescription ?? seo?.metaDescription ?? "",
      images: seo?.ogImageKey ? [{ url: seo.ogImageKey }] : [],
    },
  };
}

interface RoutesPageProps {
  searchParams: Promise<{
    search?: string;
    originId?: string;
    destinationId?: string;
    categoryId?: string;
    mode?: string;
    featured?: string;
  }>;
}

export default async function RoutesPage({ searchParams }: RoutesPageProps) {
  const params = await searchParams;

  const [result, coverage, categories] = await Promise.all([
    getRoutes({
      take: 24,
      search: params.search,
      originId: params.originId,
      destinationId: params.destinationId,
      categoryId: params.categoryId,
      mode: params.mode,
      featured: params.featured === "true" ? true : undefined,
    }),
    getCoverageAreas({ take: 100, isActive: true }),
    getLogisticsCategories(),
  ]);

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <PageHero
        image={HERO_IMAGES.truck}
        breadcrumb="Routes"
        eyebrow="Routes & Rates"
        icon={RouteIcon}
        title={
          <>
            Freight routes, <span className="text-secondarymain">clear rates</span>
          </>
        }
        description="Published lanes with transit times and starting rates per kilogram. Final quotes are confirmed against your cargo's exact weight and dimensions."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <Suspense>
          <RouteFilters
            coverageAreas={coverage.coverageAreas}
            categories={categories}
          />
        </Suspense>

        <p className="mt-8 text-sm font-medium text-gray-500">
          {result.total} route{result.total === 1 ? "" : "s"} found
        </p>

        {result.routes.length > 0 ? (
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {result.routes.map((route) => (
              <RouteCard key={route.id} route={route} />
            ))}
          </div>
        ) : (
          <div className="mt-5">
            <NoData title="routes matching your filters" />
          </div>
        )}
      </section>
    </div>
  );
}
