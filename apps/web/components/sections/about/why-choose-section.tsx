"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const reasons = [
  {
    title: "In-House Customs Team",
    description:
      "Classification, duty assessment and filing handled by our own brokers at TIA and the India border — not outsourced, not guessed.",
  },
  {
    title: "Own Fleet & Hub Network",
    description:
      "Trucks and riders on the main corridors, with a Kathmandu hub for sorting, storage and fulfilment.",
  },
  {
    title: "COD You Can Reconcile",
    description:
      "Cash on delivery collected at the door and settled on a clear weekly statement for online sellers.",
  },
  {
    title: "Weekly International Consolidations",
    description:
      "Regular air consolidations on our China and Gulf lanes keep rates down and schedules predictable.",
  },
  {
    title: "Proof at Every Step",
    description:
      "Scan on pickup, status at every hub, and proof of delivery at the end — all on one tracking timeline.",
  },
  {
    title: "Support That Knows Your File",
    description:
      "A support line answered by people who can actually read your shipment file and act on it.",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5 lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-2 lg:sticky lg:top-36"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondarymain">
              Why Us
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              The full chain,{" "}
              <span className="text-secondarymain">one point of contact</span>
            </h2>
            <p className="mt-5 leading-relaxed text-gray-500">
              Freight is easy to promise and hard to coordinate. These are the
              capabilities we run in-house so that nothing about your shipment
              becomes somebody else&apos;s problem.
            </p>
          </motion.div>

          <div className="space-y-4 lg:col-span-3">
            {reasons.map((reason, i) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                viewport={{ once: true }}
                className="rounded-2xl bg-white p-6 shadow-xs ring-1 ring-gray-950/5 transition-all hover:shadow-xs"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondarymain/10">
                    <Check className="h-4 w-4 text-secondarymain" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-gray-900">
                      {reason.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
