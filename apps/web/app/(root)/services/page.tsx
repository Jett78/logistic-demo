import { getPageSeoForMetadata } from "@/actions/page-seo-action";
import type { Metadata } from "next";
import { getServices } from "@/actions/service-action";
import { Container } from "lucide-react";
import { ServiceCard } from "@/components/sections/service-card";
import { PageHero } from "@/components/sections/page-hero";
import { HERO_IMAGES } from "@/lib/site";
import ProcessSection from "@/components/sections/process-section";
import CtaBand from "@/components/sections/cta-band";
import NoData from "@/components/no-data";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeoForMetadata("/services");

  return {
    title: seo?.metaTitle ?? "Our Services",
    description:
      seo?.metaDescription ??
      "Courier, cargo, air and sea freight, customs clearance and warehousing — logistics services for Nepal and the world.",
    openGraph: {
      title: seo?.ogTitle ?? seo?.metaTitle ?? "Our Services",
      description: seo?.ogDescription ?? seo?.metaDescription ?? "",
      images: seo?.ogImageKey ? [{ url: seo.ogImageKey }] : [],
    },
  };
}

export default async function ServicesPage() {
  const services = await getServices();
  const activeServices = services.filter((s) => s.isActive);

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <PageHero
        image={HERO_IMAGES.containers}
        breadcrumb="Services"
        eyebrow="Our Services"
        icon={Container}
        title={
          <>
            Services we offer to{" "}
            <span className="text-secondarymain">our customers</span>
          </>
        }
        description="Every service runs through the same network and the same tracking system — whether it's an envelope to Ilam or a container from Guangzhou."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        {activeServices.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activeServices.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        ) : (
          <NoData title="services" />
        )}
      </section>

      <ProcessSection />
      <CtaBand />
    </div>
  );
}
