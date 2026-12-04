import { Hero } from "@/components/sections/hero";
import StatsBand from "@/components/sections/stats-band";
import ServicesSection from "@/components/sections/services/services-section";
import AboutPreview from "@/components/sections/about-preview";
import WhyChoose from "@/components/sections/why-choose";
import CoverageSection from "@/components/sections/coverage-section";
import ProcessSection from "@/components/sections/process-section";
import CategoriesSection from "@/components/sections/categories-section";
import Partners from "@/components/sections/partners";
import { Testimonials } from "@/components/sections/testimonials";
import BlogSection from "@/components/sections/blog-section";
import { FaqSection } from "@/components/sections/faq-section";
import QuoteBand from "@/components/sections/quote-band";
import CtaBand from "@/components/sections/cta-band";
import { TrackingForm } from "@/components/forms/tracking-form";
import { getBlogs } from "@/actions/blog-action";

export default async function Home() {
  const posts = await getBlogs({ take: 3, isActive: true });

  return (
    <>
      <Hero />

      {/* Tracking bar overlapping the hero */}
      <div className="relative z-20 mx-auto -mt-10 max-w-3xl px-4 sm:px-6">
        <TrackingForm size="large" />
        <p className="mt-3 text-center text-xs font-medium text-gray-400">
          Tracking codes are issued when a shipment is confirmed — it starts
          with LOG-
        </p>
      </div>

      <div className="mt-14">
        <StatsBand />
      </div>

      <ServicesSection />
      <AboutPreview />
      {/* <WhyChoose /> */}
      <CoverageSection />
      {/* <ProcessSection /> */}
      {/* <CategoriesSection /> */}
      <Testimonials />
      <Partners />
      <BlogSection posts={posts} />
      <FaqSection />
      <QuoteBand />
      <CtaBand />
    </>
  );
}
