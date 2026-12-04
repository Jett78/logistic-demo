import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Clock,
  MapPin,
  Star,
  Wallet,
} from "lucide-react";
import { getRouteBySlug, getSimilarRoutes } from "@/actions/route-action";
import { RouteCard, MODE_LABELS, formatMoney } from "@/components/cards/route-card";
import { HeroBreadcrumb } from "@/components/sections/page-hero";
import { HERO_IMAGES } from "@/lib/site";

/** Hero photo per transport mode, from the shared site imagery. */
const ROUTE_HERO_IMAGES: Record<string, string> = {
  AIR: HERO_IMAGES.plane,
  SEA: HERO_IMAGES.containers,
  MULTIMODAL: HERO_IMAGES.containers,
  ROAD: HERO_IMAGES.truck,
  COURIER: HERO_IMAGES.truck,
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const route = await getRouteBySlug(slug);

  if (!route) return { title: "Route Not Found" };

  return {
    title: `${route.title} - Routes & Rates`,
    description:
      route.description?.slice(0, 160) ||
      `${route.origin?.name || ""} to ${route.destination?.name || ""} freight route.`,
  };
}

export default async function RouteDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const route = await getRouteBySlug(slug);

  if (!route) notFound();

  const similar = (await getSimilarRoutes(slug)).filter(
    (r) => r.id !== route.id
  );
  const price = formatMoney(route.startingPricePerKg, route.currency);
  const minCharge = formatMoney(route.minCharge, route.currency);

  const quoteHref = `/quote?route=${route.slug}&routeId=${route.id}&origin=${encodeURIComponent(
    route.origin?.name || ""
  )}&destination=${encodeURIComponent(route.destination?.name || "")}${
    route.originId ? `&originCoverageId=${route.originId}` : ""
  }${route.destinationId ? `&destinationCoverageId=${route.destinationId}` : ""}${
    route.categoryId ? `&categoryId=${route.categoryId}` : ""
  }&type=${
    route.destination?.type === "INTERNATIONAL" ||
    route.origin?.type === "INTERNATIONAL"
      ? "INTERNATIONAL"
      : "DOMESTIC"
  }`;

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      {/* Hero — photo + brand gradient, centred title and breadcrumb */}
      <section className="relative flex min-h-[340px] items-center overflow-hidden bg-primarymain pt-20 pb-12 sm:min-h-[380px] sm:pt-32 sm:pb-14">
        <Image
          src={ROUTE_HERO_IMAGES[route.mode] || HERO_IMAGES.containers}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-primarymain via-primarymain/70 to-primarymain/25" />
        <div className="relative mx-auto w-full max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white ring-1 ring-inset ring-white/15">
              {MODE_LABELS[route.mode] || route.mode}
            </span>
            {route.category?.name && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white ring-1 ring-inset ring-white/15">
                {route.category.name}
              </span>
            )}
            {route.featured && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondarymain px-3.5 py-1.5 text-xs font-bold text-white">
                <Star className="h-3.5 w-3.5 fill-white" />
                Featured Route
              </span>
            )}
          </div>

          <h1 className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            <span>{route.origin?.name || "Origin"}</span>
            <ArrowRight className="h-8 w-8 shrink-0 text-secondarymain" />
            <span>{route.destination?.name || "Destination"}</span>
          </h1>
          <HeroBreadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Routes", href: "/routes" },
              { label: route.title },
            ]}
          />
          <p className="mt-4 text-lg text-white/75">{route.title}</p>

          <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium text-white/80">
            {route.transitTime && (
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-secondarymain" />
                Transit time: {route.transitTime}
              </span>
            )}
            {route.codAvailable && (
              <span className="inline-flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 text-secondarymain" />
                Cash on delivery available
              </span>
            )}
            {(route.origin?.region || route.destination?.region) && (
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-secondarymain" />
                {[route.origin?.region, route.destination?.region]
                  .filter(Boolean)
                  .join(" · ")}
              </span>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr]">
          {/* Details */}
          <div className="space-y-8">
            {route.description && (
              <div className="rounded-3xl bg-white p-8 shadow-xs ring-1 ring-gray-950/5">
                <h2 className="text-xl font-bold text-gray-900">
                  About this route
                </h2>
                <p className="mt-4 leading-relaxed whitespace-pre-line text-gray-500">
                  {route.description}
                </p>
              </div>
            )}

            {route.includedServices && route.includedServices.length > 0 && (
              <div className="rounded-3xl bg-white p-8 shadow-xs ring-1 ring-gray-950/5">
                <h2 className="text-xl font-bold text-gray-900">
                  What&apos;s included
                </h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {route.includedServices.map((service, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm font-medium text-gray-600"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondarymain/10">
                        <Check className="h-3 w-3 text-secondarymain" />
                      </span>
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Rate card */}
          <aside className="h-fit rounded-3xl bg-primarymain p-8 text-white shadow-xs lg:sticky lg:top-36">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-secondarymain">
              <Wallet className="h-4 w-4" />
              Rate Card
            </p>
            {price ? (
              <p className="mt-5">
                <span className="text-4xl font-extrabold">{price}</span>
                <span className="text-sm font-semibold text-white/60"> / kg</span>
              </p>
            ) : (
              <p className="mt-5 text-2xl font-extrabold">Price on request</p>
            )}
            <ul className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm text-white/75">
              {minCharge && (
                <li className="flex justify-between gap-4">
                  <span>Minimum charge</span>
                  <span className="font-bold text-white">{minCharge}</span>
                </li>
              )}
              {route.transitTime && (
                <li className="flex justify-between gap-4">
                  <span>Transit time</span>
                  <span className="font-bold text-white">{route.transitTime}</span>
                </li>
              )}
              <li className="flex justify-between gap-4">
                <span>Mode</span>
                <span className="font-bold text-white">
                  {MODE_LABELS[route.mode] || route.mode}
                </span>
              </li>
              <li className="flex justify-between gap-4">
                <span>COD</span>
                <span className="font-bold text-white">
                  {route.codAvailable ? "Available" : "Not available"}
                </span>
              </li>
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-white/50">
              Final price is confirmed against actual / volumetric weight,
              dimensions and any customs duties for international lanes.
            </p>
            <Link
              href={quoteHref}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-secondarymain px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:scale-[1.02]"
            >
              Get a Quote for this Route
              <ArrowRight className="h-4 w-4" />
            </Link>
          </aside>
        </div>

        {/* Similar routes */}
        {similar.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">
              Similar routes
            </h2>
            <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similar.slice(0, 3).map((r) => (
                <RouteCard key={r.id} route={r} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
