import { getRouteById } from "@/actions/route-action";
import { RouteForm } from "@/components/dashboard/route-form";
import NoData from "@/components/no-data";
import BreadCrumbs from "@/components/ui/bread-crumbs";

export const metadata = {
  title: "Edit Route | Dashboard",
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditRoutePage({ params }: PageProps) {
  const { id } = await params;
  const route = await getRouteById(id);

  return (
    <div className="space-y-6">
      <div className="mb-8 flex flex-wrap justify-between gap-x-8 gap-y-6">
        <h2 className="text-lg font-black tracking-tight text-primarymain">Edit Route</h2>
        <BreadCrumbs path="routes" page="Edit" />
      </div>
      {route ? <RouteForm route={route} /> : <NoData title="Route" />}
    </div>
  );
}
