"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Globe2, PackageSearch, Plane, Ship, Truck } from "lucide-react";
import { HERO_IMAGES } from "@/lib/site";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const MODES = [
  { icon: Truck, label: "Road & Courier" },
  { icon: Plane, label: "Air Freight" },
  { icon: Ship, label: "Sea Freight" },
  { icon: Globe2, label: "Worldwide Delivery" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-primarymain/5 via-white to-secondarymain/5">
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1.5px 1.5px, var(--color-primarymain) 1.5px, transparent 0)",
          backgroundSize: "26px 26px",
          maskImage:
            "linear-gradient(to bottom, black 0%, transparent 55%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, transparent 55%)",
        }}
      />
      <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-primarymain/10 blur-3xl" />
      <div className="absolute -right-20 top-20 h-64 w-64 rounded-full bg-secondarymain/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pt-36 pb-24 sm:px-6 sm:pt-44 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Copy */}
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2 rounded-full border border-secondarymain/25 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-secondarymain shadow-xs backdrop-blur-sm">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-secondarymain/10">
                  <Truck className="h-3 w-3" />
                </span>
                Domestic &amp; International Logistics — Nepal
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-7 text-4xl font-extrabold leading-[1.08] tracking-tight text-gray-900 sm:text-5xl xl:text-6xl"
            >
              Connect your business to a{" "}
              <span className="bg-linear-to-r from-primarymain to-secondarymain bg-clip-text text-transparent">
                world of possibilities
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-lg leading-relaxed text-gray-500"
            >
              From a single parcel inside Nepal to full containers from
              Kolkata, Guangzhou or Dubai — one partner for courier, cargo,
              customs and delivery, with a tracking code on every shipment.
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 rounded-full bg-secondarymain px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:scale-[1.03]"
              >
                Get a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/track"
                className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-7 py-3.5 text-sm font-semibold text-gray-800 shadow-xs transition-all duration-300 hover:border-primarymain hover:text-primarymain"
              >
                <PackageSearch className="h-4 w-4" />
                Track Shipment
              </Link>
            </motion.div>

            <motion.ul
              variants={item}
              className="mt-10 grid max-w-md grid-cols-2 gap-3"
            >
              {MODES.map((mode) => (
                <li
                  key={mode.label}
                  className="flex items-center gap-2.5 text-sm font-semibold text-gray-700"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primarymain/5 text-primarymain">
                    <mode.icon className="h-4 w-4" />
                  </span>
                  {mode.label}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Collage — plane / truck / ship */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="relative col-span-2 h-64 overflow-hidden rounded-3xl shadow-xs sm:h-72">
                <Image
                  src={HERO_IMAGES.containers}
                  alt="Container port — sea freight"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-linear-to-t from-primarymain/50 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-bold text-primarymain shadow-xs backdrop-blur-sm">
                  <Ship className="h-3.5 w-3.5 text-secondarymain" />
                  Sea Freight — FCL &amp; LCL
                </span>
              </div>
              <div className="relative h-44 overflow-hidden rounded-3xl shadow-xs sm:h-52">
                <Image
                  src={HERO_IMAGES.truck}
                  alt="Truck on the highway — road freight"
                  fill
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-primarymain shadow-xs backdrop-blur-sm">
                  <Truck className="h-3.5 w-3.5 text-secondarymain" />
                  Road
                </span>
              </div>
              <div className="relative h-44 overflow-hidden rounded-3xl shadow-xs sm:h-52">
                <Image
                  src={HERO_IMAGES.plane}
                  alt="Aircraft in flight — air freight"
                  fill
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-primarymain shadow-xs backdrop-blur-sm">
                  <Plane className="h-3.5 w-3.5 text-secondarymain" />
                  Air
                </span>
              </div>
            </div>

            <div className="absolute -bottom-5 left-6 rounded-2xl bg-primarymain px-5 py-4 text-white shadow-xs">
              <p className="text-xs font-medium text-white/65">
                Every shipment gets a
              </p>
              <p className="text-sm font-extrabold tracking-wide">
                LOG- tracking code
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
