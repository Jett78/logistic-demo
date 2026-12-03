import Link from "next/link";
import { ArrowLeft, Package } from "lucide-react";

export default function ServiceNotFound() {
  return (
    <section className="relative overflow-hidden bg-primarymain pt-36 pb-24 sm:pt-44">
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1.5px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mb-8 inline-flex h-24 w-24 items-center justify-center rounded-3xl bg-white/10 ring-1 ring-white/15 ring-inset">
          <Package className="h-12 w-12 text-secondarymain" />
        </div>

        <h1 className="mb-4 text-4xl font-extrabold text-white sm:text-5xl">
          Service not found
        </h1>

        <p className="mx-auto mb-10 max-w-md text-lg text-white/65">
          The service you&apos;re looking for doesn&apos;t exist or has been
          removed.
        </p>

        <Link
          href="/services"
          className="inline-flex items-center gap-2 rounded-full bg-secondarymain px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:scale-[1.03]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Services
        </Link>
      </div>
    </section>
  );
}
