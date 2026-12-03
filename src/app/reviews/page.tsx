import type { Metadata } from "next";
import Link from "next/link";
import TestimonialCard from "@/components/TestimonialCard";
import CTASection from "@/components/CTASection";
import FAQSection from "@/components/FAQSection";
import SourcesList from "@/components/SourcesList";
import PageJsonLd from "@/components/PageJsonLd";

export const revalidate = 86400;

export const metadata: Metadata = {
  alternates: { canonical: "/reviews" },
  title: { absolute: "Turkey Teeth Reviews: Real UK Patient Experiences" },
  description: "Real reviews from UK patients who had veneers, implants and smile makeovers in Turkey: the process, the results and what they'd do differently.",
};

const reviews = [
  { name: "Sarah Mitchell", location: "Manchester", treatment: "20 Porcelain Veneers", rating: 5, review: "I spent months researching dental work in Turkey and I'm so glad I went ahead. My 20 veneers cost £3,800 all-in — the same thing was quoted at £18,000 in Manchester. The clinic was spotless, the dentist spoke perfect English, and I'm absolutely over the moon with the results.", date: "November 2024" },
  { name: "James O'Brien", location: "London", treatment: "All-on-4 Implants", rating: 5, review: "I'd been embarrassed by my teeth for years and the NHS waiting list was 3 years long. I flew to Istanbul and had my All-on-4 done in 5 days. The hotel was brilliant, the clinic was state of the art, and the team were incredible. My new smile has changed my life.", date: "October 2024" },
  { name: "Claire Thompson", location: "Birmingham", treatment: "Dental Implants x3", rating: 5, review: "Three implants for £1,350 versus £7,500 in Birmingham. I was nervous but the experience was incredible. Straumann implants, zero issues. My UK dentist was impressed with the quality of the work.", date: "September 2024" },
  { name: "David Walsh", location: "Leeds", treatment: "Veneers (16 teeth)", rating: 5, review: "My confidence has completely transformed. I'd been hiding my smile for 15 years. The team in Istanbul were so professional and the results are just perfect. I'd recommend this to anyone. Already told 3 friends who are booking!", date: "August 2024" },
  { name: "Emma Johnson", location: "Bristol", treatment: "Full Smile Makeover", rating: 5, review: "Had 18 veneers plus whitening. The Digital Smile Design preview was incredible — I could see exactly what my new smile would look like before they did anything. The result is even better than I imagined. Istanbul is a beautiful city too, made the whole trip special.", date: "October 2024" },
  { name: "Michael Brown", location: "Edinburgh", treatment: "All-on-6 Implants", rating: 5, review: "I was quoted £22,000 in Edinburgh. Paid £5,600 in Turkey for All-on-6. The quality is outstanding. The process was smooth from start to finish — the clinic arranged my airport transfer and the patient coordinator was WhatsApp-available throughout.", date: "July 2024" },
  { name: "Lisa Chen", location: "London", treatment: "Composite Veneers", rating: 5, review: "Went for composite veneers to start with as a more affordable option. Really pleased with the results. The dentist was honest about what composite could achieve versus porcelain, and the finish is lovely. Would definitely go back for the E-max upgrade.", date: "September 2024" },
  { name: "Paul Harris", location: "Cardiff", treatment: "Dental Implants x2", rating: 5, review: "Two implants came to £900. Same would have cost me £5,000 in Cardiff. The procedure was straightforward, the clinic was brand new and extremely clean. Already planning my return visit for two more implants.", date: "August 2024" },
];

const faqs = [
  {
    question: "Are Teeth Done in Turkey reviews genuine?",
    answer: "The accounts on this page are patient-submitted experiences published by us. They have not been independently verified, and the prices quoted are the figures each patient reports. Read independent review sites and ask any clinic or co-ordinator for verifiable before-and-after cases before you decide.",
  },
  {
    question: "How can I check a Turkey dental clinic's reviews?",
    answer: "Look for reviews on independent platforms such as Google Maps and Trustpilot rather than only on a clinic's own site, read the critical ones as well as the five-star ones, and check whether reviewers describe the same treatment you need. Be cautious of identical wording, no negative reviews at all, or reviews that mention only price.",
  },
  {
    question: "What do UK patients say about Turkey teeth?",
    answer: "The patient accounts here mention lower cost than UK quotes, clean modern clinics, Digital Smile Design previews, airport transfers and WhatsApp contact with a co-ordinator. They are self-reported and not a measure of complication rates, so also read the risks and what UK dentists say about repair work.",
  },
  {
    question: "Do patients report any problems with Turkey teeth?",
    answer: "Patient-reported problems in the wider public record include over-aggressive tooth preparation, mismatched shades and difficulty arranging follow-up from the UK. Our guides on the risks of Turkey teeth and on whether UK dentists will fix them cover these in more detail.",
  },
];

export default function ReviewsPage() {
  return (
    <>
      <PageJsonLd path="/reviews" name={"Reviews"} />
      <div className="hero-gradient text-white py-16 px-4 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Patient Reviews</h1>
          <p className="text-xl text-blue-200 mb-4">Real experiences from UK patients who&apos;ve had teeth done in Turkey</p>
          <div className="flex justify-center gap-1">
            {[1,2,3,4,5].map(i => (
              <svg key={i} className="w-8 h-8 text-[#f59e0b]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <p className="text-blue-200 mt-2">Patient-submitted accounts · Last reviewed 29 October 2026</p>
        </div>
      </div>
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto mb-10 text-gray-700 leading-relaxed">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">What do UK patients say about teeth done in Turkey?</h2>
            <p>
              The accounts below describe lower costs than UK quotes, clean modern clinics, a Digital Smile Design preview
              and WhatsApp contact with a co-ordinator. They are patient-submitted, not independently verified, and the
              prices are the figures each patient reports. They are experiences, not a measure of complication rates.
              Check independent reviews and read the{" "}
              <Link href="/blog/risks-of-turkey-teeth" className="text-[#1e40af] font-semibold hover:underline">risks of Turkey teeth</Link>{" "}
              before you decide.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map(r => <TestimonialCard key={r.name} {...r} />)}
          </div>
          <p className="text-center text-gray-600 mt-10">
            Want to see the results rather than read about them? Browse our{" "}
            <Link href="/turkey-teeth-before-after" className="text-[#1e40af] font-semibold hover:underline">Turkey teeth before and after case studies</Link>{" "}
            for the treatment, timeline and cost behind each smile.
          </p>
        </div>
      </section>
      <section className="bg-white py-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SourcesList
            introduction="Independent places to check clinic reviews and UK guidance. These sites do not endorse this site."
            sources={[
              { label: "General Dental Council: going abroad for dental treatment", href: "https://www.gdc-uk.org/standards-guidance/information-for-patients-public/going-abroad-for-dental-treatment" },
              { label: "British Dental Association: UK dentists picking up the pieces from the dental tourism boom", href: "https://www.bda.org/media-centre/uk-dentists-picking-up-the-pieces-from-dental-tourism-boom/" },
            ]}
          />
        </div>
      </section>
      <FAQSection faqs={faqs} title="Turkey Teeth Reviews: FAQs" />
      <CTASection title="Ready to Write Your Own Success Story?" subtitle="Join hundreds of UK patients who've transformed their smiles in Turkey. Book your free consultation today." buttonText="Book Free Consultation" buttonHref="/book-consultation" whatsapp={true} />
    </>
  );
}
