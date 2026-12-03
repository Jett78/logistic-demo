import { MessageCircle, Calendar } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { TeamMember } from "@/types/team";

interface TeamCardProps {
  member: TeamMember;
}

export default function TeamCard({ member }: TeamCardProps) {
  return (
    <Link
      href={`/about/team/${member.slug}`}
      className="group block rounded-2xl bg-white p-6 shadow-xs ring-1 ring-gray-950/5 transition-all duration-300 hover:shadow-xs hover:-translate-y-0.5"
    >
      <div className="flex flex-col items-center text-center">
        <div className="relative">
          {member.avatar ? (
            <Image
              src={member.avatar}
              alt={member.name}
              width={96}
              height={96}
              className="size-24 rounded-full object-cover ring-4 ring-secondarymain/15"
            />
          ) : (
            <div className="flex size-24 items-center justify-center rounded-full bg-primarymain text-3xl font-bold text-white ring-4 ring-secondarymain/15">
              {member.name.charAt(0).toUpperCase()}
            </div>
          )}
          {member.whatsappUrl && (
            <span className="absolute -right-1 -bottom-1 flex size-8 items-center justify-center rounded-full bg-secondarymain text-white shadow-xs">
              <MessageCircle className="size-4" />
            </span>
          )}
        </div>

        <h3 className="mt-5 text-lg font-bold text-gray-900 transition-colors group-hover:text-primarymain">
          {member.name}
        </h3>

        {member.designation && (
          <p className="mt-1 text-sm font-semibold text-secondarymain">
            {member.designation}
          </p>
        )}

        {member.joinedDate && (
          <div className="mt-3 flex items-center gap-1.5 text-xs text-gray-400">
            <Calendar className="size-3.5" />
            <span>
              Joined{" "}
              {new Date(member.joinedDate).toLocaleDateString("en-US", {
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}
