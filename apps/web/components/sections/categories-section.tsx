import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Banknote,
  Boxes,
  ClipboardCheck,
  Container,
  Plane,
  RotateCcw,
  Ship,
  Truck,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { getLogisticsCategories } from "@/actions/logistics-category-action";
import { SectionHeading } from "@/components/sections/page-hero";

const ICON_MAP: Record<string, LucideIcon> = {
  truck: Truck,
  plane: Plane,
  ship: Ship,
  zap: Zap,
  container: Container,
  clipboard: ClipboardCheck,
  boxes: Boxes,
  banknote: Banknote,
  returns: RotateCcw,
};

function categoryIcon(icon?: string): LucideIcon {
  if (!icon) return Container;
  return ICON_MAP[icon.toLowerCase()] || Container;
}

export default async function CategoriesSection() {
  const categories = await getLogisticsCategories();

  if (categories.length === 0) return null;

  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What We Move"
          title="Services for every kind of shipment"
          description="Pick the service that fits your cargo — from a same-day envelope in the Valley to a full container from overseas."
        />

        <div className="mt-14 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {categories.slice(0, 8).map((category) => {
            const Icon = categoryIcon(category.icon);
            return (
              <Link
                key={category.id}
                href={`/routes?categoryId=${category.id}`}
                className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-xs ring-1 ring-gray-950/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xs"
              >
                {category.imageKey && (
                  <div className="relative -mx-6 -mt-6 mb-5 h-28 overflow-hidden">
                    <Image
                      src={category.imageKey}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primarymain/5 text-primarymain transition-colors duration-300 group-hover:bg-secondarymain group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 flex items-start justify-between gap-2 text-base font-bold text-gray-900">
                  {category.name}
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-secondarymain opacity-0 transition-opacity group-hover:opacity-100" />
                </h3>
                {category.description && (
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-gray-500">
                    {category.description}
                  </p>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
