import { getCoverageAreaById } from "@/actions/coverage-area-action";
import { CoverageAreaForm } from "@/components/dashboard/coverage-area-form";
import NoData from "@/components/no-data";
import BreadCrumbs from "@/components/ui/bread-crumbs";

export const metadata = {
  title: "Edit Coverage Area | Dashboard",
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditCoverageAreaPage({ params }: PageProps) {
  const { id } = await params;
  const coverageArea = await getCoverageAreaById(id);

  return (
    <div className="space-y-6">
      <div className="mb-8 flex flex-wrap justify-between gap-x-8 gap-y-6">
        <h2 className="text-lg font-black tracking-tight text-primarymain">Edit Coverage Area</h2>
        <BreadCrumbs path="coverage-areas" page="Edit" />
      </div>
      {coverageArea ? <CoverageAreaForm coverageArea={coverageArea} /> : <NoData title="Coverage Area" />}
    </div>
  );
}
