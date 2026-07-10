export interface Insight {
  slug: string;
  date: string;
  category: string;
  title: string;
  summary: string;
  readingTime: string;
  chartType: "line" | "bar" | "pie";
  chartData: { label: string; value: number }[];
}

export const insights: Insight[] = [
  {
    slug: "designing-decision-ready-dashboards",
    date: "June 24, 2026",
    category: "Dashboard Design",
    title: "Designing Decision-Ready Dashboards: Beyond the Pretty Chart",
    summary: "Visualizing data is easy; building interfaces that operators trust for daily execution requires rigorous context design, keyboard shortcuts, and strict SLA alerts.",
    readingTime: "5 min read",
    chartType: "line",
    chartData: [
      { label: "Design phase", value: 30 },
      { label: "Data mapping", value: 65 },
      { label: "Testing UI", value: 85 },
      { label: "Launch SLA", value: 99 }
    ]
  },
  {
    slug: "private-equity-deal-sourcing-trends",
    date: "July 02, 2026",
    category: "Market Research",
    title: "How Mid-Market PE Firms Map Private Companies in 2026",
    summary: "Data scraping has run its course. Private equity firms are shifting from noisy email databases to firmographic intelligence that values accuracy over volume.",
    readingTime: "7 min read",
    chartType: "bar",
    chartData: [
      { label: "Email Lists", value: 12 },
      { label: "Scraped Data", value: 24 },
      { label: "Firmographics", value: 88 }
    ]
  },
  {
    slug: "why-anonymized-metrics-build-trust",
    date: "May 18, 2026",
    category: "Data Methodology",
    title: "Why Trustworthy B2B Brands Anonymize Case Study Metrics",
    summary: "NDAs shouldn't stop you from showing real engineering outcomes. Here is how we rebuild client dashboards with renamed brands and representative metrics.",
    readingTime: "4 min read",
    chartType: "pie",
    chartData: [
      { label: "NDA Restrict", value: 45 },
      { label: "Rebuild Safe", value: 40 },
      { label: "Public Case", value: 15 }
    ]
  }
];
