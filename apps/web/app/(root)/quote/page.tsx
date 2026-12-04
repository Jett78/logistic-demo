import type { Metadata } from "next";
import { ClipboardList, Clock3, PackageCheck, ShieldCheck } from "lucide-react";
import { getCoverageAreas } from "@/actions/coverage-area-action";
import { getLogisticsCategories } from "@/actions/logistics-category-action";
import { getRouteBySlug } from "@/actions/route-action";
import { getPageSeoForMetadata } from "@/actions/page-seo-action";
import { PageHero } from "@/components/sections/page-hero";
import { HERO_IMAGES } from "@/lib/site";
import { QuoteForm, type QuotePrefill } from "@/components/forms/quote-form";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeoForMetadata("/quote");

  return {
    title: seo?.metaTitle ?? "Get a Quote",
    description:
      seo?.metaDescription ??
      "Tell us your lane and cargo — get a clear, itemised logistics quote for domestic and international shipments.",
    openGraph: {
      title: seo?.ogTitle ?? seo?.metaTitle ?? "Get a Quote",
      description: seo?.ogDescription ?? seo?.metaDescription ?? "",
      images: seo?.ogImageKey ? [{ url: seo.ogImageKey }] : [],
    },
  };
}

interface QuotePageProps {
  searchParams: Promise<{
    route?: string;
    routeId?: string;
    origin?: string;
    destination?: string;
    originCoverageId?: string;
    destinationCoverageId?: string;
    categoryId?: string;
    type?: string;
  }>;
}

const ASSURANCES = [
  {
    icon: Clock3,
    title: "Fast, itemised quotes",
    text: "Freight, handling and delivery shown as separate lines — no surprises later.",
  },
  {
    icon: PackageCheck,
    title: "Pickup from your door",
    text: "We collect, pack-check and document your cargo at pickup.",
  },
  {
    icon: ShieldCheck,
    title: "Tracking once confirmed",
    text: "Every confirmed shipment gets a LOG- tracking code and a live timeline.",
  },
];

export default async function QuotePage({ searchParams }: QuotePageProps) {
  const params = await searchParams;

  const [coverage, categories] = await Promise.all([
    getCoverageAreas({ take: 100, isActive: true }),
    getLogisticsCategories(),
  ]);

  // If a route slug came in without an id, resolve it for a full prefill.
  let routePrefill: Partial<QuotePrefill> = {};
  if (params.route && !params.routeId) {
    const route = await getRouteBySlug(params.route);
    if (route) {
      routePrefill = {
        routeId: route.id,
        origin: route.origin?.name,
        destination: route.destination?.name,
        originCoverageId: route.originId,
        destinationCoverageId: route.destinationId,
        categoryId: route.categoryId,
        type:
          route.origin?.type === "INTERNATIONAL" ||
          route.destination?.type === "INTERNATIONAL"
            ? "INTERNATIONAL"
            : "DOMESTIC",
      };
    }
  }

  const prefill: QuotePrefill = {
    routeId: params.routeId || routePrefill.routeId,
    origin: params.origin || routePrefill.origin,
    destination: params.destination || routePrefill.destination,
    originCoverageId:
      params.originCoverageId || routePrefill.originCoverageId,
    destinationCoverageId:
      params.destinationCoverageId || routePrefill.destinationCoverageId,
    categoryId: params.categoryId || routePrefill.categoryId,
    type:
      params.type === "INTERNATIONAL" || params.type === "DOMESTIC"
        ? params.type
        : routePrefill.type,
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <PageHero
        image={HERO_IMAGES.plane}
        breadcrumb="Get a Quote"
        eyebrow="Get a Quote"
        icon={ClipboardList}
        title={
          <>
            Tell us the lane, <span className="text-secondarymain">we&apos;ll price it</span>
          </>
        }
        description="Domestic or international — fill in what you know and our team will come back with a clear quote. The more weight and dimension detail you give, the more accurate it is."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-3xl bg-white p-6 shadow-xs ring-1 ring-gray-950/5 sm:p-9">
            <QuoteForm
              categories={categories}
              coverageAreas={coverage.coverageAreas}
              prefill={prefill}
            />
          </div>

          <aside className="space-y-5 lg:sticky lg:top-36">
            {ASSURANCES.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl bg-white p-6 shadow-xs ring-1 ring-gray-950/5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondarymain/10">
                  <item.icon className="h-5 w-5 text-secondarymain" />
                </span>
                <h3 className="mt-4 font-bold text-gray-900">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
                  {item.text}
                </p>
              </div>
            ))}
            <div className="rounded-3xl bg-primarymain p-6 text-white shadow-xs">
              <h3 className="font-bold">What happens next?</h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-white/70">
                <li>We review your shipment details.</li>
                <li>We contact you with an itemised quote.</li>
                <li>
                  Once confirmed, you receive a LOG- tracking code to follow
                  your shipment live.
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
