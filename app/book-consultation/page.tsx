import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import BookingSection from "@/components/booking/BookingSection";
import { pages } from "@/data";

const page = pages["book-consultation"];

export const metadata: Metadata = page.Metadata;

export default function BookConsultation() {
  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} accent={page.accent} text={page.text} image={page.image} imageAlt={page.imageAlt} />
      <BookingSection />
    </>
  );
}
