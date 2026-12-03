"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import PrimaryButton from "@/components/ui/primary-button";
import FormField from "@/components/forms/form-field";
import { useCrud } from "@/hooks/useCRUD";
import { useForm } from "@/hooks/useForm";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import { API_ROUTES } from "@/config/api-routes";
import { revalidateRoutes } from "@/actions/revalidate-action";
import SubmittingLoader from "@/components/dashboard/submitting-loader";
import { X, Plus } from "lucide-react";
import type { LogisticRouteFormProps } from "@/types/components";
import type { CoverageArea } from "@/types/coverage-area";
import type { LogisticsCategory } from "@/types/logistics-category";

const MODES = ["ROAD", "AIR", "SEA", "COURIER", "MULTIMODAL"] as const;
const STATUSES = ["draft", "active", "expired", "closed"] as const;

const selectClassName =
  "flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary disabled:cursor-not-allowed disabled:opacity-50";

export function RouteForm({ route }: LogisticRouteFormProps) {
  const isEditing = !!route;

  const { create, put } = useCrud<Record<string, any>>({
    endpoint: API_ROUTES.ROUTE,
    queryKey: "routes",
    isAuthenticated: true,
  });

  const { getAllPaginated: getCoverageAreas } = useCrud<CoverageArea>({
    endpoint: API_ROUTES.COVERAGE_AREA,
    queryKey: "coverage-areas",
    isAuthenticated: true,
  });

  const { getAllPaginated: getCategories } = useCrud<LogisticsCategory>({
    endpoint: API_ROUTES.LOGISTICS_CATEGORY,
    queryKey: "logistics-categories",
    isAuthenticated: true,
  });

  const { data: coverageData } = getCoverageAreas({ take: 100, skip: 0 });
  const { data: categoriesData } = getCategories({ take: 100, skip: 0 });
  const coverageAreas = coverageData?.items || [];
  const categories = categoriesData?.items || [];

  const { values, handleChange, setField } = useForm({
    title: route?.title || "",
    slug: route?.slug || "",
    originId: route?.originId || "",
    destinationId: route?.destinationId || "",
    categoryId: route?.categoryId || "",
    mode: route?.mode || "ROAD",
    transitTime: route?.transitTime || "",
    startingPricePerKg: route?.startingPricePerKg?.toString() || "",
    minCharge: route?.minCharge?.toString() || "",
    currency: route?.currency || "NPR",
    codAvailable: route?.codAvailable ?? false,
    description: route?.description || "",
    featured: route?.featured ?? false,
    status: route?.status || "draft",
  });

  const [includedServices, setIncludedServices] = useState<string[]>(
    route?.includedServices || []
  );
  const [newService, setNewService] = useState("");

  const isPending = isEditing ? put.isPending : create.isPending;

  const { onSuccess, onError } = useFormSubmit({
    entityName: "Route",
    redirectPath: "/dashboard/routes",
    entityId: route?.id,
    revalidateAction: revalidateRoutes,
  });

  const addService = () => {
    if (newService.trim()) {
      setIncludedServices([...includedServices, newService.trim()]);
      setNewService("");
    }
  };

  const removeService = (index: number) => {
    setIncludedServices(includedServices.filter((_, i) => i !== index));
  };

  const updateService = (index: number, value: string) => {
    setIncludedServices(includedServices.map((s, i) => (i === index ? value : s)));
  };

  const handleServiceKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addService();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload: Record<string, any> = {
      title: values.title,
      slug: values.slug || undefined,
      originId: values.originId,
      destinationId: values.destinationId,
      categoryId: values.categoryId || undefined,
      mode: values.mode,
      transitTime: values.transitTime || undefined,
      startingPricePerKg:
        values.startingPricePerKg !== "" ? parseFloat(values.startingPricePerKg) : undefined,
      minCharge: values.minCharge !== "" ? parseFloat(values.minCharge) : undefined,
      currency: values.currency || undefined,
      codAvailable: values.codAvailable,
      description: values.description || undefined,
      includedServices: includedServices.length > 0 ? includedServices : undefined,
      featured: values.featured,
      status: values.status,
    };

    if (isEditing) {
      put.mutate({ id: route.id, data: payload }, { onSuccess, onError });
    } else {
      create.mutate(payload, { onSuccess, onError });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {isPending && <SubmittingLoader status={isEditing ? "Updating route" : "Creating route"} />}

      {/* Basic Info */}
      <div className="bg-white rounded-md border border-slate-200 shadow-xs p-6 space-y-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Route Information</h3>
          <p className="text-xs text-slate-500 mt-1">The lane this rate card covers.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Route Title *"
            name="title"
            value={values.title}
            onChange={handleChange}
            placeholder="e.g. Kathmandu to Pokhara Overnight Cargo"
          />
          <FormField
            label="Slug"
            name="slug"
            value={values.slug}
            onChange={handleChange}
            placeholder="auto-generated-from-title"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Origin *</label>
            <select
              name="originId"
              value={values.originId}
              onChange={(e) => setField("originId", e.target.value)}
              className={selectClassName}
            >
              <option value="">Select origin</option>
              {coverageAreas.map((area) => (
                <option key={area.id} value={area.id}>
                  {area.name} ({area.type.charAt(0) + area.type.slice(1).toLowerCase()})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Destination *</label>
            <select
              name="destinationId"
              value={values.destinationId}
              onChange={(e) => setField("destinationId", e.target.value)}
              className={selectClassName}
            >
              <option value="">Select destination</option>
              {coverageAreas.map((area) => (
                <option key={area.id} value={area.id}>
                  {area.name} ({area.type.charAt(0) + area.type.slice(1).toLowerCase()})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Category</label>
            <select
              name="categoryId"
              value={values.categoryId}
              onChange={(e) => setField("categoryId", e.target.value)}
              className={selectClassName}
            >
              <option value="">No category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Mode</label>
            <select
              name="mode"
              value={values.mode}
              onChange={(e) => setField("mode", e.target.value)}
              className={selectClassName}
            >
              {MODES.map((mode) => (
                <option key={mode} value={mode}>
                  {mode.charAt(0) + mode.slice(1).toLowerCase()}
                </option>
              ))}
            </select>
          </div>

          <FormField
            label="Transit Time"
            name="transitTime"
            value={values.transitTime}
            onChange={handleChange}
            placeholder="e.g. Overnight (12-18 hrs)"
          />
        </div>

        <FormField
          label="Description"
          name="description"
          textarea
          rows={5}
          value={values.description}
          onChange={handleChange}
          placeholder="What this route offers, cut-off times, notes"
        />
      </div>

      {/* Pricing */}
      <div className="bg-white rounded-md border border-slate-200 shadow-xs p-6 space-y-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Pricing</h3>
          <p className="text-xs text-slate-500 mt-1">Starting rate and minimum charge for this lane.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <FormField
            label="Starting Price / kg"
            name="startingPricePerKg"
            type="number"
            value={values.startingPricePerKg}
            onChange={handleChange}
            placeholder="85"
          />
          <FormField
            label="Minimum Charge"
            name="minCharge"
            type="number"
            value={values.minCharge}
            onChange={handleChange}
            placeholder="350"
          />
          <FormField
            label="Currency"
            name="currency"
            value={values.currency}
            onChange={handleChange}
            placeholder="NPR"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Cash on Delivery</label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setField("codAvailable", !values.codAvailable)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                values.codAvailable ? "bg-primarymain" : "bg-slate-200"
              }`}
            >
              <span
                className={`pointer-events-none inline-block size-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  values.codAvailable ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
            <span className="text-sm text-slate-500">
              {values.codAvailable ? "COD available on this route" : "No COD on this route"}
            </span>
          </div>
        </div>
      </div>

      {/* Included Services */}
      <div className="bg-white rounded-md border border-slate-200 shadow-xs p-6 space-y-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Included Services</h3>
          <p className="text-xs text-slate-500 mt-1">
            Add what is included on this route, e.g. Door pickup, COD handling, SMS tracking updates.
          </p>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={newService}
            onChange={(e) => setNewService(e.target.value)}
            onKeyDown={handleServiceKeyDown}
            placeholder="Type a service and press Enter"
            className="flex-1 h-10 rounded-md border border-slate-200 bg-white px-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
          <Button type="button" variant="outline" onClick={addService} className="shrink-0">
            <Plus className="size-4" />
          </Button>
        </div>

        {includedServices.length > 0 && (
          <div className="flex flex-col gap-2">
            {includedServices.map((service, index) => (
              <div
                key={`service-${index}`}
                className="flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1"
              >
                <input
                  type="text"
                  value={service}
                  onChange={(e) => updateService(index, e.target.value)}
                  className="flex-1 min-w-0 border-0 bg-transparent px-1 py-0.5 text-sm text-slate-700 focus:outline-none focus:ring-0 placeholder:text-slate-400"
                  placeholder="Included service"
                />
                <button
                  type="button"
                  onClick={() => removeService(index)}
                  className="text-slate-400 hover:text-red-500 transition-colors p-1"
                >
                  <X className="size-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Status & Visibility */}
      <div className="bg-white rounded-md border border-slate-200 shadow-xs p-6 space-y-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Status & Visibility</h3>
          <p className="text-xs text-slate-500 mt-1">Only active routes are shown on the public site.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Status</label>
            <select
              name="status"
              value={values.status}
              onChange={(e) => setField("status", e.target.value)}
              className={selectClassName}
            >
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Featured</label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setField("featured", !values.featured)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  values.featured ? "bg-primarymain" : "bg-slate-200"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block size-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    values.featured ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
              <span className="text-sm text-slate-500">
                {values.featured ? "Shown in featured routes" : "Not featured"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <PrimaryButton
          type="submit"
          text={isEditing ? "Update Route" : "Create Route"}
          disabled={isPending}
        />
        <Button
          type="button"
          variant="outline"
          onClick={() => window.history.back()}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
