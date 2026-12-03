import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { getServices, getServiceBySlug } from "@/actions/service-action";
import { formatPrice } from "@/lib/utils";
import { ServiceCard } from "@/components/sections/service-card";
import ProcessSection from "@/components/sections/process-section";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.name} - Services`,
    description:
      service.shortDescription || service.description?.slice(0, 160) || "",
    openGraph: {
      title: service.name,
      description: service.shortDescription || "",
    },
  };
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").trim();
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) notFound();

  const allServices = await getServices();
  const relatedServices = allServices
    .filter((s) => s.id !== service.id && s.isActive)
    .slice(0, 3);

  const price = service.offerPrice || service.price;

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-primarymain pt-36 pb-16 sm:pt-44 sm:pb-20">
        {service.imageKey && (
          <div className="absolute inset-0">
            <Image
              src={service.imageKey}
              alt={service.name}
              fill
              className="object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-linear-to-t from-primarymain via-primarymain/80 to-primarymain/60" />
          </div>
        )}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1.5px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Services
          </Link>

          <div className="mt-8 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondarymain">
              Our Service
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              {service.name}
            </h1>
            {service.shortDescription && (
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">
                {stripHtml(service.shortDescription)}
              </p>
            )}
            {price ? (
              <div className="mt-8 inline-flex items-baseline gap-3 rounded-2xl bg-white/10 px-6 py-4 ring-1 ring-inset ring-white/15">
                <span className="text-sm font-medium text-white/60">
                  Starting from
                </span>
                <span className="text-3xl font-extrabold text-white">
                  {formatPrice(price)}
                </span>
                {service.offerPrice && service.price ? (
                  <span className="text-base text-white/45 line-through">
                    {formatPrice(service.price)}
                  </span>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            {service.imageKey && (
              <div className="overflow-hidden rounded-3xl shadow-xs ring-1 ring-gray-950/5">
                <Image
                  src={service.imageKey}
                  alt={service.name}
                  width={800}
                  height={500}
                  className="max-h-125 w-full object-cover"
                />
              </div>
            )}

            {service.description && (
              <div className="rounded-3xl bg-white p-8 shadow-xs ring-1 ring-gray-950/5 sm:p-10">
                <h2 className="text-xl font-bold text-gray-900">
                  About this service
                </h2>
                <div className="mt-2 h-1 w-12 rounded-full bg-secondarymain" />
                <p className="mt-6 leading-relaxed whitespace-pre-line text-gray-500">
                  {stripHtml(service.description)}
                </p>
              </div>
            )}

            {service.features && service.features.length > 0 && (
              <div className="rounded-3xl bg-white p-8 shadow-xs ring-1 ring-gray-950/5 sm:p-10">
                <h2 className="text-xl font-bold text-gray-900">
                  What&apos;s included
                </h2>
                <div className="mt-2 h-1 w-12 rounded-full bg-secondarymain" />
                <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                  {service.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 rounded-2xl bg-[#F5F7FA] p-4"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondarymain/10">
                        <Check className="h-3.5 w-3.5 text-secondarymain" />
                      </span>
                      <span className="text-sm font-medium text-gray-700">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {service.gallery && service.gallery.length > 0 && (
              <div className="rounded-3xl bg-white p-8 shadow-xs ring-1 ring-gray-950/5">
                <h2 className="text-xl font-bold text-gray-900">Gallery</h2>
                <div className="mt-2 h-1 w-12 rounded-full bg-secondarymain" />
                <div className="mt-7 grid grid-cols-2 gap-4">
                  {service.gallery.map((image, i) => (
                    <div
                      key={i}
                      className="relative aspect-square overflow-hidden rounded-2xl"
                    >
                      <Image
                        src={image}
                        alt={`${service.name} gallery ${i + 1}`}
                        fill
                        className="object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-36 space-y-6">
              <div className="rounded-3xl bg-primarymain p-7 text-white shadow-xs">
                <h3 className="text-lg font-bold">Ship with this service</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  Tell us the lane and cargo — we&apos;ll price this service
                  against your exact shipment.
                </p>
                <Link
                  href="/quote"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-secondarymain px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:scale-[1.02]"
                >
                  Get a Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/track"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10"
                >
                  Track a Shipment
                </Link>
              </div>

              {price ? (
                <div className="rounded-3xl bg-white p-7 shadow-xs ring-1 ring-gray-950/5">
                  <h3 className="text-sm font-bold tracking-wider text-gray-900 uppercase">
                    Pricing
                  </h3>
                  <div className="mt-4 space-y-3 text-sm">
                    {service.offerPrice && service.price ? (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-500">You save</span>
                        <span className="font-bold text-secondarymain">
                          {formatPrice(service.price - service.offerPrice)}
                        </span>
                      </div>
                    ) : null}
                    <div className="border-t border-gray-100 pt-4">
                      <div className="text-gray-500">Starting from</div>
                      <div className="mt-1 text-2xl font-extrabold text-primarymain">
                        {formatPrice(price)}
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {relatedServices.length > 0 && (
          <div className="mt-20">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">
                Other services
              </h2>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-secondarymain hover:underline"
              >
                View All
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((related, i) => (
                <ServiceCard key={related.id} service={related} index={i} />
              ))}
            </div>
          </div>
        )}
      </section>

      <ProcessSection />
    </div>
  );
}
