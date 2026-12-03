import { getTeamMembers } from "@/actions/team-action";
import { SectionHeading } from "@/components/sections/page-hero";
import TeamCard from "./team-card";

export default async function TeamSection() {
  const teamMembers = await getTeamMembers();

  if (teamMembers.length === 0) return null;

  return (
    <section className="bg-[#F5F7FA] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Team"
          title="Meet the people behind your shipments"
          description="Operations, customs, warehousing and support — the team that answers for your cargo at every step."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {teamMembers.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
