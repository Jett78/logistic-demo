import { getPageSeoForMetadata } from "@/actions/page-seo-action";
import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import StatsSection from "@/components/sections/about/stats-section";
import StorySection from "@/components/sections/about/story-section";
import FeaturesSection from "@/components/sections/about/features-section";
import WhyChooseSection from "@/components/sections/about/why-choose-section";
import TeamSection from "@/components/sections/about/team-section";
import CTASection from "@/components/sections/about/cta-section";
import { PageHero } from "@/components/sections/page-hero";
import { HERO_IMAGES } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeoForMetadata("/about");

  return {
    title: seo?.metaTitle ?? "About Us",
    description:
      seo?.metaDescription ??
      "A Nepal-based logistics company for domestic courier, cargo, international freight, customs clearance and warehousing.",
    openGraph: {
      title: seo?.ogTitle ?? seo?.metaTitle ?? "About Us",
      description: seo?.ogDescription ?? seo?.metaDescription ?? "",
      images: seo?.ogImageKey ? [{ url: seo.ogImageKey }] : [],
    },
  };
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <PageHero
        image={HERO_IMAGES.warehouse}
        breadcrumb="About"
        eyebrow="About Us"
        icon={Building2}
        title={
          <>
            One team for your cargo,{" "}
            <span className="text-secondarymain">door to door</span>
          </>
        }
        description="Domestic courier and cargo, international air and sea freight, in-house customs clearance and warehousing — coordinated from Kathmandu."
      />
      <StorySection />
      <StatsSection />
      <FeaturesSection />
      <WhyChooseSection />
      <TeamSection />
      <CTASection />
    </div>
  );
}
