import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import { CTA, ImageBand } from "@/components/ui";
import DoctorList from "@/components/doctors/DoctorList";
import { pages } from "@/data";

const page = pages.doctors;

export const metadata: Metadata = page.Metadata;

export default function Doctors() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <DoctorList />
      <ImageBand {...page.Band} />
      <CTA />
    </>
  );
}
