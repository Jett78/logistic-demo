import Image from "next/image";
import { getBrands } from "@/actions/brand-action";
import type { Brand } from "@/types/brand";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join("");
}

function PartnerTile({ brand }: { brand: Brand }) {
  return (
    <div className="flex h-20 w-44 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white px-5 shadow-xs sm:w-52">
      {brand.imageKey ? (
        <Image
          src={brand.imageKey}
          alt={brand.name}
          width={150}
          height={56}
          className="h-10 w-auto max-w-full object-contain opacity-80 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
        />
      ) : (
        <span className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-black text-xs font-bold text-white">
            {initials(brand.name)}
          </span>
          <span className="text-sm font-bold tracking-tight text-gray-900">
            {brand.name}
          </span>
        </span>
      )}
    </div>
  );
}

/**
 * Partners strip as an auto-scrolling marquee (CSS keyframes only).
 * The list is duplicated for a seamless loop and pauses on hover;
 * with reduced motion it falls back to a static wrapped row.
 */
export default async function Partners() {
  const brands = await getBrands();
  const active = brands.filter((b) => b.isActive);

  if (active.length === 0) return null;

  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
            Our Partners
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Carriers, shipping lines and networks we move cargo with, in Nepal
            and worldwide.
          </p>
        </div>
      </div>

      {/* Marquee (static wrapped row for reduced motion) */}
      <div className="relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:hidden">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex gap-5 pr-5"
            >
              {active.map((brand) => (
                <PartnerTile key={`${copy}-${brand.id}`} brand={brand} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-10 hidden max-w-7xl flex-wrap items-center justify-center gap-5 px-4 motion-reduce:flex sm:px-6 lg:px-8">
        {active.map((brand) => (
          <PartnerTile key={brand.id} brand={brand} />
        ))}
      </div>
    </section>
  );
}
