import type { Metadata } from "next";
import { NavyCta } from "@/components/NavyCta";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ServicesCatalogue } from "@/components/ServicesCatalogue";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Photography, Printing & Album Services in Basavanagudi",
  description:
    "All services at Siri Colour Lab, Basavanagudi: wedding & pre-wedding photography, baby & maternity shoots, photo printing, albums, canvas, restoration & gifts.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Our services"
        text={`${services.length} services under one roof in Gandhi Bazaar, from wedding films to a single print.`}
        image="/video/lab-banner-poster.webp"
        video="/video/lab-banner.mp4"
        crumbs={[{ name: "Services", path: "/services" }]}
      />

      <div className="map-texture">
        <div className="mx-auto max-w-7xl px-5 pt-10 pb-20 lg:px-8 lg:pb-24">
          <ServicesCatalogue services={services} />
          <Reveal className="mt-20">
            <NavyCta
              eyebrow="Not sure what you need?"
              title="Tell us, we'll suggest"
              text="Send a photo, a size or just an idea on WhatsApp. We'll reply with options and a quote."
              message="Hi Siri Colour Lab, I'm not sure which service I need. Can you help?"
            />
          </Reveal>
        </div>
      </div>
    </>
  );
}
