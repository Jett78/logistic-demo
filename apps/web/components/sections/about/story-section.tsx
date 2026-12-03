"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Compass, Target } from "lucide-react";
import { HERO_IMAGES } from "@/lib/site";

export default function StorySection() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondarymain">
              Our Story
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Built in Nepal,{" "}
              <span className="text-secondarymain">moving cargo worldwide</span>
            </h2>

            <div className="mt-7 space-y-5 leading-relaxed text-gray-500">
              <p>
                We started with a simple frustration: importers and online
                sellers in Nepal had to chase five different people to find
                out where one shipment was. A courier for the valley, a
                transporter for the highway, a broker at the border, an agent
                overseas — and no one who could answer for the whole journey.
              </p>
              <p>
                So we built the company we wished existed. Domestic courier
                and cargo, international air and sea freight, customs
                clearance and warehousing now sit under one roof, run by one
                team — from our Kathmandu hub, through the Birgunj dry port
                and Tribhuvan International Airport, to partner offices
                across Asia, the Gulf and beyond.
              </p>
              <p>
                Every confirmed shipment carries a tracking code and a named
                person responsible for it. That&apos;s the whole idea: one
                shipment, one team, one answer.
              </p>
            </div>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#F5F7FA] p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondarymain/10">
                  <Target className="h-5 w-5 text-secondarymain" />
                </span>
                <h3 className="mt-4 font-bold text-gray-900">Our Mission</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
                  Make shipping from Nepal simple, transparent and trackable
                  for every business, whatever its size.
                </p>
              </div>
              <div className="rounded-2xl bg-[#F5F7FA] p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondarymain/10">
                  <Compass className="h-5 w-5 text-secondarymain" />
                </span>
                <h3 className="mt-4 font-bold text-gray-900">Our Vision</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
                  To be the logistics partner Nepali businesses name first —
                  at home in all 77 districts, at ease in every major port.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative h-120 overflow-hidden rounded-3xl shadow-xs">
              <Image
                src={HERO_IMAGES.truck}
                alt="Our truck fleet on the highway"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-primarymain/55 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 rounded-2xl bg-white/90 px-5 py-4 shadow-xs backdrop-blur-sm">
                <p className="text-xs font-semibold text-gray-500">
                  Head office &amp; hub
                </p>
                <p className="text-sm font-extrabold text-primarymain">
                  Kathmandu · Birgunj · TIA Cargo
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
