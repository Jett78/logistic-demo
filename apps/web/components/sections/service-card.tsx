"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, Container } from "lucide-react";
import type { Service } from "@/types/service";

interface ServiceCardProps {
  service: Service;
  index?: number;
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").trim();
}

export function ServiceCard({ service }: ServiceCardProps) {
  const description = service.shortDescription
    ? stripHtml(service.shortDescription)
    : service.description
      ? stripHtml(service.description)
      : undefined;

  return (
    <Link href={`/services/${service.slug}`} className="group block h-full">
      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-xs ring-1 ring-gray-950/5 transition-all duration-300 hover:shadow-xs hover:-translate-y-0.5">
        {service.imageKey ? (
          <div className="relative h-52 overflow-hidden">
            <Image
              src={service.imageKey}
              alt={service.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-primarymain/60 via-transparent to-transparent" />
            <span className="absolute right-4 bottom-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondarymain text-white shadow-xs transition-transform duration-300 group-hover:scale-110">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        ) : (
          <div className="relative flex h-36 items-end bg-primarymain p-6">
            <div
              className="absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, white 1.5px, transparent 0)",
                backgroundSize: "24px 24px",
              }}
            />
            <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-secondarymain text-white shadow-xs">
              <Container className="h-5 w-5" />
            </span>
          </div>
        )}

        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-bold tracking-tight text-gray-900 transition-colors group-hover:text-primarymain">
            {service.name}
          </h3>
          {description && (
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-500">
              {description}
            </p>
          )}
          {service.features && service.features.length > 0 && (
            <ul className="mt-4 space-y-2">
              {service.features.slice(0, 3).map((feature, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2.5 text-sm text-gray-600"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondarymain/10">
                    <Check className="h-3 w-3 text-secondarymain" />
                  </span>
                  <span className="line-clamp-1">{feature}</span>
                </li>
              ))}
            </ul>
          )}
          <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-secondarymain">
            Learn More
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
