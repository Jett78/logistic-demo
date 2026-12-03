import Image from "next/image";
import { getBrands } from "@/actions/brand-action";
import { SectionHeading } from "@/components/sections/page-hero";

export default async function Partners() {
  const brands = await getBrands();
  const active = brands.filter((b) => b.isActive);

  if (active.length === 0) return null;

  return (
    <section className="bg-[#F5F7FA] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Partners"
          title="Trusted by businesses across Nepal and beyond"
        />
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
          {active.map((brand) =>
            brand.imageKey ? (
              <Image
                key={brand.id}
                src={brand.imageKey}
                alt={brand.name}
                width={150}
                height={56}
                className="h-12 w-auto object-contain opacity-70 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
              />
            ) : (
              <span
                key={brand.id}
                className="text-lg font-extrabold tracking-tight text-gray-400 transition-colors hover:text-primarymain"
              >
                {brand.name}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
