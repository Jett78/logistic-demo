import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PackageSearch } from "lucide-react";
import { HERO_IMAGES } from "@/lib/site";

export default function CtaBand() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl shadow-xs">
          <Image
            src={HERO_IMAGES.containers}
            alt="Container terminal at work"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-white/85" />
          <div className="relative px-8 py-16 text-center sm:px-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Ready to ship? We&apos;ve got you covered.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-gray-600">
              Get a clear quote in hours, a pickup at your door, and a tracking
              code for the whole journey — domestic or international.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 rounded-full bg-secondarymain px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:scale-[1.03]"
              >
                Get a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/track"
                className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white/70 px-7 py-3.5 text-sm font-semibold text-gray-800 transition-all duration-300 hover:bg-white"
              >
                <PackageSearch className="h-4 w-4" />
                Track a Shipment
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
