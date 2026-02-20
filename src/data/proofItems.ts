// ─────────────────────────────────────────────────────────────────────────────
// Arrio Proof Items — Customer Testimonials & Case Studies
// ─────────────────────────────────────────────────────────────────────────────
//
// HOW TO ADD A NEW ENTRY:
//   1. Copy the template below into the proofItems array
//   2. Fill in the required fields (id, type, industry, clientName, quote,
//      headline, summary)
//   3. Add optional fields as needed (stats, videoUrl, bodyContent, etc.)
//   4. Set featured: true for the 1–2 items you want spotlighted at the top
//
// TEMPLATE:
// {
//   id: "client-slug",                    // → becomes /proof/client-slug
//   type: "case-study",                   // "case-study" | "testimonial" | "both"
//   featured: false,
//   industry: "Financial Services",
//   clientName: "Client Name",
//   logo: undefined,                      // optional: "/path/to/logo.svg"
//   personName: "Jane Smith",             // optional
//   personRole: "CTO, Client Name",       // optional
//   personPhoto: undefined,               // optional: URL or /path/to/photo.jpg
//   quote: "Short, punchy testimonial quote here.",
//   headline: "Outcome-focused headline — e.g. £2M in hidden spend identified",
//   summary: "1–2 sentences shown on the listing card.",
//   videoUrl: undefined,                  // optional: YouTube or Vimeo embed URL
//   videoCaption: undefined,              // optional
//   stats: [
//     { value: "£2M", label: "Hidden spend identified" },
//   ],
//   bodyContent: `# Full markdown narrative here...`,  // optional
//   tags: ["M&A", "Vendor Audit"],         // optional
// },
// ─────────────────────────────────────────────────────────────────────────────

export interface ProofStat {
  value: string;
  label: string;
}

export interface ProofItem {
  id: string;
  type: "case-study" | "testimonial" | "both";
  featured: boolean;
  industry: string;
  clientName: string;
  logo?: string;
  personName?: string;
  personRole?: string;
  personPhoto?: string;
  quote: string;
  headline: string;
  summary: string;
  videoUrl?: string;
  videoCaption?: string;
  stats?: ProofStat[];
  bodyContent?: string;
  tags?: string[];
}

