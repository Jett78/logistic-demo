"use client";

import { motion } from "framer-motion";
import { ArrowRight, PackageSearch, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { REGISTRATION_TEXT } from "@/lib/site";

export default function CTASection() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-[#F5F7FA] px-8 py-16 text-center shadow-xs ring-1 ring-gray-200 sm:px-16"
        >

          <div className="relative">
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold tracking-wider text-gray-600 uppercase ring-1 ring-gray-200 ring-inset">
              <ShieldCheck className="h-3.5 w-3.5 text-primarymain" />
              Registered Logistics Operator · {REGISTRATION_TEXT}
            </p>

            <h2 className="mt-7 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Ship your next consignment with us
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-gray-500">
              A clear quote, a pickup at your door, and a tracking code for the
              whole journey — domestic or international.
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
                className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-7 py-3.5 text-sm font-semibold text-gray-800 transition-all duration-300 hover:bg-gray-50"
              >
                <PackageSearch className="h-4 w-4" />
                Track a Shipment
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
