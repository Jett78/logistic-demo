"use client";

import { motion } from "framer-motion";
import { Eye, Handshake, HeartHandshake, Leaf, ShieldCheck, Timer } from "lucide-react";
import { SectionHeading } from "@/components/sections/page-hero";

const values = [
  {
    icon: Eye,
    title: "Transparency First",
    description:
      "Itemised quotes, published route rates and a tracking timeline the customer can see — no hidden charges, no vague answers.",
  },
  {
    icon: Timer,
    title: "Time Is Cargo",
    description:
      "A day of delay costs our customers money. We plan lanes, cut-off times and buffers around that fact.",
  },
  {
    icon: ShieldCheck,
    title: "Handle With Care",
    description:
      "Segregated fragile handling, careful loading order and honest insurance guidance for valuable goods.",
  },
  {
    icon: Handshake,
    title: "One Point of Contact",
    description:
      "One named person answers for your shipment end to end — you never repeat your story to a new agent.",
  },
  {
    icon: HeartHandshake,
    title: "Built on Relationships",
    description:
      "Salaried riders, long-term carrier partners and customers who have shipped with us for years.",
  },
  {
    icon: Leaf,
    title: "Responsible Operations",
    description:
      "Consolidated loads and planned routes mean fewer half-empty trips — better for costs and for the road.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-[#F5F7FA] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Values"
          title="What drives every shipment we handle"
          description="The principles behind the routes, the rates and the way we answer the phone."
        />

        <div className="mx-auto mt-14 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-white p-8 shadow-xs ring-1 ring-gray-950/5 transition-all hover:-translate-y-0.5 hover:shadow-xs"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primarymain/5 text-primarymain">
                <value.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-base font-bold text-gray-900">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
