"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, BarChart, Database, Landmark, Building2 } from "lucide-react";
import { industries } from "@/data/industries";
import { reviews } from "@/data/reviews";

export default function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const industry = industries.find((i) => i.slug === slug) || industries[0];
  
  // Find related reviews
  const relatedReview = reviews.find(
    (r) => r.industry.toLowerCase() === industry.name.toLowerCase()
  ) || reviews[0];

  return (
    <div className="relative overflow-hidden bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Back Link */}
        <Link
          href="/industries"
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Industries Hub
        </Link>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-slate-200 pb-12">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block px-3 py-1 rounded bg-brand-blue/5 border border-brand-blue/10 text-xs font-semibold text-brand-blue">
              Industry Focus
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              {industry.name}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Targeted firmographic intelligence coupled with custom operations consoles. We build the infrastructure required to scale {industry.name.toLowerCase()} operations.
            </p>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 shadow-sm">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Common Operational Persona</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Typically optimized for <strong>{industry.typicalBuyer}</strong> monitoring critical workflow bottlenecks and compliance logs.
              </p>
            </div>
          </div>

          {/* KPI List Panel */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-2">
              <BarChart className="h-4 w-4 text-brand-blue" />
              Standard Target KPIs
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-600">
              {industry.sampleKPIs.map((kpi, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-green shrink-0" />
                  <span>{kpi}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Market Intelligence Summary & Data Coverage Cards */}
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Market Intelligence & Data Distribution</h2>
            <p className="text-xs text-slate-500 mt-1">Representative firmographic mix in our database.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Revenue Distribution */}
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3 shadow-sm">
              <div className="flex justify-between items-center text-xs font-bold text-slate-900">
                <span>Revenue Bands</span>
                <Landmark className="h-4 w-4 text-brand-green" />
              </div>
              <div className="space-y-1.5 text-[10px] text-slate-600 font-mono">
                <div className="flex justify-between"><span>$50M+ Rev</span><span className="text-slate-900 font-bold">18%</span></div>
                <div className="flex justify-between"><span>$10M-$50M</span><span className="text-slate-900 font-bold">42%</span></div>
                <div className="flex justify-between"><span>$5M-$10M</span><span className="text-slate-900 font-bold">25%</span></div>
                <div className="flex justify-between"><span>Under $5M</span><span className="text-slate-900 font-bold">15%</span></div>
              </div>
            </div>

            {/* Ownership Mix */}
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3 shadow-sm">
              <div className="flex justify-between items-center text-xs font-bold text-slate-900">
                <span>Ownership Mix</span>
                <Building2 className="h-4 w-4 text-brand-blue" />
              </div>
              <div className="space-y-1.5 text-[10px] text-slate-600 font-mono">
                <div className="flex justify-between"><span>Closely-held</span><span className="text-slate-900 font-bold">35%</span></div>
                <div className="flex justify-between"><span>PE-Backed</span><span className="text-slate-900 font-bold">28%</span></div>
                <div className="flex justify-between"><span>VC-Backed</span><span className="text-slate-900 font-bold">22%</span></div>
                <div className="flex justify-between"><span>Subsidiaries</span><span className="text-slate-900 font-bold">15%</span></div>
              </div>
            </div>

            {/* Regional Concentration */}
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3 shadow-sm">
              <div className="flex justify-between items-center text-xs font-bold text-slate-900">
                <span>Region Split</span>
                <Database className="h-4 w-4 text-brand-green" />
              </div>
              <div className="space-y-1.5 text-[10px] text-slate-600 font-mono">
                <div className="flex justify-between"><span>North America</span><span className="text-slate-900 font-bold">48%</span></div>
                <div className="flex justify-between"><span>Western Europe</span><span className="text-slate-900 font-bold">38%</span></div>
                <div className="flex justify-between"><span>UK & Ireland</span><span className="text-slate-900 font-bold">10%</span></div>
                <div className="flex justify-between"><span>Other APAC</span><span className="text-slate-900 font-bold">4%</span></div>
              </div>
            </div>

            {/* Headcount Mix */}
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3 shadow-sm">
              <div className="flex justify-between items-center text-xs font-bold text-slate-900">
                <span>Headcount Ranges</span>
                <Landmark className="h-4 w-4 text-brand-blue" />
              </div>
              <div className="space-y-1.5 text-[10px] text-slate-600 font-mono">
                <div className="flex justify-between"><span>500+ employees</span><span className="text-slate-900 font-bold">12%</span></div>
                <div className="flex justify-between"><span>100-500 emp</span><span className="text-slate-900 font-bold">38%</span></div>
                <div className="flex justify-between"><span>20-100 emp</span><span className="text-slate-900 font-bold">34%</span></div>
                <div className="flex justify-between"><span>Under 20 emp</span><span className="text-slate-900 font-bold">16%</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* Data & Dashboard Showcase Previews */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6">
          <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-4 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">Data Query Sourcing Focus</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Our dataset maps private {industry.name.toLowerCase()} firms using manual registries and web infrastructure audits.
            </p>
            <div className="bg-white p-4 rounded-lg font-mono text-[10px] space-y-2 border border-slate-200">
              <span className="text-brand-green font-semibold">// Sourcing Logic</span>
              <p className="text-slate-700">{industry.exampleDataUseCase}</p>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-4 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">Design & Dashboard Focus</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We design workflows around decision density, ensuring operators have visible indicators rather than hidden configurations.
            </p>
            <div className="bg-white p-4 rounded-lg font-mono text-[10px] space-y-2 border border-slate-200">
              <span className="text-brand-blue font-semibold">// Dashboard Architecture</span>
              <p className="text-slate-700">{industry.exampleDashboardUseCase}</p>
            </div>
          </div>
        </div>

        {/* Client Quote */}
        <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center max-w-4xl mx-auto space-y-4 shadow-sm">
          <p className="text-sm text-slate-700 italic leading-relaxed">
            “{relatedReview.quote}”
          </p>
          <div className="text-xs text-slate-600">
            <span className="font-semibold text-slate-900">{relatedReview.author}</span> — <span className="text-slate-500">{relatedReview.role}</span>
          </div>
        </div>

        {/* CTA */}
        <div className="glass-panel rounded-2xl p-8 text-center max-w-3xl mx-auto space-y-4">
          <h3 className="text-xl font-bold text-slate-900">Need bespoke data mapping or dashboards?</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Contact Veltria to configure a private company report or schedule a scope blueprint.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-lg bg-brand-blue text-white font-bold text-xs hover:bg-brand-blue/90 transition-colors"
            >
              Request Data Sample
            </Link>
            <a
              href="https://studio.veltria.in"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-800 font-bold text-xs transition-colors"
            >
              Consult Studio
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
