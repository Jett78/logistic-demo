import { notFound } from "next/navigation";
import { getBlogBySlug, getAllBlogSlugs } from "@/actions/blog-action";
import SocialShare from "@/components/buttons/social-share-button";
import { HeroBreadcrumb } from "@/components/sections/page-hero";
import { HERO_IMAGES } from "@/lib/site";
import type { Metadata } from "next";
import type { BlogPostPageProps } from "@/types/components";
import Image from "next/image";
import { Calendar, Clock } from "lucide-react";

function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function readTime(html: string): string {
  const text = html.replace(/<[^>]*>/g, "");
  const words = text.split(/\s+/).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

export async function generateStaticParams() {
  const slugs = await getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    return { title: "Blog Not Found" };
  }

  const metaTitle = blog.seoMeta?.metaTitle || blog.title;
  const metaDescription =
    blog.seoMeta?.metaDescription || blog.description || "";
  const ogImage = blog.seoMeta?.ogImageKey || blog.imageKey;

  return {
    title: metaTitle,
    description: metaDescription,
    openGraph: {
      title: blog.seoMeta?.ogTitle || metaTitle,
      description: blog.seoMeta?.ogDescription || metaDescription,
      images: ogImage ? [{ url: ogImage }] : [],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: blog.seoMeta?.ogTitle || metaTitle,
      description: blog.seoMeta?.ogDescription || metaDescription,
      images: ogImage ? [ogImage] : [],
    },
    robots: blog.seoMeta?.metaRobots || "index, follow",
    alternates: blog.seoMeta?.canonicalUrl
      ? { canonical: blog.seoMeta.canonicalUrl }
      : undefined,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const imageUrl = blog.imageKey || blog.seoMeta?.ogImageKey;

  return (
    <article className="min-h-screen bg-background">
      {/* Hero — photo + brand gradient, centred title and breadcrumb */}
      <div className="relative flex min-h-[340px] items-center overflow-hidden bg-primarymain pt-20 pb-12 sm:min-h-[380px] sm:pt-32 sm:pb-14">
        <Image
          src={imageUrl || HERO_IMAGES.containers}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-primarymain via-primarymain/70 to-primarymain/25" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative w-full text-center">
          <div className="flex items-center justify-center gap-3 text-sm text-white/75">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(blog.createdAt)}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/40" />
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {readTime(blog.description || "")}
            </span>
          </div>

          <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {blog.title}
          </h1>

          <HeroBreadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: blog.title },
            ]}
          />

          <div className="mt-6 flex justify-center">
            <SocialShare slug={blog.slug} title={blog.title} />
          </div>
        </div>
      </div>

      {/* Image */}
      {imageUrl && (
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
          <figure className="overflow-hidden rounded-2xl shadow-xs ring-1 ring-gray-900/5">
            <Image
              src={imageUrl}
              alt={blog.title}
              className="h-64 w-full object-cover sm:h-80 md:h-[28rem]"
              width={1200}
              height={600}
              priority
            />
          </figure>
        </div>
      )}

      {/* Content */}
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div
          className="prose prose-lg prose-gray prose-headings:font-bold prose-headings:tracking-tight prose-a:text-secondarymain prose-a:no-underline hover:prose-a:underline prose-img:rounded-xl"
          dangerouslySetInnerHTML={{
            __html: blog.description || "<p>No content available.</p>",
          }}
        />
      </div>

      {/* Footer */}
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <div className="flex items-center justify-between rounded-2xl bg-gray-50 px-8 py-6 ring-1 ring-gray-900/5">
          <div>
            <p className="text-sm text-gray-400">Written by</p>
            <p className="mt-0.5 text-sm font-semibold text-gray-900">Admin</p>
          </div>
          <SocialShare slug={blog.slug} title={blog.title} />
        </div>
      </div>
    </article>
  );
}
