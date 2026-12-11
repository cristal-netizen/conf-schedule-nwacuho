import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Travel | NWACUHO 2027",
  description: "Border documents, Vancouver transportation, and the downloadable U.S. attendee travel guide for NWACUHO 2027.",
};

export default function TravelPage() {
  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <div className="mx-auto max-w-6xl space-y-7 px-5 pb-16 pt-8 sm:pt-12">
        <Link href="/2027" className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F443E] hover:underline">
          <ArrowLeft size={16} aria-hidden="true" /> Back to conference
        </Link>

        <header className="rounded-3xl bg-[#1F443E] px-6 py-9 text-white sm:px-10 sm:py-12">
          <h1 className="font-serif text-4xl font-semibold sm:text-5xl">Travel to Vancouver</h1>
          <p className="mt-4 text-[#E4F0EB]">February 8–10, 2027</p>
          <p className="mt-3 flex items-start gap-2 text-sm text-[#E4F0EB]">
            <MapPin size={18} className="shrink-0" aria-hidden="true" />
            <span>Sheraton Vancouver Wall Centre · 1000 Burrard Street, Vancouver, B.C.</span>
          </p>
        </header>

        <section aria-labelledby="us-travel-guide" className="rounded-2xl border border-[#DAE4DE] bg-white p-6 shadow-sm sm:p-8">
          <h2 id="us-travel-guide" className="font-serif text-2xl font-semibold text-[#1F443E]">U.S. attendee travel guide</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
            Find out what to bring to the border, how to get to the conference hotel, and what to check before you leave. The PDF includes customs guidance, hotel information, and a pre-trip checklist.
          </p>
          <a
            href="/2027/nwacuho-us-attendee-travel-guide.pdf"
            download="NWACUHO_2027_US_Attendee_Travel_Guide.pdf"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#1F443E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#315B52]"
          >
            <Download size={18} aria-hidden="true" /> Download the travel guide (PDF)
          </a>
        </section>

        <div className="grid gap-4 md:grid-cols-2">
          <section aria-labelledby="border-documents" className="rounded-2xl border border-[#DAE4DE] bg-white p-6">
            <h2 id="border-documents" className="font-serif text-xl font-semibold text-[#1F443E]">Crossing the border</h2>
            <ul className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600">
              <li><strong>Flying as a U.S. citizen.</strong> Bring a valid U.S. passport book.</li>
              <li><strong>Crossing by land or water as a U.S. citizen.</strong> Bring a valid passport book, passport card, or qualifying state-issued Enhanced Driver’s License or Enhanced ID, such as Washington’s. A standard REAL ID does not qualify. Check requirements with your train, ferry, or cruise operator.</li>
              <li><strong>Traveling on another passport or with a U.S. green card.</strong> Check the entry documents for your status and travel method, and verify your documents for returning to the U.S.</li>
            </ul>
            <a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/check-visa-eta.html" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1F443E] underline underline-offset-4">
              Check Canada’s entry requirements <ExternalLink size={15} aria-hidden="true" />
            </a>
          </section>

          <section aria-labelledby="vancouver-transportation" className="rounded-2xl border border-[#DAE4DE] bg-white p-6">
            <h2 id="vancouver-transportation" className="font-serif text-xl font-semibold text-[#1F443E]">Getting to the hotel</h2>
            <ul className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600">
              <li><strong>From YVR.</strong> Take the Canada Line to Vancouver City Centre and continue to the hotel on foot, by local transit, or by taxi.</li>
              <li><strong>By Amtrak Cascades.</strong> Arrive at Pacific Central Station and take local transit or a taxi to the hotel.</li>
              <li><strong>Driving from Washington.</strong> Check border wait times, road conditions, and parking before leaving.</li>
            </ul>
            <Link href="/2027/venue" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1F443E] underline underline-offset-4">
              See hotel and venue details
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
