import Link from "next/link";
import { ArrowRight, Home, PackageSearch } from "lucide-react";

const PageNotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F7FA] px-4">
      <div className="w-full max-w-md space-y-8 text-center">
        <div className="space-y-4">
          <p className="text-7xl font-black tracking-tight text-secondarymain">
            404
          </p>
          <h1 className="text-2xl font-black tracking-tight text-gray-900">
            This page went off route
          </h1>
          <p className="mx-auto max-w-sm leading-relaxed font-medium text-gray-500">
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved. Let&apos;s get your shipment — and you — back on track.
          </p>
        </div>

        <div className="flex flex-col gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-secondarymain px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:scale-[1.02]"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/track"
              className="flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-600 shadow-xs transition-all hover:border-secondarymain hover:text-secondarymain"
            >
              <PackageSearch className="h-4 w-4" />
              Track
            </Link>
            <Link
              href="/quote"
              className="flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-600 shadow-xs transition-all hover:border-secondarymain hover:text-secondarymain"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageNotFound;
