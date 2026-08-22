import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { EnquiryForm } from "@/components/EnquiryForm";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Future Avenue in Upnor, Kent — email us or send an enquiry and we'll come back to you.",
};

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    site.mapQuery
  )}&output=embed`;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Come and see us, or drop us a line"
        description="We're based in Upnor, Kent. Get in touch and we'll get back to you as quickly as we can."
      />

      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <div className="rounded-2xl border border-brand-100 bg-white p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-brand-950">
                Get in touch
              </h3>
              <dl className="mt-6 space-y-5 text-sm">
                <div>
                  <dt className="font-medium text-brand-600">Email</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${site.email}`}
                      className="text-brand-900 font-medium hover:text-brand-600"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-brand-600">Address</dt>
                  <dd className="mt-1 text-brand-900">
                    {site.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-brand-100">
              <iframe
                title="Future Avenue location map"
                src={mapSrc}
                className="h-72 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <EnquiryForm heading="Send us an enquiry" />
        </div>
      </section>
    </>
  );
}
