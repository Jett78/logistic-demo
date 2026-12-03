import Link from "next/link";
import { ArrowRight, BadgeCheck, MapPin } from "lucide-react";
import { getCoverageAreas } from "@/actions/coverage-area-action";
import { getRoutes } from "@/actions/route-action";
import { RouteCard } from "@/components/cards/route-card";
import { SectionHeading } from "@/components/sections/page-hero";

// Decorative pin positions (percent) over the dotted panel.
const PINS = [
  { left: "18%", top: "38%" },
  { left: "34%", top: "58%" },
  { left: "48%", top: "30%" },
  { left: "58%", top: "52%" },
  { left: "70%", top: "36%" },
  { left: "82%", top: "55%" },
];

export default async function CoverageSection() {
  const [coverage, featured] = await Promise.all([
    getCoverageAreas({ take: 50, isActive: true }),
    getRoutes({ take: 6, featured: true }),
  ]);

  const areas = [...coverage.coverageAreas].sort(
    (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
  );
  const routes =
    featured.routes.length > 0
      ? featured.routes
      : (await getRoutes({ take: 6 })).routes;

  if (areas.length === 0 && routes.length === 0) return null;

  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Coverage & Routes"
          title={
            <>
              Where we go, <span className="text-secondarymain">what it costs</span>
            </>
          }
          description="All 77 districts inside Nepal, and freight lanes to and from India, China, the Gulf and the rest of the world."
        />

        {/* Dotted-map style coverage panel */}
        {areas.length > 0 && (
          <div className="relative mt-14 overflow-hidden rounded-3xl bg-primarymain shadow-xs">
            <div
              className="absolute inset-0 opacity-[0.14]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1.5px 1.5px, white 1.5px, transparent 0)",
                backgroundSize: "22px 22px",
              }}
            />
            {PINS.map((pin, i) => (
              <MapPin
                key={i}
                className="absolute h-6 w-6 text-secondarymain"
                style={{ left: pin.left, top: pin.top }}
                fill="currentColor"
              />
            ))}
            <div className="relative grid gap-3 p-8 sm:grid-cols-2 sm:p-10 lg:grid-cols-3">
              {areas.slice(0, 9).map((area) => (
                <div
                  key={area.id}
                  className="flex items-center justify-between gap-3 rounded-xl bg-white/5 px-4 py-3 ring-1 ring-white/10"
                >
                  <span className="flex items-center gap-2.5 text-sm font-semibold text-white">
                    <MapPin className="h-4 w-4 shrink-0 text-secondarymain" />
                    {area.name}
                  </span>
                  <span className="flex items-center gap-2 text-xs font-medium text-white/55">
                    {area.transitTime || area.region || ""}
                    {area.codAvailable && (
                      <span className="inline-flex items-center gap-1 text-secondarymain">
                        <BadgeCheck className="h-3.5 w-3.5" />
                        COD
                      </span>
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Featured routes */}
        {routes.length > 0 && (
          <>
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {routes.slice(0, 6).map((route) => (
                <RouteCard key={route.id} route={route} />
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link
                href="/routes"
                className="inline-flex items-center gap-2 rounded-full bg-secondarymain px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:scale-[1.03]"
              >
                View All Routes &amp; Rates
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
