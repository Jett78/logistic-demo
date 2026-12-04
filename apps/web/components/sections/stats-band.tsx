"use client";

import { motion } from "framer-motion";
import { HOMEPAGE_STATS } from "@/lib/site";

export default function StatsBand() {
  return (
    <section className="relative overflow-hidden bg-[#F5F7FA] py-16">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-primarymain">
          Let the Numbers Talk
        </p>
        <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
          {HOMEPAGE_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                {stat.value}
              </div>
              <div className="mt-2 text-sm font-medium text-gray-500">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
