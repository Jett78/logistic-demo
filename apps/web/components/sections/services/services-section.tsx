import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getServices } from "@/actions/service-action";
import { ServiceCard } from "@/components/sections/service-card";
import { SectionHeading } from "@/components/sections/page-hero";

export default async function ServicesSection() {
  const services = await getServices();
  const active = services.filter((s) => s.isActive).slice(0, 6);

  if (active.length === 0) return null;

  return (
    <section className="bg-[#F5F7FA] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title={
            <>
              Every way to move your cargo,{" "}
              <span className="text-secondarymain">under one roof</span>
            </>
          }
          description="Courier and COD inside Nepal, road and air cargo across borders, sea freight through Indian ports, customs clearance and warehousing — handled by one team."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {active.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full bg-primarymain px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:scale-[1.03]"
          >
            View All Services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
