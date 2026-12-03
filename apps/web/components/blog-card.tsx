import { Blog } from "@/types/blog";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";

function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function getImageSrc(path: string): string {
  if (path.startsWith("/") || path.startsWith("http")) return path;
  return `/${path}`;
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").trim();
}

function CardBody({ blog }: { blog: Blog }) {
  return (
    <>
      <div className="flex items-center gap-2 text-xs font-medium text-gray-400">
        <CalendarDays className="h-3.5 w-3.5 text-secondarymain" />
        <time dateTime={new Date(blog.createdAt).toISOString()}>
          {formatDate(blog.createdAt)}
        </time>
      </div>

      <h3 className="mt-3 line-clamp-2 text-lg font-bold leading-snug text-gray-900 transition-colors group-hover:text-primarymain">
        {blog.title}
      </h3>

      {blog.description && (
        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-gray-500">
          {stripHtml(blog.description)}
        </p>
      )}

      <div className="mt-auto pt-6">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondarymain">
          Read more
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </>
  );
}

function FeaturedCard({ blog }: { blog: Blog }) {
  const imageUrl = blog.imageKey ? getImageSrc(blog.imageKey) : null;

  return (
    <Link href={`/blog/${blog.slug}`} className="group block h-full">
      <div className="grid h-full gap-0 overflow-hidden rounded-3xl bg-white shadow-xs ring-1 ring-gray-950/5 transition-all hover:shadow-xs lg:grid-cols-2">
        {imageUrl && (
          <div className="relative overflow-hidden">
            <Image
              src={imageUrl}
              alt={blog.title}
              width={800}
              height={500}
              className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-80 lg:h-full"
            />
            <span className="absolute top-4 left-4 rounded-full bg-secondarymain px-3 py-1 text-xs font-bold text-white shadow-xs">
              Featured
            </span>
          </div>
        )}
        <div className="flex flex-col p-8 sm:p-10">
          <CardBody blog={blog} />
        </div>
      </div>
    </Link>
  );
}

function DefaultCard({ blog }: { blog: Blog }) {
  const imageUrl = blog.imageKey ? getImageSrc(blog.imageKey) : null;

  return (
    <Link href={`/blog/${blog.slug}`} className="group block h-full">
      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-xs ring-1 ring-gray-950/5 transition-all hover:shadow-xs hover:-translate-y-0.5">
        {imageUrl && (
          <div className="relative overflow-hidden">
            <Image
              src={imageUrl}
              alt={blog.title}
              width={600}
              height={400}
              className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        )}
        <div className="flex flex-1 flex-col p-6">
          <CardBody blog={blog} />
        </div>
      </div>
    </Link>
  );
}

const BlogCard = ({
  blog,
  featured = false,
}: {
  blog: Blog;
  featured?: boolean;
}) => {
  if (featured) {
    return <FeaturedCard blog={blog} />;
  }
  return <DefaultCard blog={blog} />;
};

export { BlogCard };
export default BlogCard;
