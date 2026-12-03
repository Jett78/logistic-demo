import { getLogisticsCategoryById } from "@/actions/logistics-category-action";
import { LogisticsCategoryForm } from "@/components/dashboard/logistics-category-form";
import NoData from "@/components/no-data";
import BreadCrumbs from "@/components/ui/bread-crumbs";

export const metadata = {
  title: "Edit Category | Dashboard",
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditCategoryPage({ params }: PageProps) {
  const { id } = await params;
  const logisticsCategory = await getLogisticsCategoryById(id);

  return (
    <div className="space-y-6">
      <div className="mb-8 flex flex-wrap justify-between gap-x-8 gap-y-6">
        <h2 className="text-lg font-black tracking-tight text-primarymain">Edit Category</h2>
        <BreadCrumbs path="categories" page="Edit" />
      </div>
      {logisticsCategory ? <LogisticsCategoryForm logisticsCategory={logisticsCategory} /> : <NoData title="Category" />}
    </div>
  );
}
