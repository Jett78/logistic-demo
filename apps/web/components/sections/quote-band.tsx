import { MapPin, PhoneCall } from "lucide-react";
import { getCoverageAreas } from "@/actions/coverage-area-action";
import { getLogisticsCategories } from "@/actions/logistics-category-action";
import { getCompanyProfile } from "@/actions/company-profile-action";
import { QuoteForm } from "@/components/forms/quote-form";
import { FALLBACK_PHONE } from "@/lib/site";

export default async function QuoteBand() {
  const [coverage, categories, company] = await Promise.all([
    getCoverageAreas({ take: 50, isActive: true }),
    getLogisticsCategories(),
    getCompanyProfile(),
  ]);

  const phone = company?.phoneNumber || FALLBACK_PHONE;

  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primarymain">
              Request a Callback
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Get a quote for your next shipment
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-gray-500">
              Send the lane and cargo details — we come back with freight,
              handling and delivery as separate, clear lines. No obligation.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`tel:${phone}`}
                className="flex items-center gap-3 text-gray-700 transition-colors hover:text-gray-900"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primarymain">
                  <PhoneCall className="h-5 w-5 text-white" />
                </span>
                <span>
                  <span className="block text-xs font-medium text-gray-400">
                    Call us directly
                  </span>
                  <span className="font-bold">{phone}</span>
                </span>
              </a>
              {company?.address && (
                <p className="flex items-center gap-3 text-gray-700">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primarymain">
                    <MapPin className="h-5 w-5 text-white" />
                  </span>
                  <span>
                    <span className="block text-xs font-medium text-gray-400">
                      Head office
                    </span>
                    <span className="font-bold">{company.address}</span>
                  </span>
                </p>
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-xs sm:p-8">
            <QuoteForm
              variant="compact"
              categories={categories}
              coverageAreas={coverage.coverageAreas}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
