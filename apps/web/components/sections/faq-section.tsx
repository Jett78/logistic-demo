import { getFaqs } from "@/actions/faq-action";
import FaqAccordion from "./faq-accordion";
import { SectionHeading } from "@/components/sections/page-hero";

export async function FaqSection() {
  const faqs = await getFaqs();

  if (faqs.length === 0) {
    return null;
  }

  return (
    <section className="bg-[#F5F7FA] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions"
          description="Pricing, tracking, COD, customs and pickup timing — the things shippers ask us most."
        />

        <div className="mx-auto mt-14 max-w-3xl">
          <FaqAccordion faqs={faqs} />
        </div>
      </div>
    </section>
  );
}
