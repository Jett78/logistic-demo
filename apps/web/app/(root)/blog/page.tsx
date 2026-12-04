import { getPageSeoForMetadata } from "@/actions/page-seo-action";
import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { getBlogs } from "@/actions/blog-action";
import BlogList from "@/components/sections/blog-list";
import { PageHero } from "@/components/sections/page-hero";
import { HERO_IMAGES } from "@/lib/site";
import CtaBand from "@/components/sections/cta-band";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeoForMetadata("/blog");

  return {
    title: seo?.metaTitle ?? "Blog",
    description:
      seo?.metaDescription ??
      "Guides on customs, packing, routes and shipping from Nepal — plus company news.",
    openGraph: {
      title: seo?.ogTitle ?? seo?.metaTitle ?? "Blog",
      description: seo?.ogDescription ?? seo?.metaDescription ?? "",
      images: seo?.ogImageKey ? [{ url: seo.ogImageKey }] : [],
    },
  };
}

export default async function BlogPage() {
  const posts = await getBlogs({ take: 50, isActive: true });

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <PageHero
        image={HERO_IMAGES.plane}
        breadcrumb="Blog"
        eyebrow="Blog"
        icon={BookOpen}
        title={
          <>
            Shipping guides,{" "}
            <span className="text-secondarymain">route news &amp; tips</span>
          </>
        }
        description="How to prepare documents, pack cargo properly, choose between air and sea — and what's changing on the lanes we run."
      />

      <BlogList posts={posts} />
      <CtaBand />
    </div>
  );
}
