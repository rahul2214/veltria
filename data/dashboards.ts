export interface DashboardMock {
  slug: string;
  name: string;
  industry: string;
  problem: string;
  solution: string;
  metrics: { label: string; value: string; trend?: string; trendUp?: boolean }[];
  beforeAfter: string;
  tableHeaders: string[];
  tableData: any[];
}

export const dashboards: DashboardMock[] = [
  {
    slug: "nordwind-revenue-center",
    name: "Nordwind Revenue Command Center",
    industry: "SaaS / B2B Revenue",
    problem: "Conflicting definitions of ARR and pipeline across sales and finance teams during board meetings.",
    solution: "Consolidated billing systems, Salesforce, and client contract documents into a single React-driven dashboard.",
    metrics: [
      { label: "ARR", value: "$12,458,920", trend: "+14.2% YoY", trendUp: true },
      { label: "NRR", value: "114.8%", trend: "+2.1% QoQ", trendUp: true },
      { label: "Pipeline", value: "$4,258,000", trend: "+8.9% MoM", trendUp: true },
      { label: "Churn", value: "3.2%", trend: "-0.4% MoM", trendUp: true }
    ],
    beforeAfter: "Weekly executive board alignment shifted from spreadsheet debugging to proactive GTM forecasting.",
    tableHeaders: ["Account Name", "Contract ARR", "Renewal Date", "Product Tier", "Health Score"],
    tableData: [
      { col1: "Halvern Inc", col2: "$124,500", col3: "Sep 2026", col4: "Enterprise Pro", col5: "94/100" },
      { col1: "Meridian Health", col2: "$89,000", col3: "Nov 2026", col4: "Enterprise", col5: "88/100" },
      { col1: "Sable House", col2: "$42,000", col3: "Dec 2026", col4: "Standard", col5: "92/100" },
      { col1: "Keystone Real Estate", col2: "$156,000", col3: "Jan 2027", col4: "Enterprise Pro", col5: "74/100" }
    ]
  },
  {
    slug: "ledgerline-payments-console",
    name: "Ledgerline Payments Console",
    industry: "Fintech Operations",
    problem: "Chargebacks and reviews required multiple manual Excel exports and browser tab context switches.",
    solution: "A unified, keyboard-first dispute management dashboard displaying real-time transactions with risk indicators.",
    metrics: [
      { label: "Volume (24h)", value: "$4,859,000", trend: "+11% MoM", trendUp: true },
      { label: "Disputes Pending", value: "42", trend: "-12% vs yesterday", trendUp: true },
      { label: "Review SLA", value: "98.9%", trend: "+0.4% vs SLA", trendUp: true },
      { label: "Average Risk Score", value: "12.4", trend: "-2.3% decrease", trendUp: true }
    ],
    beforeAfter: "Operational dispute handling speed improved by 41% without exporting a single CSV.",
    tableHeaders: ["Txn ID", "Amount", "Status", "Risk Level", "Timestamp"],
    tableData: [
      { col1: "tx_9852_acc", col2: "$4,582.00", col3: "Needs Review", col4: "High Risk", col5: "12:04:15" },
      { col1: "tx_9851_acc", col2: "$182.50", col3: "Settled", col4: "Low Risk", col5: "12:03:52" },
      { col1: "tx_9850_acc", col2: "$2,400.00", col3: "Pending", col4: "Medium Risk", col5: "12:02:11" },
      { col1: "tx_9849_acc", col2: "$920.00", col3: "Settled", col4: "Low Risk", col5: "12:01:45" }
    ]
  },
  {
    slug: "sable-house-booking-analytics",
    name: "Sable House Booking Analytics",
    industry: "Hospitality",
    problem: "Resort management lacked visibility on guest acquisition channels and digital drop-off rates.",
    solution: "Created an analytics console tracking funnels from waitlist down to reservation confirmation with direct PMS integration.",
    metrics: [
      { label: "Occupancy Rate", value: "84.2%", trend: "+5.2% vs average", trendUp: true },
      { label: "ADR", value: "$420.00", trend: "+$35.00 YoY", trendUp: true },
      { label: "RevPAR", value: "$353.64", trend: "+$42.00 YoY", trendUp: true },
      { label: "Direct Bookings", value: "63.0%", trend: "+12% increase", trendUp: true }
    ],
    beforeAfter: "Decreased OTA dependencies by 12% in the first quarter, improving operating margins.",
    tableHeaders: ["Channel", "Share %", "Monthly Bookings", "Cancellation %", "AOV"],
    tableData: [
      { col1: "Direct Web", col2: "63.0%", col3: "482 bookings", col4: "4.2%", col5: "$1,240" },
      { col1: "OTA Agent", col2: "22.5%", col3: "172 bookings", col4: "14.8%", col5: "$1,120" },
      { col1: "Corporate", col2: "10.0%", col3: "76 bookings", col4: "2.1%", col5: "$1,850" },
      { col1: "Other Referral", col2: "4.5%", col3: "34 bookings", col4: "8.9%", col5: "$940" }
    ]
  },
  {
    slug: "halvern-d2c-launch",
    name: "Halvern D2C Launch Analytics",
    industry: "Retail / Consumer",
    problem: "High-traffic launches led to database locks and static marketing analytics that lagged by hours.",
    solution: "Built a high-performance e-commerce frontend combined with live clickstream and queue analytics.",
    metrics: [
      { label: "Waitlist Conversion", value: "32.4%", trend: "2.9x increase", trendUp: true },
      { label: "Product Views", value: "1,248,500", trend: "Launch week", trendUp: true },
      { label: "Checkout Time", value: "14.2s", trend: "-8s faster", trendUp: true },
      { label: "Revenue (Launch)", value: "$4,258,000", trend: "Goal met", trendUp: true }
    ],
    beforeAfter: "Ultra-fast page loads led to a record-breaking launch with 0.4s time-to-interactive.",
    tableHeaders: ["SKU Name", "Inventory Remaining", "Orders (24h)", "Status", "Rev Contribution"],
    tableData: [
      { col1: "Aether Pro Matte", col2: "4,500 units", col3: "18,420 orders", col4: "In Stock", col5: "45%" },
      { col1: "Solaris Glow Primer", col2: "120 units", col3: "12,980 orders", col4: "Low Stock", col5: "30%" },
      { col1: "Stardust Set Spray", col2: "0 units", col3: "8,920 orders", col4: "Out of Stock", col5: "15%" },
      { col1: "Aurora Balm Rose", col2: "2,800 units", col3: "4,210 orders", col4: "In Stock", col5: "10%" }
    ]
  },
  {
    slug: "atlas-manufacturing-ops",
    name: "Atlas Manufacturing Ops",
    industry: "Manufacturing",
    problem: "Paper tracking created shift handover bottlenecks and left line supervisors reactive to machinery faults.",
    solution: "Consolidated factory floor PLCs into a tablet-friendly operator view for shift notes and live OEE logging.",
    metrics: [
      { label: "OEE", value: "86.4%", trend: "+8.2% vs last month", trendUp: true },
      { label: "Downtime (Daily)", value: "12 min", trend: "-24 min decline", trendUp: true },
      { label: "Backlog Days", value: "2.4 days", trend: "-1.1 days", trendUp: true },
      { label: "Defect Rate", value: "0.24%", trend: "-0.11% drop", trendUp: true }
    ],
    beforeAfter: "Supervisor handover time dropped from 30 minutes to 10, with automated machinery exception logs.",
    tableHeaders: ["Production Line", "Supervisor", "Conveyor Speed", "OEE Target", "Downtime Code"],
    tableData: [
      { col1: "Line 1 - Assembly", col2: "J. Miller", col3: "140 units/min", col4: "85% (Achieved)", col5: "None" },
      { col1: "Line 2 - Packaging", col2: "A. Vance", col3: "90 units/min", col4: "85% (Need Review)", col5: "M3_JAM" },
      { col1: "Line 3 - Sorting", col2: "P. Chen", col3: "120 units/min", col4: "85% (Achieved)", col5: "None" }
    ]
  },
  {
    slug: "meridian-healthcare-portal",
    name: "Meridian Healthcare Portal",
    industry: "Healthcare Admin",
    problem: "Coordination staff had to constantly phone regional offices to audit claim workloads.",
    solution: "A secure, HIPAA-aligned client portal consolidating appointment scheduling, patient state, and care workload.",
    metrics: [
      { label: "Appt Volume", value: "18,420", trend: "+6.8% MoM", trendUp: true },
      { label: "Claim Queue", value: "145", trend: "-35 claims", trendUp: true },
      { label: "Care Load Index", value: "72/100", trend: "Balanced", trendUp: true },
      { label: "Wait Time Avg", value: "8.4 min", trend: "-3.2 min", trendUp: true }
    ],
    beforeAfter: "Admin review cycles shortened and clinic call centers noted a 50% drop in queue inquiries.",
    tableHeaders: ["Provider", "Specialty", "Load Status", "Queue Size", "Claim Target SLA"],
    tableData: [
      { col1: "Dr. Elizabeth Vance", col2: "Cardiology", col3: "Optimal Load", col4: "8 Patients", col5: "98.2%" },
      { col1: "Dr. Marcus Ward", col2: "Neurology", col3: "High Load", col4: "14 Patients", col5: "94.5%" },
      { col1: "Dr. Sarah Lin", col2: "Orthopedics", col3: "Optimal Load", col4: "5 Patients", col5: "99.1%" }
    ]
  },
  {
    slug: "keystone-real-estate",
    name: "Keystone Real Estate Portfolio",
    industry: "Real Estate Operations",
    problem: "Real estate investment partners spent days building monthly asset books from isolated systems.",
    solution: "An interactive operations console showing leasing activity, NOI metrics, and open maintenance status.",
    metrics: [
      { label: "Occupancy Rate", value: "94.8%", trend: "+1.2% QoQ", trendUp: true },
      { label: "Net Operating Income", value: "$4.12M", trend: "+5.4% YoY", trendUp: true },
      { label: "Lease Pipeline", value: "$1.28M", trend: "+18% MoM", trendUp: true },
      { label: "Open Tickets", value: "18", trend: "-11 tickets", trendUp: true }
    ],
    beforeAfter: "Asset reviews shifted to real-time. Occupancy and rent growth decisions became evidence-based.",
    tableHeaders: ["Property Address", "Asset Type", "Occupancy", "NOI Change", "Outstanding Rent"],
    tableData: [
      { col1: "808 Ledgerline Way", col2: "Industrial", col3: "100%", col4: "+6.4%", col5: "$0" },
      { col1: "Sable House Plaza", col2: "Retail", col3: "91.2%", col4: "+3.2%", col5: "$4,500" },
      { col1: "Nordwind Heights", col2: "Office Class-A", col3: "95.6%", col4: "+4.1%", col5: "$1,800" }
    ]
  },
  {
    slug: "northstar-education-insights",
    name: "Northstar Education Insights",
    industry: "Education Services",
    problem: "No centralized dashboard for monitoring student performance and course completions, risking tuition revenue.",
    solution: "Consolidated student CRM and LMS analytics into a dean-level dashboard tracking risk alerts.",
    metrics: [
      { label: "Total Enrollment", value: "12,890", trend: "+4.8% YoY", trendUp: true },
      { label: "Completion Rate", value: "92.4%", trend: "+1.8% vs average", trendUp: true },
      { label: "At-Risk Ratio", value: "3.1%", trend: "-0.9% decrease", trendUp: true },
      { label: "Program Rev", value: "$8.92M", trend: "+12.1% YoY", trendUp: true }
    ],
    beforeAfter: "Advisors received at-risk alerts 3 weeks earlier, lifting first-year retention.",
    tableHeaders: ["Program Name", "Active Students", "Completion %", "Risk Status", "Quarterly Rev"],
    tableData: [
      { col1: "Applied Data Analytics", col2: "4,500", col3: "94.5%", col4: "Low Risk", col5: "$3.12M" },
      { col1: "Modern Web Design", col2: "3,890", col3: "92.1%", col4: "Low Risk", col5: "$2.58M" },
      { col1: "Fintech Systems Eng", col2: "2,100", col3: "88.2%", col4: "Needs Review", col5: "$1.82M" }
    ]
  }
];
export type DashboardType = typeof dashboards[number];
