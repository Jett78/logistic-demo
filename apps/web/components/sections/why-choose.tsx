import { SectionHeading } from "@/components/sections/page-hero";

const REASONS = [
  {
    number: "01",
    title: "One Partner, Every Mode",
    text: "Courier, road, air and sea under one roof — no juggling five agents for one shipment.",
  },
  {
    number: "02",
    title: "Reliability You Can Track",
    text: "Every confirmed shipment gets a LOG- tracking code and a live status timeline.",
  },
  {
    number: "03",
    title: "Customs Without the Headache",
    text: "Our own team handles classification, duty and paperwork at TIA and the India border.",
  },
  {
    number: "04",
    title: "Global Reach, Local Team",
    text: "Partner offices across Asia, the Gulf and beyond — with a support team right here in Nepal.",
  },
];

export default function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-primarymain py-24 sm:py-28">
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1.5px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          eyebrow="Why Choose Us"
          title="Why businesses ship with us"
          description="Four reasons importers, exporters and online sellers across Nepal trust us with their cargo."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason) => (
            <div
              key={reason.number}
              className="rounded-2xl bg-white/5 p-7 shadow-xs ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/10"
            >
              <p className="text-4xl font-extrabold text-secondarymain">
                {reason.number}
              </p>
              <h3 className="mt-4 text-lg font-bold text-white">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                {reason.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
