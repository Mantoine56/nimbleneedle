import { ArrowRight, Calendar, MapPin, Scissors, ShieldCheck } from 'lucide-react';

type PromoVariant = 'wedding' | 'prom' | 'suit' | 'bookings';

interface PromoCopy {
  eyebrow: string;
  heading: string;
  body: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

const UTM_BASE = 'utm_source=nimbleneedle&utm_medium=referral&utm_campaign=cross_brand';

const VARIANT_COPY: Record<PromoVariant, PromoCopy> = {
  wedding: {
    eyebrow: "OUR SISTER SUIT BOUTIQUE · SAME TWO OTTAWA LOCATIONS",
    heading: "Need suits for the groom and groomsmen too?",
    body: "While we perfect your wedding gown, our sister menswear boutique Riber's Suits outfits grooms, groomsmen, and fathers of the bride — fitted in-house by the same master tailors at 153 Preston St and 3681 Riverside Dr.",
    primaryLabel: "Book a Groom & Groomsmen Fitting",
    primaryHref: `https://www.riberssuits.ca/bookings?${UTM_BASE}&utm_content=wedding_dress_alterations`,
    secondaryLabel: "Explore Wedding Suits",
    secondaryHref: `https://www.riberssuits.ca/services/wedding-suits?${UTM_BASE}&utm_content=wedding_dress_alterations`,
  },
  prom: {
    eyebrow: "OUR SISTER SUIT BOUTIQUE · RIBER'S SUITS OTTAWA",
    heading: "Shopping for a prom or graduation suit?",
    body: "Skip the one-night rental. Visit our sister shop Riber's Suits at Preston St or Riverside Dr for sharp, tailored-to-fit suits you keep — hemmed and fitted in-house by our master tailors.",
    primaryLabel: "Book a Suit Fitting",
    primaryHref: `https://www.riberssuits.ca/bookings?${UTM_BASE}&utm_content=prom_dress_alterations`,
    secondaryLabel: "Browse Suit Collections",
    secondaryHref: `https://www.riberssuits.ca/suits?${UTM_BASE}&utm_content=prom_dress_alterations`,
  },
  suit: {
    eyebrow: "OUR SISTER SUIT BOUTIQUE · RIBER'S SUITS OTTAWA",
    heading: "Ready for a new custom or Italian suit?",
    body: "In addition to expert suit alterations at Nimble Needle, our sister shop Riber's Suits carries curated ready-to-wear and custom made-to-measure suits right inside the same Preston St and Riverside Dr showrooms.",
    primaryLabel: "Book a Suit Consultation",
    primaryHref: `https://www.riberssuits.ca/bookings?${UTM_BASE}&utm_content=suit_alterations`,
    secondaryLabel: "View Riber's Suits",
    secondaryHref: `https://www.riberssuits.ca/services/custom-made-suits?${UTM_BASE}&utm_content=suit_alterations`,
  },
  bookings: {
    eyebrow: "LOOKING TO BUY A NEW SUIT?",
    heading: "Booking for wedding, groomsmen, or custom suits?",
    body: "Book directly with our sister menswear boutique, Riber's Suits — located at the exact same Preston St and Riverside Dr addresses, backed by our in-house master tailors.",
    primaryLabel: "Book at Riber's Suits",
    primaryHref: `https://www.riberssuits.ca/bookings?${UTM_BASE}&utm_content=bookings_page`,
    secondaryLabel: "Explore Riber's Suits",
    secondaryHref: `https://www.riberssuits.ca/suits?${UTM_BASE}&utm_content=bookings_page`,
  },
};

export default function RibersSuitsPromo({ variant }: { variant: PromoVariant }) {
  const copy = VARIANT_COPY[variant];

  return (
    <section className="py-14 bg-[#131c3d] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#C5A059]/35 bg-[#1b2855]/85 p-8 md:p-10 shadow-xl">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C5A059] font-montserrat">
                {copy.eyebrow}
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight font-league-spartan">
                {copy.heading}
              </h2>
              <p className="text-sm md:text-base text-slate-200 leading-relaxed font-montserrat max-w-2xl">
                {copy.body}
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-xs text-slate-300 font-montserrat">
                <span className="inline-flex items-center gap-1.5">
                  <Scissors className="h-3.5 w-3.5 text-[#C5A059]" aria-hidden="true" />
                  In-House Master Tailors
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#C5A059]" aria-hidden="true" />
                  153 Preston St &amp; 3681 Riverside Dr
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#C5A059]" aria-hidden="true" />
                  30-Day Perfect Fit Guarantee
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <a
                href={copy.primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C5A059] px-6 py-3.5 text-sm font-bold text-[#131c3d] hover:bg-[#d4b26e] transition-colors shadow-lg font-montserrat text-center"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                {copy.primaryLabel}
              </a>
              <a
                href={copy.secondaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:border-[#C5A059] hover:text-[#C5A059] transition-colors font-montserrat text-center"
              >
                {copy.secondaryLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
