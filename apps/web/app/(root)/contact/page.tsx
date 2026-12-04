import { getPageSeoForMetadata } from "@/actions/page-seo-action";
import type { Metadata } from "next";
import { MessagesSquare } from "lucide-react";
import ContactInfo from "./contact-info";
import ContactForm from "./contact-form";
import { PageHero } from "@/components/sections/page-hero";
import { HERO_IMAGES } from "@/lib/site";
import { getCompanyProfile } from "@/actions/company-profile-action";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeoForMetadata("/contact");

  return {
    title: seo?.metaTitle ?? "Contact Us",
    description:
      seo?.metaDescription ??
      "Talk to our logistics team about a shipment, a route rate or an ongoing delivery.",
    openGraph: {
      title: seo?.ogTitle ?? seo?.metaTitle ?? "Contact Us",
      description: seo?.ogDescription ?? seo?.metaDescription ?? "",
      images: seo?.ogImageKey ? [{ url: seo.ogImageKey }] : [],
    },
  };
}

const ContactPage = async () => {
  let companyInfo = null;

  try {
    const data = await getCompanyProfile();
    if (data) {
      companyInfo = {
        ...data,
        createdAt: data.createdAt?.toString() || "",
        updatedAt: data.updatedAt?.toString() || "",
      };
    }
  } catch (error) {
    console.error("Error fetching company profile:", error);
    companyInfo = null;
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <PageHero
        image={HERO_IMAGES.warehouse}
        breadcrumb="Contact"
        eyebrow="Contact Us"
        icon={MessagesSquare}
        title={
          <>
            Talk to our <span className="text-secondarymain">logistics team</span>
          </>
        }
        description="Questions about a lane, a rate, customs paperwork or a shipment already moving — message us and a real person from the team will reply."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl bg-white p-6 shadow-xs ring-1 ring-gray-950/5 md:p-8">
              <h2 className="text-xl font-bold text-gray-900">
                Send us a message
              </h2>
              <p className="mt-1.5 text-sm text-gray-500">
                For a priced quote, the{" "}
                <a href="/quote" className="font-semibold text-secondarymain hover:underline">
                  Get a Quote form
                </a>{" "}
                gets you a faster, itemised answer.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </div>

          {/* Contact Info Sidebar */}
          <div className="lg:col-span-2">
            <div className="rounded-3xl bg-primarymain p-7 shadow-xs">
              <ContactInfo companyInfo={companyInfo} />
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      {companyInfo?.googleMap && (
        <section className="w-full">
          <iframe
            src={
              companyInfo.googleMap.includes("src=")
                ? companyInfo.googleMap.match(/src="([^"]+)"/)?.[1]
                : companyInfo.googleMap
            }
            loading="lazy"
            title="Company location map"
            className="h-125 w-full border-t border-gray-200"
          ></iframe>
        </section>
      )}
    </div>
  );
};

export default ContactPage;
