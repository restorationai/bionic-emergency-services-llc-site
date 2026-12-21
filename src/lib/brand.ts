// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "bionic-emergency-services-llc",
  displayName: "BIONIC Emergency Services",
  shortName: "BIONIC",
  legalName: "BIONIC Emergency Services LLC",
  // Registered DBA / trade name — filled by rename_site_sync.py the moment
  // the state approves the client's DBA filing (empty until then). When set,
  // the footer carries the "[legal] doing business as [DBA]" line and schema
  // declares it as the business name, so Google/BrightLocal find the new
  // name corroborated on the site before and during the GBP rename.
  dbaName: "BIONIC Emergency Services - 24/7 Emergency Water & Fire Damage Restoration",
  // THE BUSINESS NAME every name block prints (Santino 2026-12-06,
  // scripts/site_name_match.py): Google's public name for the main profile,
  // or the full new name once the rename switched the site. Read through
  // src/lib/siteName.ts googleNameOr(). Empty = each block's older field.
  googleName: "BIONIC Emergency Services - 24/7 Emergency Water & Fire Damage Restoration",
  // Brand name as text beside the header logo (Santino 2026-11-21): set
  // ONLY by the rename flow (header_name_rollout.py) from the Citations
  // Building stage on. false = logo only.
  headerName: true,
  domain: "bionic24365.com",
  canonicalUrl: "https://bionic24365.com",
  phone: "(713) 338-2424",
  phoneRaw: "+17133382424",
  hideMobileHeaderCall: false,
  // A2P/SMS-registration legal entity. When set, the estimate forms render
  // the carrier-compliant consent checkbox naming this entity (exact wording
  // matters to reviewers — do not paraphrase). Empty = generic consent only.
  smsConsentEntity: "",
  // Sitewide call-tracking number (2026-08-24). When BOTH fields are set,
  // a tiny inline script in BaseLayout swaps every visible phone mention
  // and tel: link to this number AFTER the page renders. The HTML source,
  // the JSON-LD in schema.ts, and anything crawlers/citation-checkers read
  // keep the canonical NAP number above — humans dial the tracked line,
  // Google sees consistent NAP. Empty = feature off (default at scaffold;
  // filled by the call-tracking provisioning step).
  trackingPhone: "(346) 249-5322",
  trackingPhoneRaw: "+13462495322",
  email: "alert@bionic24365.com",
  // Shane 2026-10-07: alert@ is the public contact email; his personal address
  // stays only as the quote-form lead-delivery fallback (functions/api/estimate.ts).
  leadEmail: "shane@bionic24365.com",
  hours: "24/7",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "2011",
  primaryCity: "Houston",
  primaryState: "TX",
  // SERVICE REGION (Santino 2026-11-19): multi-metro clients name the region
  // on every region-wide surface (see src/lib/region.ts); city pages and the
  // address/NAP keep the city. Empty = one-metro client, city wording.
  serviceRegion: "Greater Houston",
  serviceRegionDetail: "Sugar Land, The Woodlands, Pearland, Baytown, Katy and surrounding suburbs",
  // primaryCity/primaryState = the #1 MARKETING city (headlines, coverage
  // copy). addressCity/addressState = where the business PHYSICALLY is.
  // They are usually the same and often diverge (DISS: Farrell PA office,
  // Youngstown OH target) — only the address pair may go in a PostalAddress.
  addressCity: "Houston",
  addressState: "TX",
  streetAddress: "14300 Northwest Freeway, Suite A9",
  postalCode: "77040",
  lat: "29.863982",
  lng: "-95.53306",
  placeId: "ChIJDy5x1I7PQIYRe-CvUTGxj3g",
  googleCid: "",
  imagesBase: "https://images.bionic24365.com",
  googleMapsApiKey: "",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-YB4F2Q73YX",
  clarityProjectId: "zkt1o80a8u",
  logoUrl: "/images/logo.jpg",
  licenseNumbers: [] as string[],
  licenseAuthority: "",
  // State license-verification page — the footer links the license number here.
  licenseLookupUrl: "",
  licenseType: "",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: true as boolean,
  certifications: ["IICRC WRT (Water)", "IICRC ASD (Structural Drying)"] as string[],
  trustBadges: ["Licensed & Insured", "24/7 Emergency Service", "Locally Owned & Operated"] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/3ebbb417b7a15cdc1a1a.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/85a0af93807a15056225.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/c086212babb7a6f2d555.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/5960fc8cc084f4c3a667.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/84872640ca57957e023c.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/10500696f1ed982992c7.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/4474a4a15d433185e6f4.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/444d4eb512f639f62276.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/4866e3f197933bb3c52f.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/b6e7ce4f3c43d1a69dfe.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/61efb5d269e102b72d07.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/c107e68b0375bf68792c.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/289a6a92568b7fe3c569.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/2d749ba86610605d2396.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/fcbdcc6b4756ec70561a.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/36af10f650810bb43147.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/f095c696e72512787bba.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/a7cf71f99eaa46c2d266.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/3eec4ddffffa4d1c1c1e.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/bfa29615a7993972d46a.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/24d4d464a9b63bbfdf6a.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/90cce6be4556e9294f9f.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/04d739988aca1b5df88b.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790106596226/site-gallery/cca04cc2a391614cffe7.jpg"] as string[],
  sameAsUrls: ["https://maps.google.com/maps?cid=8687357031602970747", "https://www.yelp.com/biz/bionic-emergency-services-houston", "https://www.bbb.org/us/tx/houston/profile/water-damage-restoration/bionic-emergency-services-0915-90037265"] as string[],
  awards: [{"name": "Best Mold Remediation Companies Serving Houston", "year": "2026", "category": "Mold Remediation", "organizer": "Expertise.com", "url": "https://www.expertise.com/home-improvement/mold-remediation/texas/houston", "kind": "list", "text": "Rated Best Mold Remediation Companies Serving Houston 2026 by Expertise.com", "badge": "Top Rated 2026", "sealTitle": "Rated Best Mold Remediation Companies Serving Houston 2026", "sealSub": "Expertise.com", "cardTitle": "Rated Best Mold Remediation Companies Serving Houston"}] as { name: string; year?: string | number; category?: string; organizer?: string; url?: string; image?: string; short?: string; kind?: string; text?: string; badge?: string; sealTitle?: string; sealSub?: string; cardTitle?: string }[],
  awardsSection: {"headline": "Rated One of the Best in Houston", "intro": "Independent recognition from Expertise.com."} as { headline: string; intro: string },
  credentials: [{"name": "IICRC WRT (Water)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "WRT"}, {"name": "IICRC ASD (Structural Drying)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "ASD"}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [{"text": "IICRC-certified technicians (WRT, ASD)"}] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "4.9",
  gbpReviewCount: "158",
  gbpReviews: [
    { author: "Holli", rating: 5, text: "We were kept informed of everything that was going on. Tony was very professional.", when: "December 2026" },
    { author: "Janay", rating: 5, text: "Tristan was awesome, very professional and thorough. Would highly recommend.", when: "November 2026" },
    { author: "Karen", rating: 5, text: "Tony Saiz did an outstanding job. Since I was off site, he kept me informed every step of the way. He also gave me the name of someone to repair the sheetrock. It was late on Saturday when the leak occurred. He came late and stayed until he was done.", when: "October 2026" },
    { author: "Jasmine", rating: 5, text: "Very professional and proficient.", when: "August 2026" },
    { author: "Jim", rating: 5, text: "They were very through and did a beautiful job! I highly recommend their services!", when: "August 2026" },
    { author: "Eric", rating: 5, text: "Shane is the man! Extremely professional and does outstanding work. High recommended service provider 👍🏼", when: "August 2026" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "24/7 restoration services in Houston, TX.",
  // optional custom insurance positioning line (Hero renders only when set)
  insuranceTrustLine: "",
  ctaLabel: "24/7 Emergency Line",
  // Vertical trade-identity copy — resolved at scaffold time from
  // templates/{vertical}/vertical-tokens.json (see scripts/verticals.py).
  // Components must use these instead of hardcoding a trade phrase.
  // vertical gates layout too: restoration is call-first, so the homepage
  // hero renders NO estimate form there (Santino 2026-09-11).
  vertical: "restoration",
  tradeNoun: "restoration",
  specialistPhrase: "Damage Restoration Specialists",
  announcementSuffix: "24/7 Emergency Response",
  homeAboutBlurb: "BIONIC Emergency Services serves Houston and the surrounding TX area with professional damage restoration for homes and businesses. From the first emergency call to the final walkthrough, our team manages the entire recovery, and we answer the phone 24/7, so help is on the way the moment something goes wrong.",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
