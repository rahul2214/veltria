"use client";

import { Database, PenTool, ExternalLink, CheckCircle } from "lucide-react";

export default function ProductsPage() {
  return (
    <div className="relative overflow-hidden bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Veltria Offerings
          </h1>
          <p className="text-lg text-slate-600">
            Precision data to target markets. Bespoke engineering to close deals and execute operations.
          </p>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product A: Veltria Data */}
          <div className="glass-panel rounded-2xl p-8 lg:p-10 space-y-8 flex flex-col justify-between border-t-4 border-t-brand-green">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-brand-green/5 flex items-center justify-center border border-brand-green/10">
                  <Database className="h-6 w-6 text-brand-green" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Veltria Data</h2>
                  <span className="text-xs text-brand-green font-mono">Market Intelligence Product</span>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                US and Europe private-company database for deal sourcing, TAM sizing, market mapping, CRM enrichment, territory planning, and account-list building. Focused entirely on clean firmographics without privacy risks.
              </p>

              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Features & Capabilities</h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="h-4.5 w-4.5 text-brand-green mt-0.5 shrink-0" />
                    <span><strong>No Contact Scraping:</strong> strictly company-level metrics complying with CCPA and GDPR.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="h-4.5 w-4.5 text-brand-green mt-0.5 shrink-0" />
                    <span><strong>Multi-source Verification:</strong> cross-referenced via public logs, domain signals, and local registries.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="h-4.5 w-4.5 text-brand-green mt-0.5 shrink-0" />
                    <span><strong>Flexible API & Exports:</strong> pull verified cohorts directly into your CRM or download as structured CSV/Excel.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-6">
              <a
                href="https://data.veltria.in"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-lg bg-brand-green text-black font-bold hover:bg-brand-green/90 transition-all text-sm"
              >
                Build a List (data.veltria.in)
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Product B: Veltria Studio */}
          <div className="glass-panel rounded-2xl p-8 lg:p-10 space-y-8 flex flex-col justify-between border-t-4 border-t-brand-blue">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-brand-blue/5 flex items-center justify-center border border-brand-blue/10">
                  <PenTool className="h-6 w-6 text-brand-blue" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Veltria Studio</h2>
                  <span className="text-xs text-brand-blue font-mono">Bespoke Design & Development Agency</span>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                Websites, dashboards, web apps, internal tools, client portals, and data products for companies that sell trust. We specialize in turning data complexity into simple, high-converting interfaces.
              </p>

              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Features & Capabilities</h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="h-4.5 w-4.5 text-brand-blue mt-0.5 shrink-0" />
                    <span><strong>Custom Engineering:</strong> built in React, Next.js, and TypeScript for speed and SEO.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="h-4.5 w-4.5 text-brand-blue mt-0.5 shrink-0" />
                    <span><strong>Interactive Data Mockups:</strong> live software prototypes in code from week one, avoiding design guesswork.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="h-4.5 w-4.5 text-brand-blue mt-0.5 shrink-0" />
                    <span><strong>HIPAA / NDA Security:</strong> secure design processes respecting corporate confidentiality.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-6">
              <a
                href="https://studio.veltria.in"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-lg bg-brand-blue text-white font-bold hover:bg-brand-blue/90 transition-all text-sm"
              >
                Start a Studio Project (studio.veltria.in)
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Product Comparison Section */}
        <div className="glass-panel rounded-2xl p-8 md:p-12 space-y-8 border border-slate-200 max-w-4xl mx-auto">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-2xl font-bold text-slate-900">How Veltria Data and Studio Align</h2>
            <p className="text-xs text-slate-500">Two wings of one strategic operations framework.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="text-sm font-bold text-brand-green">1. Locate (Data)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Data helps companies decide who to target, defining TAM parameters and eliminating dead-ends.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="text-sm font-bold text-brand-blue">2. Convert (Studio)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Studio helps companies look highly credible and operate faster with premium interfaces.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="text-sm font-bold text-slate-900">3. Scale (Growth)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Together, they create evidence-backed growth systems built for mid-market private companies.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
