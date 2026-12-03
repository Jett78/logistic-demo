import { CoverageAreaForm } from "@/components/dashboard/coverage-area-form";
import BreadCrumbs from "@/components/ui/bread-crumbs";

export const metadata = {
  title: "New Coverage Area | Dashboard",
};

export default function NewCoverageAreaPage() {
  return (
    <div className="space-y-6">
      <div className="mb-8 flex flex-wrap justify-between gap-x-8 gap-y-6">
        <h2 className="text-lg font-black tracking-tight text-primarymain">Create New Coverage Area</h2>
        <BreadCrumbs path="coverage-areas" page="Add" />
      </div>
      <CoverageAreaForm />
    </div>
  );
}
