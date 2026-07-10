export interface Industry {
  slug: string;
  name: string;
  exampleDataUseCase: string;
  exampleDashboardUseCase: string;
  typicalBuyer: string;
  sampleKPIs: string[];
}

export const industries: Industry[] = [
  {
    slug: "manufacturing-industrial",
    name: "Manufacturing & Industrial",
    exampleDataUseCase: "Sourcing regional industrial component manufacturers in Germany with $10M-$50M revenue for acquisition mapping.",
    exampleDashboardUseCase: "Atlas Ops Command Center showing overall equipment effectiveness (OEE), scrap rates, and supplier delivery exceptions.",
    typicalBuyer: "VP of Operations, Private Equity Associate, Corp Dev Lead",
    sampleKPIs: ["OEE (Overall Equipment Effectiveness)", "Scrap Rate", "Supplier Lead Time", "Downtime Cost per Hour"]
  },
  {
    slug: "technology-software",
    name: "Technology & Software",
    exampleDataUseCase: "Identifying B2B SaaS firms with headcount growth >20% in the US to target with specialized infrastructure services.",
    exampleDashboardUseCase: "Nordwind ARR Dashboard displaying net revenue retention (NRR), contract value, and renewal pipeline alerts.",
    typicalBuyer: "VP of Revenue, Head of Sales, Venture Partner",
    sampleKPIs: ["Annual Recurring Revenue (ARR)", "Net Revenue Retention (NRR)", "Customer Acquisition Cost (CAC)", "LTV:CAC Ratio"]
  },
  {
    slug: "business-professional-services",
    name: "Business & Professional Services",
    exampleDataUseCase: "Mapping IT consultancies in France with 50-200 employees for strategic partnership programs.",
    exampleDashboardUseCase: "Utilization and billable hours analytics portal with live consultant availability and project margin tracking.",
    typicalBuyer: "Managing Partner, Director of Resourcing",
    sampleKPIs: ["Consultant Utilization Rate", "Project Gross Margin", "Average Billable Rate", "Pipeline Velocity"]
  },
  {
    slug: "healthcare-life-sciences",
    name: "Healthcare & Life Sciences",
    exampleDataUseCase: "Filtering regional clinics and imaging centers under private-equity ownership in the UK.",
    exampleDashboardUseCase: "Meridian Patient Queue and Claim Portal displaying workload metrics, appointment trends, and claim status.",
    typicalBuyer: "Chief Medical Officer, Operations Lead, healthcare software Product Lead",
    sampleKPIs: ["Patient Intake Velocity", "Care Team Workload Index", "Claim Acceptance Rate", "Appointment No-Show Rate"]
  },
  {
    slug: "construction-real-estate",
    name: "Construction & Real Estate",
    exampleDataUseCase: "Sourcing commercial real estate developers in the Nordics founded after 2015 for joint ventures.",
    exampleDashboardUseCase: "Keystone Portfolio Dashboard displaying net operating income (NOI), occupancy rates, and leasing pipelines.",
    typicalBuyer: "Asset Manager, Development Director, Investment Analyst",
    sampleKPIs: ["Net Operating Income (NOI)", "Occupancy Rate", "Leasing Pipeline Value", "Average Days to Close Lease"]
  },
  {
    slug: "retail-consumer",
    name: "Retail & Consumer",
    exampleDataUseCase: "Building a list of fast-growing direct-to-consumer cosmetics brands with traffic above 50k monthly sessions.",
    exampleDashboardUseCase: "Halvern Launch Analytics Console tracking waitlist-to-order conversion, inventory status, and SKU revenue.",
    typicalBuyer: "Brand Manager, Marketing Director, E-commerce Specialist",
    sampleKPIs: ["Checkout Conversion Rate", "Average Order Value (AOV)", "Waitlist Signups", "Inventory Turn Rate"]
  },
  {
    slug: "financial-services",
    name: "Financial Services",
    exampleDataUseCase: "Filtering boutique wealth management companies in Switzerland with revenue in the $5M-$20M band.",
    exampleDashboardUseCase: "Ledgerline Payments Queue for internal operators checking risk ratings and dispute settlement speeds.",
    typicalBuyer: "COO, Risk Officer, Fintech Product Manager",
    sampleKPIs: ["Dispute Resolution Time", "Risk Flag Rate", "Total Transaction Volume", "Fraud Loss Ratio"]
  },
  {
    slug: "education",
    name: "Education",
    exampleDataUseCase: "Identifying private higher education institutes in the US with headcount over 100.",
    exampleDashboardUseCase: "Northstar Insights dashboard tracking student enrollment rates, completion metrics, and program revenue.",
    typicalBuyer: "Provost, Chief Financial Officer, Admissions Lead",
    sampleKPIs: ["Enrollment Rate", "Course Completion Rate", "At-Risk Student Ratio", "Revenue per Student"]
  },
  {
    slug: "public-sector-non-profit",
    name: "Public Sector & Non-Profit",
    exampleDataUseCase: "Sourcing regional environmental advocacy groups in Europe for NGO collaboration campaigns.",
    exampleDashboardUseCase: "Donor database and project delivery dashboard tracking donation goals and program outcomes.",
    typicalBuyer: "Executive Director, Head of Development",
    sampleKPIs: ["Donation Goal Achieved %", "Donor Retention Rate", "Program Delivery Ratio", "Cost to Raise $1"]
  },
  {
    slug: "logistics-supply-chain",
    name: "Logistics & Supply Chain",
    exampleDataUseCase: "Mapping middle-mile freight operators in Poland with fleets of 20+ trucks.",
    exampleDashboardUseCase: "Freightflow Logistics Console tracking route exception queues, carrier performance, and ETA delay metrics.",
    typicalBuyer: "Director of Supply Chain, Dispatch Manager",
    sampleKPIs: ["ETA Deviation Rate", "Carrier Reliability Index", "Exception Response Time", "Fuel Efficiency per Ton-Mile"]
  },
  {
    slug: "energy-utilities",
    name: "Energy & Utilities",
    exampleDataUseCase: "Identifying independent solar developers in Western Europe founded in the last 10 years.",
    exampleDashboardUseCase: "Grid output analytics console tracking solar capacity utilization, grid feedback rates, and maintenance alerts.",
    typicalBuyer: "Asset Operations Manager, Energy Analyst",
    sampleKPIs: ["Capacity Utilization Rate", "Grid Feed-In Yield", "Asset Downtime Hours", "Preventative Maintenance Compliance"]
  },
  {
    slug: "hospitality-travel",
    name: "Hospitality & Travel",
    exampleDataUseCase: "Filtering regional boutique hotel groups in Southern Europe for distribution technology sales.",
    exampleDashboardUseCase: "Sable House Booking Analytics displaying occupancy, RevPAR, and direct booking rates.",
    typicalBuyer: "Hotel Owner, VP Revenue Management",
    sampleKPIs: ["Revenue per Available Room (RevPAR)", "Occupancy Rate", "Direct Booking Share", "Cancellation Rate"]
  },
  {
    slug: "media-entertainment",
    name: "Media & Entertainment",
    exampleDataUseCase: "Sourcing independent production agencies in the UK specializing in commercial video.",
    exampleDashboardUseCase: "Content performance dashboard tracking audience retention, subscription conversion, and production budgets.",
    typicalBuyer: "Head of Content, Marketing Operations",
    sampleKPIs: ["Audience Retention %", "Subscription Conversion Rate", "Cost per Content Hour", "Engagement Velocity"]
  },
  {
    slug: "agriculture-food",
    name: "Agriculture & Food",
    exampleDataUseCase: "Mapping food processing facilities in France with revenue in the $20M-$100M band.",
    exampleDashboardUseCase: "Supply chain quality dashboard tracking ingredient sourcing delays, contamination tests, and batch yields.",
    typicalBuyer: "Quality Assurance Director, Sourcing Manager",
    sampleKPIs: ["Batch Yield %", "Sourcing Lead Time Deviation", "QA Inspection Pass Rate", "Spoilage Rate"]
  },
  {
    slug: "automotive-mobility",
    name: "Automotive & Mobility",
    exampleDataUseCase: "Sourcing tier-2 automotive component suppliers in Italy for inventory diversification.",
    exampleDashboardUseCase: "Parts supply tracker showing manufacturer capacity, transport delay alerts, and safety stock levels.",
    typicalBuyer: "Sourcing Director, Supply Chain Specialist",
    sampleKPIs: ["Inventory Turnover Rate", "Supplier Lead Time", "Quality Defect Rate (PPM)", "Stockout Frequency"]
  },
  {
    slug: "telecommunications",
    name: "Telecommunications",
    exampleDataUseCase: "Identifying fiber infrastructure contractors in the US with headcount under 250.",
    exampleDashboardUseCase: "Network uptime console displaying cell tower load distributions, ticket counts, and service restoration speed.",
    typicalBuyer: "Network Operations Director, Infrastructure Analyst",
    sampleKPIs: ["Network Uptime %", "Mean Time to Repair (MTTR)", "Tower Peak Load Capacity", "Service Ticket Closure Rate"]
  }
];
