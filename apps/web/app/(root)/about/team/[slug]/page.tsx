import { notFound } from "next/navigation";
import { getTeamMemberBySlug } from "@/actions/team-action";
import { MessageCircle, Calendar, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = await getTeamMemberBySlug(slug);

  if (!member) return { title: "Team Member Not Found" };

  return {
    title: `${member.name} - Team`,
    description: member.message || `Meet ${member.name}${member.designation ? `, ${member.designation}` : ""}`,
    openGraph: {
      title: member.name,
      description: member.message || "",
      images: member.avatar ? [{ url: member.avatar }] : [],
    },
  };
}

export default async function TeamMemberPage({ params }: PageProps) {
  const { slug } = await params;
  const member = await getTeamMemberBySlug(slug);

  if (!member) notFound();

  return (
    <section className="min-h-screen bg-[#F5F7FA] pt-36 pb-24 sm:pt-44">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/about"
          className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition-colors hover:text-primarymain"
        >
          <ArrowLeft className="size-4" />
          Back to About
        </Link>

        <div className="overflow-hidden rounded-3xl bg-white shadow-xs ring-1 ring-gray-950/5">
          <div className="grid gap-0 lg:grid-cols-2">
            {/* Profile Picture */}
            <div className="relative order-1 flex items-center justify-center bg-linear-to-br from-primarymain to-primarymain/85 p-12 lg:order-2 lg:p-16">
              <div className="relative">
                {member.avatar ? (
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    width={288}
                    height={288}
                    className="size-64 rounded-2xl object-cover ring-4 ring-white/20 shadow-xs sm:size-72"
                  />
                ) : (
                  <div className="flex size-64 items-center justify-center rounded-2xl bg-white/10 text-7xl font-bold text-white ring-4 ring-white/20 shadow-xs sm:size-72">
                    {member.name.charAt(0).toUpperCase()}
                  </div>
                )}

                {member.whatsappUrl && (
                  <a
                    href={member.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute -right-3 -bottom-3 flex size-12 items-center justify-center rounded-xl bg-secondarymain text-white shadow-xs transition-colors"
                  >
                    <MessageCircle className="size-6" />
                  </a>
                )}
              </div>
            </div>

            {/* Message */}
            <div className="order-2 flex flex-col justify-center p-10 lg:order-1 lg:p-14">
              <div>
                <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                  {member.name}
                </h1>

                {member.designation && (
                  <p className="mt-2 text-lg font-semibold text-secondarymain">
                    {member.designation}
                  </p>
                )}

                {member.joinedDate && (
                  <div className="mt-4 flex items-center gap-2 text-sm text-gray-400">
                    <Calendar className="size-4" />
                    <span>
                      Joined{" "}
                      {new Date(member.joinedDate).toLocaleDateString("en-US", {
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                )}
              </div>

              {member.message && (
                <div className="mt-8">
                  <div className="mb-6 h-1 w-12 rounded-full bg-secondarymain" />
                  <p className="leading-relaxed whitespace-pre-line text-gray-500">
                    {member.message}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
