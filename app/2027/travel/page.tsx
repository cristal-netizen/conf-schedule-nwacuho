import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Download, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Travel | NWACUHO 2027",
  description: "Plan your trip to NWACUHO 2027 with travel guidance for attendees coming from Canada and the U.S., hotel directions, and the downloadable U.S. attendee guide.",
};

const domesticTravel = { id: "traveling-within-canada", title: "Traveling from within Canada" } as const;

const sections = [
  { id: "travel-documents", title: "Travel documents" },
  { id: "customs-and-special-cases", title: "Customs and special cases" },
  { id: "getting-to-the-conference", title: "Getting to the conference" },
  { id: "during-your-stay", title: "During your stay" },
  { id: "before-you-leave", title: "Before you leave" },
] as const;

const conferenceUrl = "https://nwacuho.org/page/AnnualConference";
const canadaEntryUrl = "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/check-visa-eta.html";
const usBorderDocumentsUrl = "https://www.help.cbp.gov/s/article/Article-1467?language=en_US";
const resourceClass = "font-semibold text-[#1F443E] underline underline-offset-4 hover:text-[#315B52]";

function GuideSection({ section, children }: { section: (typeof sections)[number] | typeof domesticTravel; children: ReactNode }) {
  return (
    <section id={section.id} aria-labelledby={section.id + "-heading"} className="scroll-mt-4 rounded-2xl border border-[#DAE4DE] bg-white p-6 shadow-sm sm:p-8">
      <h2 id={section.id + "-heading"} className="font-serif text-2xl font-semibold text-[#1F443E] sm:text-3xl">{section.title}</h2>
      <div className="mt-5 space-y-5 text-sm leading-relaxed text-slate-700">{children}</div>
    </section>
  );
}