export const proofItems: ProofItem[] = [
  // ─── FEATURED ───────────────────────────────────────────────────────────────
  {
    id: "global-investment-bank",
    type: "both",
    featured: true,
    industry: "Financial Services",
    clientName: "Global Investment Bank",
    logo: undefined,
    personName: "Chief Technology Officer",
    personRole: "CTO, Global Investment Bank",
    personPhoto: undefined,
    quote:
      "Arrio uncovered £2M in duplicated vendor spend within the first three weeks. We had no idea the overlap existed — it was completely invisible in our reporting.",
    headline: "£2M in hidden vendor spend uncovered in three weeks",
    summary:
      "A leading investment bank engaged Arrio ahead of a major platform consolidation. What began as a vendor audit surfaced systemic gaps in software visibility that had persisted for years.",
    videoUrl: undefined,
    videoCaption: undefined,
    stats: [
      { value: "£2M", label: "Hidden vendor spend identified" },
      { value: "3 weeks", label: "Time to first insight" },
      { value: "40%", label: "Reduction in duplicated tooling" },
      { value: "6", label: "Vendors consolidated" },
    ],
    bodyContent: `## The Challenge

The bank had grown through a series of acquisitions over five years. Each acquired entity brought its own software stack, and while integrations had been attempted, the underlying vendor relationships had never been rationalised.

The CTO suspected overlap but had no method to surface it. Internal teams had too much context — and too many political pressures — to produce an objective view.

## What Arrio Did

Arrio conducted a structured software visibility audit across four business units, mapping every vendor contract, deployment instance, and functional capability against business outcomes.

Within three weeks, the picture was clear: six vendors were providing materially identical functionality across different parts of the organisation. Two of these had overlapping contracts with active renewal dates less than 90 days away.

## The Outcome

The bank consolidated six vendors to two, eliminated £2M in annual duplicated spend, and entered the subsequent renewal cycle with precise leverage on pricing and terms.

The CTO subsequently engaged Arrio to design a standing visibility programme so the situation could not re-emerge quietly.

## What This Means for Your Organisation

Software spend opacity is not an edge case. In organisations that have grown through acquisition — or that have scaled engineering teams faster than governance — it is the norm. The question is not whether the problem exists, but whether you have the methodology to surface it.`,
    tags: ["Vendor Audit", "M&A", "Cost Reduction", "Financial Services"],
  },

  {
    id: "private-equity-portco",
    type: "case-study",
    featured: true,
    industry: "Private Equity",
    clientName: "PE Portfolio Company",
    logo: undefined,
    personName: "Operating Partner",
    personRole: "Operating Partner, PE Firm",
    personPhoto: undefined,
    quote:
      "The due diligence report Arrio produced gave our investment committee a level of software clarity we had never had going into a deal. It changed how we price technology risk.",
    headline: "Software due diligence that changed how a PE firm prices tech risk",
    summary:
      "An operating partner needed independent, investment-grade analysis of a software-heavy acquisition target. Arrio delivered a structured technical due diligence report that revealed risks the vendor had not disclosed.",
    videoUrl: undefined,
    videoCaption: undefined,
    stats: [
      { value: "12 days", label: "Full due diligence turnaround" },
      { value: "3", label: "Critical risks surfaced" },
      { value: "£800k", label: "Price adjustment negotiated" },
    ],
    bodyContent: `## The Situation

The PE firm was five days from signing an LOI on a SaaS acquisition when their operating partner flagged concerns about the target's engineering claims. The vendor was asserting a level of platform maturity that did not quite align with what their commercial team was observing.

Standard technical due diligence was available — but the timelines were incompatible with the deal process.

## What Arrio Did

Arrio deployed a structured rapid-assessment methodology: reviewing architecture documentation, vendor contracts, engineering team composition, AI capability claims, and deployment infrastructure against a proprietary evaluation framework.

Three critical risks were identified within the first 72 hours, including a key-person dependency on a single engineer responsible for core IP, and an AI feature set built on a third-party API with no contractual exclusivity.

## The Result

Armed with a clear risk profile, the firm's investment committee adjusted the deal terms. A £800k price reduction was negotiated, and two contractual protections were added covering the IP dependency and AI feature continuity.

The deal closed on revised terms within the original timeline.`,
    tags: ["Due Diligence", "M&A", "Private Equity", "Risk Assessment"],
  },

  // ─── TESTIMONIALS ────────────────────────────────────────────────────────────
  {
    id: "enterprise-cto-testimonial",
    type: "testimonial",
    featured: false,
    industry: "Enterprise Technology",
    clientName: "Enterprise Software Company",
    logo: undefined,
    personName: "VP of Engineering",
    personRole: "VP Engineering, Enterprise Software Co.",
    personPhoto: undefined,
    quote:
      "We thought we had AI strategy. Arrio showed us we had AI marketing. The distinction was uncomfortable — and exactly what we needed to hear.",
    headline: "Clarity on AI strategy that separated signal from noise",
    summary:
      "A VP of Engineering engaged Arrio to pressure-test internal AI adoption claims before a board presentation. The resulting clarity changed the conversation entirely.",
    videoUrl: undefined,
    videoCaption: undefined,
    stats: undefined,
    bodyContent: undefined,
    tags: ["AI Strategy", "Enterprise Software"],
  },

  {
    id: "financial-services-cdo",
    type: "testimonial",
    featured: false,
    industry: "Financial Services",
    clientName: "Asset Management Firm",
    logo: undefined,
    personName: "Chief Data Officer",
    personRole: "CDO, Asset Management Firm",
    personPhoto: undefined,
    quote:
      "Arrio gave us the vocabulary and the evidence to have a proper conversation with our software vendors about AI. Before that, we were accepting their roadmap narratives at face value.",
    headline: "Moving from vendor narratives to vendor accountability",
    summary:
      "The CDO of a £4bn AUM asset manager needed to evaluate AI claims from three incumbent software vendors. Arrio provided a structured assessment framework and negotiation brief.",
    videoUrl: undefined,
    videoCaption: undefined,
    stats: [
      { value: "3", label: "Vendors independently assessed" },
      { value: "£4bn", label: "AUM under management" },
    ],
    bodyContent: undefined,
    tags: ["AI Visibility", "Vendor Management", "Financial Services"],
  },
];
