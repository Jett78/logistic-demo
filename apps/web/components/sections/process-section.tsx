import { ClipboardList, PackageCheck, Truck, Warehouse } from "lucide-react";
import { SectionHeading } from "@/components/sections/page-hero";

const STEPS = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Request a Quote",
    text: "Tell us the lane, cargo and weight. We reply with a clear, itemised price.",
  },
  {
    number: "02",
    icon: PackageCheck,
    title: "Pickup & Documentation",
    text: "We collect from your door and handle invoices, packing lists and customs papers.",
  },
  {
    number: "03",
    icon: Truck,
    title: "In Transit",
    text: "Your shipment moves by road, air or sea — follow it live with your LOG- tracking code.",
  },
  {
    number: "04",
    icon: Warehouse,
    title: "Delivery & POD",
    text: "Delivered to the door with proof of delivery — and COD settled to your account.",
  },
];

export default function ProcessSection() {
  return (
    <section className="bg-[#F5F7FA] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="From your door to theirs, in four steps"
          description="One point of contact at every stage — you always know where your shipment is and who is holding it."
        />

        <div className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute top-10 right-[12%] left-[12%] hidden border-t-2 border-dashed border-secondarymain/30 lg:block" />
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="relative rounded-2xl bg-white p-7 text-center shadow-xs ring-1 ring-gray-950/5"
            >
              <span className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primarymain text-white shadow-xs ring-8 ring-[#F5F7FA]">
                <step.icon className="h-8 w-8" />
                <span className="absolute -top-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-secondarymain text-[11px] font-extrabold text-white">
                  {step.number.slice(1)}
                </span>
              </span>
              <h3 className="mt-5 text-lg font-bold text-gray-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
