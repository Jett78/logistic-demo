import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getCompanyProfile } from "@/actions/company-profile-action";
import { HERO_IMAGES } from "@/lib/site";

const CHECKLIST = [
  "Reliable, on-time delivery",
  "All 77 districts of Nepal",
  "International air & sea freight",
  "In-house customs clearance",
  "Cash on delivery (COD)",
  "Warehousing & 3PL storage",
  "Safe, insured handling",
  "Tracking on every shipment",
  "Dedicated support team",
];

export default async function AboutPreview() {
  const company = await getCompanyProfile();

  return (
    <section className="overflow-hidden py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <div className="relative h-105 overflow-hidden rounded-3xl shadow-xs sm:h-120">
              <Image
                src={HERO_IMAGES.warehouse}
                alt="Our warehouse and fulfilment hub"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-primarymain/45 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 right-6 rounded-2xl bg-secondarymain px-6 py-5 text-white shadow-xs">
              <p className="text-2xl font-extrabold leading-none">77</p>
              <p className="mt-1 text-xs font-semibold tracking-wide text-white/85">
                Districts covered
                <br />
                across Nepal
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondarymain">
              About Us
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Logistics solutions that{" "}
              <span className="text-secondarymain">deliver excellence</span>
            </h2>
            <p className="mt-5 leading-relaxed text-gray-500">
              {company?.companyDescription ||
                "We move cargo the way it should be moved — quoted clearly, picked up on time, cleared through customs without the runaround, and delivered with proof at the other end. One team looks after your shipment from the first call to the final signature, inside Nepal and across borders."}
            </p>

            <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-3">
              {CHECKLIST.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-sm font-medium text-gray-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-secondarymain" />
                  {point}
                </li>
              ))}
            </ul>

            <Link
              href="/about"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-primarymain px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:scale-[1.03]"
            >
              Know More
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
