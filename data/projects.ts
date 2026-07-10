export interface Project {
  slug: string;
  title: string;
  industry: string;
  problem: string;
  solution: string;
  deliverables: string[];
  metrics: string[];
  techStack: string[];
  clientName: string;
}

export const projects: Project[] = [
  {
    slug: "veltria-data-list-builder",
    title: "Veltria Data List Builder",
    industry: "Data Services",
    problem: "Mid-market private equity and sales teams had to parse multiple unverified lists to build target maps, spending hours sorting out personal contact details they didn't need.",
    solution: "Developed Veltria's core company intelligence search. A secure, firmographic-focused private company filter interface spanning US and Europe data with 0% personal contact scraping.",
    deliverables: ["Advanced Filtering UI", "Export Engine", "Estimation Matrix", "Data Quality Auditing Modules"],
    metrics: ["756,757+ Verified Companies", "Instant Export Generation", "0% Personal PII Leakage"],
    techStack: ["React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Next.js"],
    clientName: "Internal Product (Veltria Data)"
  },
  {
    slug: "nordwind-arr-dashboard",
    title: "Nordwind ARR Dashboard",
    industry: "SaaS / B2B Software",
    problem: "Executive leadership lacked a unified source of truth for revenue forecasting, resulting in conflicting financial reports during monthly board alignment.",
    solution: "Designed a real-time ARR command center displaying cohort charts, logo churn, retention trends, and a contract database with custom-defined threshold alerts.",
    deliverables: ["SaaS Metrics Engine", "Forecasting Sandbox", "Renewal Alert Queue", "Board Snapshot Export"],
    metrics: ["100% Alignment on Board Reports", "95% Reduction in Excel Assembly Time", "86% Renewal Rate Visibility"],
    techStack: ["Next.js", "Framer Motion", "Tailwind CSS", "TypeScript"],
    clientName: "Nordwind Tech Partners"
  },
  {
    slug: "ledgerline-payments-console",
    title: "Ledgerline Payments Console",
    industry: "Fintech Operations",
    problem: "Operational dispute handlers resolved chargebacks by manual spreadsheet reconciliation across multiple legacy admin panels, slowing resolution speed.",
    solution: "Built a keyboard-shortcut-driven dispute triage platform with streaming transaction rows, status drawers, risk scores, and inline operator notes.",
    deliverables: ["Transaction Triage Portal", "Operator Audit Drawer", "Interactive Risk Gauges", "Streaming Queue Engine"],
    metrics: ["41% Faster Dispute Resolution", "Zero Excel Exports Post-Launch", "100% Audit Log Compliance"],
    techStack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    clientName: "Ledgerline Inc."
  },
  {
    slug: "halvern-launch-page",
    title: "Halvern Launch Page",
    industry: "D2C Retail",
    problem: "A premium product launch suffered from high bounce rates due to standard e-commerce template constraints that failed to communicate quality.",
    solution: "Built a visually stunning, ultra-fast launch landing and pre-order workflow with immersive product storytelling and micro-interactions.",
    deliverables: ["High-Conversion Landing", "Waitlist Workflow", "CMS Integration", "Web Vitals Optimization"],
    metrics: ["2.9x Waitlist-to-Order Conversion", "0.4s Time-to-Interactive", "No Legacy Code Bloat"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    clientName: "Halvern Holdings"
  },
  {
    slug: "sable-house-booking-app",
    title: "Sable House Booking App",
    industry: "Hospitality",
    problem: "Boutique resort guests abandoned bookings at step 4 of an overly complex checkout page, hurting direct digital distribution efforts.",
    solution: "Designed and engineered a simplified 3-screen mobile booking flow that bypasses manual account creation using swift tokenized checkouts.",
    deliverables: ["Booking Flow Redesign", "Mobile App Prototype", "Payment Token Integration", "Direct CRM Sync"],
    metrics: ["63% Bookings Self-Served", "4.9 App Store Rating", "32% Decline in Cart Abandonment"],
    techStack: ["Flutter", "TypeScript", "Tailwind CSS", "Node.js"],
    clientName: "Sable House Resorts"
  },
  {
    slug: "atlas-ops-dashboard",
    title: "Atlas Ops Dashboard",
    industry: "Manufacturing",
    problem: "Plant operators recorded shift handovers and machinery downtime on paper log sheets, leaving managers blind to live operational bottlenecks.",
    solution: "Designed and built an on-site tablet dashboard showcasing OEE metrics, real-time conveyor speed, downtime reasons, and supplier delays.",
    deliverables: ["Tablet-Optimized UI", "OEE Calculation Module", "Downtime Logger", "Operator Handover Flow"],
    metrics: ["32% Operational Downtime Decline", "10-Minute Shift Handovers", "Real-time Defect Alerts"],
    techStack: ["React", "TypeScript", "Tailwind CSS", "WebSockets"],
    clientName: "Atlas Industrial Group"
  },
  {
    slug: "meridian-client-portal",
    title: "Meridian Client Portal",
    industry: "Healthcare",
    problem: "Patients and clinic coordinators had no secure, simple way to check claim statuses or clinical workloads, leading to heavy phone queues.",
    solution: "Created a HIPAA-compliant secure portal with roles-based views, patient appointment timelines, clinical workload queues, and clean status indicators.",
    deliverables: ["Secure Patient Portal", "Coordination Queue", "Workflow Status Indicators", "Audit Logger"],
    metrics: ["50% Reduction in Call Volumes", "Instant Claim Visibility", "99.9% Uptime SLA"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    clientName: "Meridian Health Networks"
  },
  {
    slug: "keystone-portfolio-dashboard",
    title: "Keystone Portfolio Dashboard",
    industry: "Real Estate",
    problem: "Asset managers manually built property performance reports once a month, making immediate portfolio rent and vacancy decisions impossible.",
    solution: "Developed a multi-tenant real estate dashboard consolidating occupancy, net operating income (NOI), leasing pipeline, and asset alerts.",
    deliverables: ["Portfolio Grid View", "NOI Breakdown Charts", "Lease Pipeline Tracker", "PDF Board Report Exporter"],
    metrics: ["Real-Time Occupancy Insights", "2 Hours Saved Per Asset Manager Weekly", "Sleek Board Presentations"],
    techStack: ["React", "TypeScript", "Tailwind CSS", "D3.js"],
    clientName: "Keystone Capital Partners"
  }
];
