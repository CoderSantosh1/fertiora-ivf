import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import ContactSection from "@/components/contact/ContactSection";
import Locations from "@/components/contact/Locations";
import { pages } from "@/data";

const page = pages.contact;

export const metadata: Metadata = page.Metadata;

export default function Contact() {
  return (
    <>
      <PageHero {...page.PageBanner} />
      <ContactSection />
      <Locations />
    </>
  );
}