function Topic({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <h3 className="text-base font-semibold text-[#1F443E]">{title}</h3>
      {children}
    </div>
  );
}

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
          <a
            href="/2027/nwacuho-us-attendee-travel-guide.pdf"
            download="NWACUHO_2027_US_Attendee_Travel_Guide.pdf"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#F1E9DA] px-5 py-3 text-sm font-semibold text-[#1F443E] hover:bg-white"
          >
            <Download size={18} aria-hidden="true" /> Download the U.S. travel guide (PDF)
          </a>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <nav aria-labelledby="guide-navigation" className="rounded-2xl border border-[#DAE4DE] bg-white p-5 lg:sticky lg:top-5">
            <h2 id="guide-navigation" className="font-semibold text-[#1F443E]">Travel guide</h2>
            <ul className="mt-2">
              {[domesticTravel, ...sections].map(({ id, title }) => (
                <li key={id}>
                  <a href={`#${id}`} className="flex min-h-11 items-center py-2 text-sm text-[#315B52] hover:underline">{title}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-6">
            <GuideSection section={domesticTravel}>
              <p>If your entire trip stays within Canada, use the domestic travel guidance below. If your itinerary connects through the U.S. or crosses the border by road, check the entry and return requirements for that route.</p>
              <div className="grid gap-5 sm:grid-cols-2">
                <Topic title="Fly to Vancouver (YVR)">
                  <p>Bring acceptable ID for a domestic flight and use the same name on your ticket. From YVR, take the Canada Line to Vancouver City Centre, then walk or take a short transit or taxi ride to the hotel.</p>
                  <ul className="flex flex-wrap gap-x-4 gap-y-2">
                    <li><a href="https://travel.gc.ca/air/identification-requirements" className={resourceClass}>Domestic flight ID requirements</a></li>
                    <li><a href="https://www.yvr.ca/en/passengers/transportation/public-transportation" className={resourceClass}>YVR airport transit</a></li>
                  </ul>
                </Topic>
                <Topic title="Take a ferry from Vancouver Island">
                  <p>From Victoria, take Swartz Bay to Tsawwassen. From Nanaimo, check Departure Bay to Horseshoe Bay or Duke Point to Tsawwassen. Check sailing times and reservation options, and plan your transfer from the mainland terminal to downtown Vancouver.</p>
                  <p><a href="https://www.bcferries.com/current-conditions/departures" className={resourceClass}>BC Ferries routes and departures</a></p>
                </Topic>
                <Topic title="Drive to Vancouver">
                  <p>Check DriveBC for road and weather conditions, especially if your route crosses a mountain pass. February falls within the winter tire requirement period on designated B.C. routes. Check the hotel’s parking options before you leave.</p>
                  <ul className="flex flex-wrap gap-x-4 gap-y-2">
                    <li><a href="https://www.drivebc.ca/" className={resourceClass}>DriveBC road conditions</a></li>
                    <li><a href="https://www2.gov.bc.ca/gov/content/transportation/driving-and-cycling/traveller-information/seasonal/winter-driving/winter-tires-and-chains" className={resourceClass}>B.C. winter tire requirements</a></li>
                  </ul>
                </Topic>
                <Topic title="Arrive by train or local transit">
                  <p>VIA Rail’s Canadian serves Vancouver’s Pacific Central Station. Check the schedule for your travel dates before booking. If you’re coming from Metro Vancouver or transferring from the station, use TransLink to plan your trip to the hotel at 1000 Burrard Street.</p>
                  <ul className="flex flex-wrap gap-x-4 gap-y-2">
                    <li><a href="https://www.viarail.ca/en/plan/train-schedules/vancouver-jasper-winnipeg-toronto" className={resourceClass}>VIA Rail schedule</a></li>
                    <li><a href="https://www.translink.ca/" className={resourceClass}>TransLink trip planning</a></li>
                  </ul>
                </Topic>
              </div>
              <p>Use the <a href="#getting-to-the-conference" className={resourceClass}>conference hotel and booking information</a> to plan your stay. Registration prices are listed in U.S. dollars and the hotel rate is listed in Canadian dollars.</p>
            </GuideSection>

            <GuideSection section={sections[0]}>
              <dl className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-[#EDF3F0] p-4">
                  <dt className="font-semibold text-[#1F443E]">U.S. citizen flying to Canada</dt>
                  <dd className="mt-2">Bring a valid U.S. passport book for each traveler, including children. U.S. citizens do not need a Canadian visitor visa or an electronic travel authorization (eTA) for a short visit.</dd>
                </div>
                <div className="rounded-xl bg-[#EDF3F0] p-4">
                  <dt className="font-semibold text-[#1F443E]">U.S. citizen crossing by land or water</dt>
                  <dd className="mt-2">Bring a valid passport book, passport card, or qualifying state-issued Enhanced Driver’s License (EDL) or Enhanced ID (EID), such as Washington’s. A standard REAL ID does not qualify. Check requirements with your train, ferry, or cruise operator. Carry a passport book if you may need to fly home.</dd>
                </div>
                <div className="rounded-xl bg-[#EDF3F0] p-4">
                  <dt className="font-semibold text-[#1F443E]">U.S. green card holder</dt>
                  <dd className="mt-2">Bring your valid passport and U.S. green card or accepted proof of status. For direct land or water entry from the U.S., Canada accepts a valid green card or equivalent proof alone. U.S. lawful permanent residents do not need a Canadian visa or eTA.</dd>
                </div>
                <div className="rounded-xl bg-[#EDF3F0] p-4">
                  <dt className="font-semibold text-[#1F443E]">U.S. resident with another status</dt>
                  <dd className="mt-2">Check Canadian entry requirements for your nationality and travel method. Verify the documents you need to return to the U.S. before booking.</dd>
                </div>
              </dl>
              <Topic title="At the border">
                <p>Keep your NWACUHO registration confirmation, hotel address, travel dates, and return plans handy. If asked why you’re visiting, explain that you’re attending the NWACUHO Annual Conference in Vancouver and give the dates of your stay.</p>
              </Topic>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                <li><a href={canadaEntryUrl} className={resourceClass}>Canada’s entry checker</a></li>
                <li><a href="https://www.cbsa-asfc.gc.ca/travel-voyage/td-dv-eng.html" className={resourceClass}>Canadian border ID</a></li>
                <li><a href="https://dol.wa.gov/id-cards/enhanced-id-card-eid/get-enhanced-id-card-eid" className={resourceClass}>Washington Enhanced ID</a></li>
                <li><a href={usBorderDocumentsUrl} className={resourceClass}>U.S. border documents</a></li>
              </ul>
            </GuideSection>

            <GuideSection section={sections[1]}>
              <div className="grid gap-5 sm:grid-cols-2">
                <Topic title="Entering Canada">
                  <p>Declare food, plants, animal products, firearms, and other weapons. Check restrictions before packing. Report currency and monetary instruments totaling C$10,000 or more, or the foreign equivalent, when entering or leaving Canada.</p>
                  <p><a href="https://cbsa-asfc.gc.ca/travel-voyage/signage-signalisation-eng.html" className={resourceClass}>Canadian customs declarations</a></p>
                </Topic>
                <Topic title="Returning to the U.S.">
                  <p>Declare purchases and agricultural items, including food and plants. Keep receipts handy. If you’re driving, confirm port hours and check wait times in the direction you’re traveling.</p>
                  <ul className="flex flex-wrap gap-x-4 gap-y-2">
                    <li><a href="https://www.help.cbp.gov/s/article/Article-1448?language=en_US" className={resourceClass}>U.S. food rules</a></li>
                    <li><a href="https://www.cbsa-asfc.gc.ca/bwt-taf/menu-eng.html" className={resourceClass}>Canada-bound waits</a></li>
                    <li><a href="https://bwt.cbp.gov/" className={resourceClass}>U.S.-bound waits</a></li>
                  </ul>
                </Topic>
                <Topic title="Cannabis and CBD">
                  <p>Keep cannabis, edibles, oils, and CBD products out of your luggage and vehicle. Canadian border restrictions apply in both directions.</p>
                  <p><a href="https://www.cbsa-asfc.gc.ca/travel-voyage/cannabis-eng.html" className={resourceClass}>Cannabis border rules</a></p>
                </Topic>
                <Topic title="Traveling with children">
                  <p>For entry to Canada, a child traveling with one parent or another adult should carry a consent letter from the parent or guardian who is staying home, plus relevant custody papers. For return to the U.S. by land or sea, U.S. citizens under 16 may use an original or copy of their U.S. birth certificate. Check Canada’s and your carrier’s requirements separately.</p>
                  <p><a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/minor-children-travelling-canada.html" className={resourceClass}>Canada’s guidance for minors</a></p>
                </Topic>
                <Topic title="Traveling with pets">
                  <p>Check Canada’s entry rules for your pet and your carrier’s requirements. Complete a CDC Dog Import Form for each dog returning to the U.S. and check the requirements for its recent travel history.</p>
                  <ul className="flex flex-wrap gap-x-4 gap-y-2">
                    <li><a href="https://inspection.canada.ca/en/travelling-pets-food-plants/travelling-pets" className={resourceClass}>Canada’s pet entry rules</a></li>
                    <li><a href="https://www.cdc.gov/importation/dogs/dog-import-form-instructions.html" className={resourceClass}>CDC Dog Import Form</a></li>
                  </ul>
                </Topic>
                <Topic title="Prior DUI or other conviction">
                  <p>A conviction can affect admissibility to Canada. Check Canadian immigration guidance before paying for travel.</p>
                  <p><a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/admissibility-enforcement/overcome-criminal-convictions/impaired-driving.html" className={resourceClass}>Impaired-driving convictions</a></p>
                </Topic>
              </div>
              <div className="rounded-xl bg-[#EDF3F0] p-4">
                <Topic title="Attending, presenting, or exhibiting">
                  <p>Conference attendance can qualify as a business visit. Presenters and exhibitors should carry their confirmation or invitation. If you’ll provide services or do paid work in Canada, check the rules for your specific activities before you travel.</p>
                  <p><a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/business/visitors-events-conferences.html" className={resourceClass}>Conference and business visitors</a></p>
                </Topic>
              </div>
            </GuideSection>

            <GuideSection section={sections[2]}>
              <div className="rounded-xl bg-[#EDF3F0] p-4">
                <Topic title="Conference hotel">
                  <p>Sheraton Vancouver Wall Centre, 1000 Burrard Street, Vancouver, B.C. NWACUHO lists the conference rate at C$229 per night and a January 14, 2027 booking deadline. Check-in is at 4 p.m. and checkout is at 11 a.m. Request accessible room features when you reserve.</p>
                  <ul className="flex flex-wrap gap-x-4 gap-y-2">
                    <li><a href={conferenceUrl} className={resourceClass}>Conference and hotel booking</a></li>
                    <li><Link href="/2027/venue" className={resourceClass}>Hotel and venue details</Link></li>
                  </ul>
                </Topic>
              </div>
              <Topic title="Fly into Vancouver International Airport (YVR)">
                <p>Take the Canada Line to Vancouver City Centre. The train reaches downtown in under 30 minutes. Budget for the airport transit surcharge and allow time to walk, take local transit, or get a taxi to the hotel. On the way home, allow time for U.S. customs and immigration at YVR before boarding.</p>
                <ul className="flex flex-wrap gap-x-4 gap-y-2">
                  <li><a href="https://www.yvr.ca/en/passengers/transportation/public-transportation" className={resourceClass}>YVR airport transit</a></li>
                  <li><a href="https://www.cbp.gov/travel/preclearance" className={resourceClass}>U.S. airport preclearance</a></li>
                </ul>
              </Topic>
              <Topic title="Take Amtrak Cascades from Seattle">
                <p>Book to Pacific Central Station in Vancouver, B.C., then take local transit or a taxi to the hotel. Check Amtrak’s international check-in and document requirements in both directions.</p>
                <p><a href="https://www.amtrak.com/crossing-the-us-canadian-border" className={resourceClass}>Amtrak border documents</a></p>
              </Topic>
              <Topic title="Drive from Washington">
                <p>Check conditions at the I-5 Peace Arch and SR 543 Pacific Highway crossings. Bring your driver’s license, registration, and proof of insurance. Confirm Canadian coverage and cross-border permission for rental cars, check hotel parking costs, and review B.C. winter tire rules for your route.</p>
                <ul className="flex flex-wrap gap-x-4 gap-y-2">
                  <li><a href="https://apps.wsdot.wa.gov/travel/roads-bridges/border-crossings" className={resourceClass}>WSDOT border cameras</a></li>
                  <li><a href="https://www2.gov.bc.ca/gov/content/transportation/driving-and-cycling/traveller-information/seasonal/winter-driving/winter-tires-and-chains" className={resourceClass}>B.C. winter driving requirements</a></li>
                </ul>
              </Topic>
            </GuideSection>

            <GuideSection section={sections[3]}>
              <Topic title="Money and institutional travel">
                <p>NWACUHO lists registration in U.S. dollars and the hotel rate in Canadian dollars. Budget for taxes and any card fees. Save your itemized hotel folio and transit or parking receipts if your institution requires them for reimbursement.</p>
              </Topic>
              <Topic title="Getting around downtown">
                <p>Check TransLink for fares, trip planning, elevator alerts, and accessible transit information. Pack layers for February weather and allow extra time when walking with luggage or between conference activities in the rain.</p>
                <ul className="flex flex-wrap gap-x-4 gap-y-2">
                  <li><a href="https://www.translink.ca/transit-fares" className={resourceClass}>TransLink fares</a></li>
                  <li><a href="https://www.translink.ca/rider-guide/transit-accessibility" className={resourceClass}>TransLink accessibility</a></li>
                </ul>
              </Topic>
              <Topic title="Mobile service and health">
                <p>Check whether your U.S. plan includes data, calls, and texts in Canada. Save your hotel address, confirmation, and maps for offline use. Confirm whether your health coverage applies in Canada. Call 911 for emergencies.</p>
                <p><a href="https://travel.state.gov/en/international-travel/travel-advisories/canada.html" className={resourceClass}>U.S. travel guidance for Canada</a></p>
              </Topic>
            </GuideSection>

            <GuideSection section={sections[4]}>
              <ul className="list-disc space-y-2 pl-5">
                <li>Verify ID for your travel method. If your itinerary crosses the border, check documents for both directions.</li>
                <li>Save your NWACUHO registration, hotel confirmation, and return itinerary.</li>
                <li>Confirm your airport or station transfer, parking, or accessibility arrangements.</li>
                <li>Check Canadian-dollar expenses, your mobile plan, health coverage, and reimbursement rules.</li>
                <li>Check current road, sailing, or flight conditions and any customs rules for your route.</li>
              </ul>
            </GuideSection>
          </div>
        </div>
      </div>
    </div>
  );
}
