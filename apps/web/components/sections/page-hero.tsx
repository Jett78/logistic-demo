import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { HERO_IMAGES } from "@/lib/site";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

/** Centred "Home / <Page>" breadcrumb shown under inner-page hero titles. */
export function HeroBreadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mt-5">
      <ol className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-sm">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-2.5">
              {i > 0 && <span className="text-white/50">/</span>}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="text-white/75 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={isLast ? "font-bold text-white" : "text-white/75"}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

interface PageHeroProps {
  eyebrow: string;
  icon?: LucideIcon;
  title: React.ReactNode;
  description?: string;
  /** Photo shown behind the gradient overlay. Defaults to the containers photo. */
  image?: string;
  /** Current-page label for the "Home / …" breadcrumb. Defaults to the eyebrow. */
  breadcrumb?: string;
  children?: React.ReactNode;
}

/**
 * Inner-page hero: full-width photo with a brand gradient overlay
 * (strong primary colour on the left, fading so the photo shows through
 * on the right), centred white title and a centred breadcrumb under it.
 * Overlay colours use the primarymain/secondarymain theme variables, so
 * Company Profile colour changes in the dashboard flow through.
 */
export function PageHero({
  eyebrow,
  icon: Icon,
  title,
  description,
  image = HERO_IMAGES.containers,
  breadcrumb,
  children,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[340px] items-center overflow-hidden bg-primarymain pt-20 pb-12 sm:min-h-[380px] sm:pt-32 sm:pb-14">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-r from-primarymain via-primarymain/70 to-primarymain/25" />
      <div className="relative mx-auto w-full max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-secondarymain">
          {Icon && <Icon className="h-4 w-4" />}
          {eyebrow}
        </span>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        <HeroBreadcrumb
          items={[{ label: "Home", href: "/" }, { label: breadcrumb ?? eyebrow }]}
        />
        {description && (
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  dark?: boolean;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"
      }
    >
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondarymain">
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl ${
          dark ? "text-white" : "text-gray-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            dark ? "text-white/65" : "text-gray-500"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
