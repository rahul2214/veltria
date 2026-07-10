"use client";

import { useState } from "react";
import Link from "next/link";
import { Database, ShieldCheck, Download, Calculator, Search, RefreshCw, BarChart2 } from "lucide-react";

export default function DataShowcasePage() {
  // Filter States
  const [market, setMarket] = useState("all");
  const [region, setRegion] = useState("all");
  const [revenue, setRevenue] = useState("all");
  const [ownership, setOwnership] = useState("all");
  const [headcount, setHeadcount] = useState("all");

  // Mock static data rows for the schema preview
  const dataRows = [
    { name: "Nordwind Systems", domain: "nordwind.com", desc: "B2B cohort tracking software provider", industry: "Technology", revenue: "$12.4M", headcount: "84", country: "United States", region: "North America", ownership: "VC-Backed", founded: "2018", traffic: "High" },
    { name: "Atlas Industrial Corp", domain: "atlasmfg.de", desc: "Heavy hydraulic conveyor manufacturer", industry: "Manufacturing", revenue: "$32.0M", headcount: "245", country: "Germany", region: "Western Europe", ownership: "PE-Backed", founded: "2012", traffic: "Medium" },
    { name: "Sable Hospitality Group", domain: "sablehotels.co.uk", desc: "Boutique luxury resort operator", industry: "Hospitality", revenue: "$24.8M", headcount: "110", country: "United Kingdom", region: "UK & Ireland", ownership: "Closely-Held", founded: "2015", traffic: "High" },
    { name: "Ledgerline Payments", domain: "ledgerline.com", desc: "B2B merchant processing gateway", industry: "Financial Services", revenue: "$45.2M", headcount: "180", country: "United States", region: "North America", ownership: "PE-Backed", founded: "2020", traffic: "High" },
    { name: "Halvern Inc", domain: "halvern.com", desc: "Sustainable cosmetic formulation systems", industry: "Retail", revenue: "$18.5M", headcount: "72", country: "France", region: "Western Europe", ownership: "Closely-Held", founded: "2019", traffic: "Medium" },
  ];

  // Dynamic calculations based on selected filters
  const getBaseCount = () => {
    let count = 756757;
    if (market !== "all") count = Math.floor(count * 0.15);
    if (region !== "all") count = Math.floor(count * 0.45);
    if (revenue !== "all") count = Math.floor(count * 0.25);
    if (ownership !== "all") count = Math.floor(count * 0.3);
    if (headcount !== "all") count = Math.floor(count * 0.22);
    return Math.max(12, count);
  };

  const getPrice = (count: number) => {
    const basePrice = count * 0.08;
    return Math.max(150, Math.round(basePrice));
  };

  const liveCount = getBaseCount();
  const livePrice = getPrice(liveCount);

  return (
    <div className="relative overflow-hidden bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
         
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Veltria Data Showcase
          </h1>
          <p className="text-base text-slate-600">
            Interactive list builder mockup. Define scope criteria, inspect schema schemas, and calculate pricing for delivery.
          </p>
        </div>

        {/* Builder & Price Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Filters Panel */}
          <div className="lg:col-span-8 glass-panel rounded-2xl p-6 space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-slate-200">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Database className="h-5 w-5 text-brand-green" />
                List Sourcing Filters
              </h2>
              <button
                onClick={() => {
                  setMarket("all");
                  setRegion("all");
                  setRevenue("all");
                  setOwnership("all");
                  setHeadcount("all");
                }}
                className="text-xs text-slate-500 hover:text-slate-900 flex items-center gap-1 font-semibold"
              >
                <RefreshCw className="h-3 w-3" /> Reset Filters
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-slate-500 font-medium">Market Sector</label>
                <select
                  value={market}
                  onChange={(e) => setMarket(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:bg-white focus:outline-none focus:border-brand-blue"
                >
                  <option value="all">All Sectors</option>
                  <option value="tech">Technology / SaaS</option>
                  <option value="mfg">Manufacturing & Industrial</option>
                  <option value="healthcare">Healthcare & Life Sciences</option>
                  <option value="retail">Retail & Consumer</option>
                  <option value="finance">Financial Services</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-500 font-medium">Region / Location</label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:bg-white focus:outline-none focus:border-brand-blue"
                >
                  <option value="all">All Regions (US + Europe)</option>
                  <option value="na">North America</option>
                  <option value="we">Western Europe</option>
                  <option value="uk">UK & Ireland</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-500 font-medium">Revenue Band</label>
                <select
                  value={revenue}
                  onChange={(e) => setRevenue(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:bg-white focus:outline-none focus:border-brand-blue"
                >
                  <option value="all">All Revenues</option>
                  <option value="band1">$50M+ Revenue</option>
                  <option value="band2">$10M - $50M</option>
                  <option value="band3">$5M - $10M</option>
                  <option value="band4">Under $5M</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-500 font-medium">Ownership Class</label>
                <select
                  value={ownership}
                  onChange={(e) => setOwnership(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:bg-white focus:outline-none focus:border-brand-blue"
                >
                  <option value="all">All Classes</option>
                  <option value="pe">PE-Backed</option>
                  <option value="vc">VC-Backed</option>
                  <option value="held">Closely-Held</option>
                  <option value="sub">Subsidiaries</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-500 font-medium">Headcount Range</label>
                <select
                  value={headcount}
                  onChange={(e) => setHeadcount(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:bg-white focus:outline-none focus:border-brand-blue"
                >
                  <option value="all">All Headcounts</option>
                  <option value="h1">500+ Employees</option>
                  <option value="h2">100 - 500 Employees</option>
                  <option value="h3">20 - 100 Employees</option>
                  <option value="h4">Under 20 Employees</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-500 font-medium">Web Traffic Band</label>
                <div className="p-2.5 bg-slate-100 border border-slate-200 rounded-lg text-slate-500 font-mono text-[10px]">
                  Automatic index filter (High/Med/Low)
                </div>
              </div>
            </div>
          </div>

          {/* Calculator Output Panel */}
          <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200/50 pb-2">
              <Calculator className="h-4 w-4 text-brand-green" />
              Live Sourcing Output
            </h2>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Company Match Count</span>
                <span className="text-3xl font-extrabold text-slate-950 font-mono tracking-tight">
                  {liveCount.toLocaleString()}
                </span>
                <span className="text-[10px] text-brand-green block mt-1">Verified firmographic profiles</span>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Estimated Sourcing Investment</span>
                <span className="text-3xl font-extrabold text-slate-950 font-mono tracking-tight">
                  ${livePrice.toLocaleString()}
                </span>
                <span className="text-[10px] text-slate-500 block mt-1">One-time license, custom manual review</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-3">
              <a
                href="https://data.veltria.in"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-brand-green text-black text-xs font-bold hover:bg-brand-green/90 transition-colors"
              >
                Open Veltria Data
                <Download className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/contact"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors"
              >
                Request a 25-Row Sample
              </Link>
            </div>
          </div>
        </div>

        {/* Data Completeness Metrics */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Verified Schema & Data Completeness</h2>
            <p className="text-xs text-slate-500 mt-1">Our target metrics are updated monthly through manual validation.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { label: "Company Domain", pct: "100%" },
              { label: "Revenue Estimate", pct: "96.4%" },
              { label: "Description", pct: "98.9%" },
              { label: "Industry Class", pct: "100%" },
              { label: "Headcount Range", pct: "94.2%" },
              { label: "Founded Year", pct: "92.8%" },
            ].map((metric, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center shadow-sm">
                <div className="text-[10px] text-slate-500 mb-1">{metric.label}</div>
                <div className="text-lg font-bold text-brand-green font-mono">{metric.pct}</div>
                <div className="text-[8px] text-slate-400 mt-0.5">Completeness Index</div>
              </div>
            ))}
          </div>
        </div>

        {/* Schema Table Preview */}
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Schema Preview</h2>
              <p className="text-xs text-slate-500 mt-1">Showing 5 of 750k+ firmographic records.</p>
            </div>
            <span className="text-[10px] px-2 py-1 rounded bg-brand-blue/10 text-brand-blue border border-brand-blue/20 font-mono">
              Schema version 2026.07
            </span>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden overflow-x-auto no-scrollbar font-mono text-[10px] text-slate-700 shadow-sm">
            <table className="w-full text-left min-w-[1000px] border-collapse bg-white">
              <thead>
                <tr className="bg-slate-50 text-slate-900 font-bold border-b border-slate-200">
                  <th className="p-3">Company Name</th>
                  <th className="p-3">Domain</th>
                  <th className="p-3">Description</th>
                  <th className="p-3">Industry</th>
                  <th className="p-3">Revenue Est.</th>
                  <th className="p-3">Headcount Est.</th>
                  <th className="p-3">Country</th>
                  <th className="p-3">Region</th>
                  <th className="p-3">Ownership</th>
                  <th className="p-3">Founded</th>
                  <th className="p-3">Web Traffic</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {dataRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-3 font-semibold text-slate-900">{row.name}</td>
                    <td className="p-3 text-brand-blue">{row.domain}</td>
                    <td className="p-3 max-w-xs truncate">{row.desc}</td>
                    <td className="p-3">{row.industry}</td>
                    <td className="p-3 text-brand-green font-bold">{row.revenue}</td>
                    <td className="p-3">{row.headcount}</td>
                    <td className="p-3">{row.country}</td>
                    <td className="p-3">{row.region}</td>
                    <td className="p-3">{row.ownership}</td>
                    <td className="p-3">{row.founded}</td>
                    <td className="p-3 text-brand-amber font-semibold">{row.traffic}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Coverage Visual Grid & Trust Messaging */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass-panel rounded-xl p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
              <BarChart2 className="h-5 w-5 text-brand-green" />
              Sectors & Geography Distribution
            </h3>
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>Manufacturing & Industrial</span>
                  <span>32%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded overflow-hidden">
                  <div className="h-full bg-brand-green" style={{ width: "32%" }} />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>Technology & Software</span>
                  <span>26%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded overflow-hidden">
                  <div className="h-full bg-brand-blue" style={{ width: "26%" }} />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>Healthcare & Services</span>
                  <span>22%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded overflow-hidden">
                  <div className="h-full bg-brand-blue" style={{ width: "22%" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Privacy Trust Policy Box */}
          <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between shadow-sm">
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                <ShieldCheck className="h-5 w-5 text-brand-blue" />
                Veltria Trust Standards
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Veltria focuses exclusively on company-level firmographics. We do not scraping email addresses, maintain direct dials, or tracking human profiles. Our data serves strictly for strategic B2B market intelligence.
              </p>
              <ul className="space-y-2 text-[10px] text-slate-500 font-mono">
                <li className="flex items-center gap-2">• Compliance: 100% GDPR & CCPA safe</li>
                <li className="flex items-center gap-2">• Sourcing: direct registries and domain data</li>
                <li className="flex items-center gap-2">• Verification: machine logic + manual check</li>
              </ul>
            </div>
            <div className="pt-4 text-[10px] text-slate-400 italic border-t border-slate-200/50">
              "Defensible numbers built for corporate planning, private equity modeling, and target mapping."
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
