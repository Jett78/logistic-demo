"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import PrimaryButton from "@/components/ui/primary-button";
import FileUpload from "@/components/ui/file-upload";
import FormField from "@/components/forms/form-field";
import { useCrud } from "@/hooks/useCRUD";
import { useForm } from "@/hooks/useForm";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import { API_ROUTES } from "@/config/api-routes";
import { revalidateCoverageAreas } from "@/actions/revalidate-action";
import SubmittingLoader from "@/components/dashboard/submitting-loader";
import type { CoverageAreaFormProps } from "@/types/components";

const TYPES = ["DOMESTIC", "INTERNATIONAL"] as const;

const selectClassName =
  "flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary disabled:cursor-not-allowed disabled:opacity-50";

export function CoverageAreaForm({ coverageArea }: CoverageAreaFormProps) {
  const isEditing = !!coverageArea;

  const { create, put } = useCrud<Record<string, any>>({
    endpoint: API_ROUTES.COVERAGE_AREA,
    queryKey: "coverage-areas",
    isAuthenticated: true,
  });

  const { values, errors, setField } = useForm({
    name: coverageArea?.name || "",
    slug: coverageArea?.slug || "",
    type: coverageArea?.type || "DOMESTIC",
    region: coverageArea?.region || "",
    transitTime: coverageArea?.transitTime || "",
    deliveryDays: coverageArea?.deliveryDays?.toString() || "",
    codAvailable: coverageArea?.codAvailable ?? false,
    description: coverageArea?.description || "",
    sortOrder: coverageArea?.sortOrder?.toString() || "",
    isActive: coverageArea?.isActive ?? true,
  });

  const [imageKey, setImageKey] = useState<string>(coverageArea?.imageKey || "");
  const [uploadKey, setUploadKey] = useState(0);

  const handleRemoveImage = () => {
    setImageKey("");
    setUploadKey((key) => key + 1);
  };

  const isPending = isEditing ? put.isPending : create.isPending;

  const { onSuccess, onError } = useFormSubmit({
    entityName: "Coverage Area",
    redirectPath: "/dashboard/coverage-areas",
    entityId: coverageArea?.id,
    revalidateAction: async () => {
      await revalidateCoverageAreas();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload: Record<string, any> = {
      name: values.name,
      slug: values.slug || undefined,
      type: values.type,
      region: values.region || undefined,
      imageKey: imageKey || undefined,
      transitTime: values.transitTime || undefined,
      deliveryDays:
        values.deliveryDays !== "" ? parseInt(values.deliveryDays, 10) : undefined,
      codAvailable: values.codAvailable,
      description: values.description || undefined,
      isActive: values.isActive,
    };

    if (values.sortOrder !== "") {
      payload.sortOrder = parseInt(values.sortOrder, 10);
    }

    if (isEditing) {
      put.mutate({ id: coverageArea.id, data: payload }, { onSuccess, onError });
    } else {
      create.mutate(payload, { onSuccess, onError });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {isPending && (
        <SubmittingLoader
          status={isEditing ? "Updating coverage area" : "Creating coverage area"}
        />
      )}

      <div className="bg-white rounded-md border border-slate-200 shadow-xs p-6 space-y-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Coverage Area Information</h3>
          <p className="text-xs text-slate-500 mt-1">
            A city, district or country this logistics network delivers to or from.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Name *"
            name="name"
            value={values.name}
            onChange={(e) => setField("name", e.target.value)}
            placeholder="e.g. Kathmandu Valley"
            errors={errors.name}
          />
          <FormField
            label="Slug"
            name="slug"
            value={values.slug}
            onChange={(e) => setField("slug", e.target.value)}
            placeholder="auto-generated-from-name"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Type</label>
            <select
              name="type"
              value={values.type}
              onChange={(e) => setField("type", e.target.value)}
              className={selectClassName}
            >
              {TYPES.map((type) => (
                <option key={type} value={type}>
                  {type.charAt(0) + type.slice(1).toLowerCase()}
                </option>
              ))}
            </select>
          </div>
          <FormField
            label="Region"
            name="region"
            value={values.region}
            onChange={(e) => setField("region", e.target.value)}
            placeholder="e.g. Bagmati Province"
          />
        </div>

        <FormField
          label="Description"
          name="description"
          textarea
          rows={4}
          value={values.description}
          onChange={(e) => setField("description", e.target.value)}
          placeholder="Coverage notes for this area"
        />
      </div>

      <div className="bg-white rounded-md border border-slate-200 shadow-xs p-6 space-y-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Delivery</h3>
          <p className="text-xs text-slate-500 mt-1">
            Typical transit time and cash-on-delivery availability for this area.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Transit Time"
            name="transitTime"
            value={values.transitTime}
            onChange={(e) => setField("transitTime", e.target.value)}
            placeholder="e.g. Same day / 1-2 days"
          />
          <FormField
            label="Delivery Days"
            name="deliveryDays"
            type="number"
            value={values.deliveryDays}
            onChange={(e) => setField("deliveryDays", e.target.value)}
            placeholder="e.g. 2"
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
              {values.codAvailable ? "COD available in this area" : "No COD in this area"}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-md border border-slate-200 shadow-xs p-6 space-y-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Coverage Image</h3>
          <p className="text-xs text-slate-500 mt-1">
            Upload an image for this area. Shown on the public site coverage cards.
          </p>
        </div>

        <FileUpload
          key={uploadKey}
          defaultImage={imageKey}
          onSuccess={(url) => setImageKey(url)}
          returnType="url"
          folder="coverage-areas"
        />

        {imageKey && (
          <Button type="button" variant="outline" onClick={handleRemoveImage}>
            Remove image
          </Button>
        )}
      </div>

      <div className="bg-white rounded-md border border-slate-200 shadow-xs p-6 space-y-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Settings</h3>
          <p className="text-xs text-slate-500 mt-1">Control display order and visibility.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Sort Order"
            name="sortOrder"
            type="number"
            value={values.sortOrder}
            onChange={(e) => setField("sortOrder", e.target.value)}
            placeholder="0"
          />

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Status</label>
            <select
              name="isActive"
              value={values.isActive ? "true" : "false"}
              onChange={(e) => setField("isActive", e.target.value === "true")}
              className={selectClassName}
            >
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        <PrimaryButton
          type="submit"
          text={isEditing ? "Update Coverage Area" : "Create Coverage Area"}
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
