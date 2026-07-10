export interface Review {
  id: string;
  quote: string;
  author: string;
  role: string;
  companyCategory: string;
  industry: string;
  metricsMentioned?: string;
}

export const reviews: Review[] = [
  {
    id: "rev1",
    quote: "Veltria turned a messy operational workflow into a dashboard our team actually uses every day. We stopped digging through CSV exports and can now make decisions in minutes.",
    author: "COO",
    role: "Chief Operating Officer",
    companyCategory: "Fintech operations platform",
    industry: "Financial Services",
    metricsMentioned: "41% faster dispute resolution"
  },
  {
    id: "rev2",
    quote: "The new site explained our complex SaaS product better in ten seconds than our old pitch deck did in ten slides. The clarity of the layout built immediate buyer confidence.",
    author: "Founder",
    role: "Co-Founder & CEO",
    companyCategory: "B2B SaaS startup",
    industry: "Technology & Software",
    metricsMentioned: "2.9x waitlist conversion lift"
  },
  {
    id: "rev3",
    quote: "They understood the data problem and the interface problem. That combination is extremely rare in agencies. Most just build nice designs without knowing how SQL databases operate.",
    author: "Partner",
    role: "Managing Director",
    companyCategory: "Lower-middle-market investment firm",
    industry: "Financial Services",
    metricsMentioned: "100% board compliance"
  },
  {
    id: "rev4",
    quote: "Our sales team finally has a private-company market view they can defend in board and prospect meetings. No scraped personal contacts, just firmographic precision.",
    author: "VP Revenue",
    role: "VP of Revenue Operations",
    companyCategory: "Industrial services company",
    industry: "Manufacturing & Industrial",
    metricsMentioned: "86 markets covered"
  },
  {
    id: "rev5",
    quote: "The prototype felt real from week one. We worked in the open with staging links rather than reviewing static mockups. This cut our launch timelines in half.",
    author: "Product Lead",
    role: "Director of Product Management",
    companyCategory: "Healthcare software provider",
    industry: "Healthcare & Life Sciences",
    metricsMentioned: "50% reduction in patient queues"
  }
];
