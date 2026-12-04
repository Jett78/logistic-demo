import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Truck } from "lucide-react";
import { getCompanyProfile } from "@/actions/company-profile-action";
import { getServices } from "@/actions/service-action";
import { REGISTRATION_TEXT } from "@/lib/site";

const SOCIAL_LINKS = [
  {
    key: "facebookUrl" as const,
    label: "Facebook",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    key: "instagramUrl" as const,
    label: "Instagram",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
  },
  {
    key: "tiktokUrl" as const,
    label: "TikTok",
    path: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  },
  {
    key: "twitterUrl" as const,
    label: "Twitter / X",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Routes & Rates", href: "/routes" },
  { label: "Track Shipment", href: "/track" },
  { label: "Get a Quote", href: "/quote" },
  { label: "About Us", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export async function Footer() {
  const [company, services] = await Promise.all([
    getCompanyProfile(),
    getServices(),
  ]);

  const socialLinks = SOCIAL_LINKS.filter(
    (s) => company?.[s.key] && company[s.key]!.trim() !== ""
  ).map((s) => ({ ...s, url: company![s.key]! }));

  const activeServices = services.filter((s) => s.isActive).slice(0, 6);

  return (
    <footer className="relative overflow-hidden border-t border-gray-200 bg-white">
      <div className="absolute inset-0 bg-linear-to-br from-black/[0.02] via-transparent to-black/[0.03] pointer-events-none" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, black 1.5px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div className="space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              {company?.footerLogoKey || company?.logoKey ? (
                <Image
                  src={(company.footerLogoKey || company.logoKey)!}
                  alt={company.companyName || "Logo"}
                  width={140}
                  height={40}
                  className="object-contain"
                />
              ) : (
                <span className="inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-gray-900">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white">
                    <Truck className="h-5 w-5" />
                  </span>
                  {company?.companyName || "Logistics"}
                </span>
              )}
            </Link>

            <p className="max-w-md text-sm leading-relaxed text-gray-500">
              {company?.companyDescription ||
                "Domestic and international logistics from Nepal — courier, cargo and freight with clear rates, careful handling and tracking on every shipment."}
            </p>
            <p className="text-xs font-medium text-gray-400">
              {REGISTRATION_TEXT}
            </p>

            {socialLinks.length > 0 && (
              <div className="flex items-center gap-3 pt-1">
                {socialLinks.map((social) => (
                  <a
                    key={social.key}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-700 transition-all hover:bg-black hover:text-white"
                    aria-label={social.label}
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d={social.path} />
                    </svg>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 transition-all hover:pl-1 hover:text-gray-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
              Our Services
            </h3>
            <ul className="mt-5 space-y-3">
              {activeServices.length > 0 ? (
                activeServices.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-sm text-gray-600 transition-all hover:pl-1 hover:text-gray-900"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))
              ) : (
                <>
                  <li>
                    <Link href="/services" className="text-sm text-gray-600 transition-all hover:pl-1 hover:text-gray-900">
                      Domestic Courier &amp; COD
                    </Link>
                  </li>
                  <li>
                    <Link href="/services" className="text-sm text-gray-600 transition-all hover:pl-1 hover:text-gray-900">
                      Air &amp; Sea Freight
                    </Link>
                  </li>
                  <li>
                    <Link href="/services" className="text-sm text-gray-600 transition-all hover:pl-1 hover:text-gray-900">
                      Warehousing &amp; 3PL
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
              Get in Touch
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-gray-600">
              {company?.address && (
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gray-900" />
                  <span>{company.address}</span>
                </li>
              )}
              {company?.phoneNumber && (
                <li>
                  <a href={`tel:${company.phoneNumber}`} className="flex items-center gap-3 transition-colors hover:text-gray-900">
                    <Phone className="h-4 w-4 shrink-0 text-gray-900" />
                    {company.phoneNumber}
                  </a>
                </li>
              )}
              {company?.email && (
                <li>
                  <a href={`mailto:${company.email}`} className="flex items-center gap-3 transition-colors hover:text-gray-900">
                    <Mail className="h-4 w-4 shrink-0 text-gray-900" />
                    {company.email}
                  </a>
                </li>
              )}
              {company?.whatsappNumber && (
                <li>
                  <a
                    href={`https://wa.me/${company.whatsappNumber.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 transition-colors hover:text-gray-900"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-gray-900" />
                    WhatsApp / Viber: {company.whatsappNumber}
                  </a>
                </li>
              )}
            </ul>
            <Link
              href="/quote"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-secondarymain px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:scale-[1.03]"
            >
              Get a Quote
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 border-t border-gray-200 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()}{" "}
              {company?.companyName || "Logistics"}. All rights reserved.
            </p>
            <p className="text-sm text-gray-500">
              Designed &amp; Developed by{" "}
              <a
                href="https://nepaltechinnov.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gray-900 hover:underline underline-offset-4"
              >
                Nepal Tech
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
