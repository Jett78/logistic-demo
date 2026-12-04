import Link from "next/link";
import { ArrowRight, MessageCircle, PhoneCall } from "lucide-react";
import { getFaqs } from "@/actions/faq-action";
import { getCompanyProfile } from "@/actions/company-profile-action";
import { FALLBACK_PHONE } from "@/lib/site";
import FaqAccordion from "./faq-accordion";

export async function FaqSection() {
  const [faqs, company] = await Promise.all([
    getFaqs(),
    getCompanyProfile(),
  ]);

  if (faqs.length === 0) {
    return null;
  }

  const phone = company?.phoneNumber || FALLBACK_PHONE;
  const whatsapp = (company?.whatsappNumber || phone).replace(/[^0-9]/g, "");

  return (
    <section className="bg-[#F5F7FA] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.6fr]">
          {/* Left: sticky heading + support card (below questions on mobile) */}
          <div className="order-2 lg:order-1 lg:sticky lg:top-32">
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 leading-relaxed text-gray-500">
              Pricing, tracking, COD, customs and pickup timing — the things
              shippers ask us most, answered straight.
            </p>

            <div className="mt-8 rounded-3xl bg-black p-7 text-white shadow-xs">
              <h3 className="text-lg font-bold">Still have questions?</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                Talk to a real person from the team — send the lane and cargo
                details and we&apos;ll come back with a clear answer.
              </p>
              <a
                href={`tel:${phone}`}
                className="mt-5 flex items-center gap-3 text-white/85 transition-colors hover:text-white"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primarymain">
                  <PhoneCall className="h-5 w-5 text-white" />
                </span>
                <span>
                  <span className="block text-xs font-medium text-white/55">
                    Call us directly
                  </span>
                  <span className="font-bold">{phone}</span>
                </span>
              </a>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-2 rounded-full bg-secondarymain px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:scale-[1.03]"
                >
                  Get a Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right: question cards */}
          <div className="order-1 lg:order-2">
            <FaqAccordion faqs={faqs} />
          </div>
        </div>
      </div>
    </section>
  );
}
