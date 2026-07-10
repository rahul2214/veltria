"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Database,
  PenTool,
  ArrowRight,
  Shield,
  CheckCircle,
  BarChart3,
  ChevronRight,
} from "lucide-react";
import { dashboards } from "@/data/dashboards";
import { reviews } from "@/data/reviews";

export default function Home() {
  const [activeTab, setActiveTab] = useState("data");
  const [count, setCount] = useState(750000);
  const [isMounted, setIsMounted] = useState(false);

  // Simple count-up animation for verified companies
  useEffect(() => {
    setIsMounted(true);
    const end = 756757;
    const duration = 2000;
    const stepTime = Math.abs(Math.floor(duration / (end - 750000)));
    
    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev >= end) {
          clearInterval(timer);
          return end;
        }
        return prev + 137;
      });
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden bg-white">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-brand-blue/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 h-[600px] w-[600px] rounded-full bg-brand-green/5 blur-[150px] pointer-events-none" />

      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          {/* Hero Content */}
          <div className="lg:col-span-6 space-y-6">
            
            
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl leading-[1.1]">
              Verified data. <br />
              <span className="bg-gradient-to-r from-brand-blue via-indigo-600 to-brand-green bg-clip-text text-transparent">
                Interfaces that earn trust.
              </span>
            </h1>

            <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
              Veltria helps mid-market teams find the right companies, understand their markets, and launch the dashboards, websites, and products that make complex work feel clear.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="https://data.veltria.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-green text-black font-semibold hover:bg-brand-green/90 transition-all shadow-lg shadow-brand-green/10 text-sm"
              >
                Explore Veltria Data
                <Database className="h-4 w-4" />
              </a>
              <a
                href="https://studio.veltria.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-lg border border-brand-blue bg-brand-blue/5 text-brand-blue font-semibold hover:bg-brand-blue/10 transition-all text-sm"
              >
                Explore Veltria Studio
                <PenTool className="h-4 w-4" />
              </a>
              <Link
                href="/dashboards"
                className="flex items-center justify-center gap-1.5 px-5 py-3 rounded-lg text-slate-600 font-semibold hover:text-slate-900 transition-colors text-sm"
              >
                See dashboards
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Hero Visual: Split-Screen Interface */}
          <div className="lg:col-span-6 w-full">
            <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
              {/* Browser Header Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-200">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400" />
                  <div className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <div className="text-xs text-slate-500 font-mono select-none">
                  {activeTab === "data" ? "data.veltria.in/builder" : "nordwind-inc.veltria.in"}
                </div>
                <div className="w-10" />
              </div>

              {/* Tab Selector */}
              <div className="flex bg-slate-50/50 border-b border-slate-200 text-xs">
                <button
                  onClick={() => setActiveTab("data")}
                  className={`flex-1 py-2.5 font-medium border-b-2 transition-all flex items-center justify-center gap-1.5 ${
                    activeTab === "data"
                      ? "border-brand-green text-brand-green bg-white"
                      : "border-transparent text-slate-500 hover:text-slate-950"
                  }`}
                >
                  <Database className="h-3.5 w-3.5" />
                  Veltria Private Company Builder
                </button>
                <button
                  onClick={() => setActiveTab("studio")}
                  className={`flex-1 py-2.5 font-medium border-b-2 transition-all flex items-center justify-center gap-1.5 ${
                    activeTab === "studio"
                      ? "border-brand-blue text-brand-blue bg-white"
                      : "border-transparent text-slate-500 hover:text-slate-950"
                  }`}
                >
                  <BarChart3 className="h-3.5 w-3.5" />
                  Live Client Revenue Dashboard
                </button>
              </div>

              {/* Inner Panels */}
              <div className="p-5 min-h-[340px] bg-slate-50/50">
                {activeTab === "data" ? (
                  <div className="space-y-4">
                    {/* Data Builder Mockup */}
                    <div className="grid grid-cols-2 gap-3 text-[10px] text-slate-500">
                      <div className="space-y-1">
                        <label>Region</label>
                        <div className="px-2 py-1 rounded bg-white border border-slate-200 text-slate-800">US & Western Europe</div>
                      </div>
                      <div className="space-y-1">
                        <label>Revenue Band</label>
                        <div className="px-2 py-1 rounded bg-white border border-slate-200 text-slate-800">$10M - $50M</div>
                      </div>
                      <div className="space-y-1">
                        <label>Sector</label>
                        <div className="px-2 py-1 rounded bg-white border border-slate-200 text-slate-800">Manufacturing, Tech</div>
                      </div>
                      <div className="space-y-1">
                        <label>Ownership</label>
                        <div className="px-2 py-1 rounded bg-white border border-slate-200 text-slate-800">PE-Backed, Closely-Held</div>
                      </div>
                    </div>

                    <div className="pt-2">
                      <div className="flex justify-between items-center text-xs pb-2 border-b border-slate-200">
                        <span className="font-semibold text-slate-800">Live Query Match</span>
                        <span className="text-brand-green font-bold font-mono">1,482 Companies</span>
                      </div>

                      <div className="space-y-1.5 pt-2 text-[10px] font-mono">
                        <div className="flex justify-between items-center p-1.5 rounded bg-white border border-slate-200">
                          <span className="text-slate-900 font-semibold">Nordwind Systems</span>
                          <span className="text-slate-500">$14.5M Rev • Tech</span>
                        </div>
                        <div className="flex justify-between items-center p-1.5 rounded bg-white border border-slate-200">
                          <span className="text-slate-900 font-semibold">Atlas Industrial Corp</span>
                          <span className="text-slate-500">$32.0M Rev • Mfg</span>
                        </div>
                        <div className="flex justify-between items-center p-1.5 rounded bg-white border border-slate-200">
                          <span className="text-slate-900 font-semibold">Sable Hospitality Group</span>
                          <span className="text-slate-500">$24.8M Rev • Services</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Live Client Dashboard Mockup */}
                    <div className="grid grid-cols-3 gap-2">
                      <div className="p-2.5 rounded bg-white border border-slate-200 text-center">
                        <div className="text-[9px] text-slate-500">ARR</div>
                        <div className="text-xs font-bold text-slate-900 font-mono">$12,458,920</div>
                        <div className="text-[8px] text-brand-green">+14.2% YoY</div>
                      </div>
                      <div className="p-2.5 rounded bg-white border border-slate-200 text-center">
                        <div className="text-[9px] text-slate-500">Pipeline</div>
                        <div className="text-xs font-bold text-slate-900 font-mono">$4,258,000</div>
                        <div className="text-[8px] text-brand-green">+8.9% MoM</div>
                      </div>
                      <div className="p-2.5 rounded bg-white border border-slate-200 text-center">
                        <div className="text-[9px] text-slate-500">Churn</div>
                        <div className="text-xs font-bold text-slate-900 font-mono">3.2%</div>
                        <div className="text-[8px] text-brand-green">-0.4%</div>
                      </div>
                    </div>

                    {/* SVG Chart Preview */}
                    <div className="h-28 w-full p-1 rounded bg-white border border-slate-200 relative flex items-end">
                      <svg className="absolute inset-0 h-full w-full p-2" viewBox="0 0 100 30" preserveAspectRatio="none">
                        <path
                          d="M0,25 Q15,22 30,18 T60,10 T90,3 L100,2 L100,30 L0,30 Z"
                          fill="url(#gradient-chart)"
                          opacity="0.1"
                        />
                        <path
                          d="M0,25 Q15,22 30,18 T60,10 T90,3 L100,2"
                          fill="none"
                          stroke="#3b82f6"
                          strokeWidth="1.5"
                        />
                        <defs>
                          <linearGradient id="gradient-chart" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#3b82f6" />
                            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="absolute top-2 left-3 text-[8px] text-slate-400 font-mono">Market ARR Forecast Trend</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="border-y border-slate-200 bg-slate-50 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 text-center">
            <div className="space-y-1">
              <div className="text-2xl font-bold text-slate-950 font-mono">
                {isMounted ? count.toLocaleString("en-US") : "750,000"}+
              </div>
              <div className="text-xs text-slate-500">Verified Companies</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-bold text-slate-950 font-mono">86</div>
              <div className="text-xs text-slate-500">Monitored Markets</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-bold text-slate-950 font-mono">16</div>
              <div className="text-xs text-slate-500">Sectors</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-bold text-slate-950 font-mono">5</div>
              <div className="text-xs text-slate-500">Revenue Bands</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-bold text-slate-950 font-mono">11</div>
              <div className="text-xs text-slate-500">Ownership Classes</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-bold text-brand-green">0%</div>
              <div className="text-xs text-slate-500">Personal Contact PII</div>
            </div>
            <div className="col-span-2 md:col-span-1 space-y-1">
              <div className="text-2xl font-bold text-brand-blue">Manual</div>
              <div className="text-xs text-slate-500">Reviewed Delivery</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-white py-4 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs text-slate-500">
            <span className="flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-brand-blue" /> No personal email scraping</span>
            <span className="flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-brand-blue" /> No phone list databases</span>
            <span className="flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-brand-blue" /> Company-level firmographics</span>
            <span className="flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-brand-blue" /> Defensible source verification</span>
          </div>
        </div>
      </section>

      {/* Products Split: Data vs Studio */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
            One Foundation. Two Specialized Offerings.
          </h2>
          <p className="text-base text-slate-600">
            Decide who to target with verified private firmographics. Win and operate with premium custom interfaces.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Veltria Data */}
          <div className="glass-panel glass-panel-hover rounded-2xl p-8 space-y-6 relative overflow-hidden flex flex-col justify-between border-t-2 border-t-brand-green/20">
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-lg bg-brand-green/5 flex items-center justify-center border border-brand-green/10">
                <Database className="h-6 w-6 text-brand-green" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Veltria Data</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                US and Europe private-company database for deal sourcing, TAM sizing, market mapping, CRM enrichment, territory planning, and account-list building. Focused entirely on clean firmographics without privacy risks.
              </p>
              <ul className="space-y-2 text-xs text-slate-500">
                <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-brand-green" /> 750k+ private firmographies mapped</li>
                <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-brand-green" /> Historical revenue & employee ranges</li>
                <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-brand-green" /> Human-reviewed custom exports</li>
              </ul>
            </div>
            <div className="pt-6">
              <a
                href="https://data.veltria.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-brand-green font-semibold text-sm hover:translate-x-1 transition-transform"
              >
                Build a private company list <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Veltria Studio */}
          <div className="glass-panel glass-panel-hover rounded-2xl p-8 space-y-6 relative overflow-hidden flex flex-col justify-between border-t-2 border-t-brand-blue/20">
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-lg bg-brand-blue/5 flex items-center justify-center border border-brand-blue/10">
                <PenTool className="h-6 w-6 text-brand-blue" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Veltria Studio</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                A design and engineering studio creating high-fidelity websites, executive dashboards, operations consoles, secure client portals, and bespoke data products. Engineered for serious brands who sell trust.
              </p>
              <ul className="space-y-2 text-xs text-slate-500">
                <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-brand-blue" /> Custom Next.js & React engineering</li>
                <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-brand-blue" /> Real-time database and API integrations</li>
                <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-brand-blue" /> Transparent, sprint-based fixed quotes</li>
              </ul>
            </div>
            <div className="pt-6">
              <a
                href="https://studio.veltria.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-brand-blue font-semibold text-sm hover:translate-x-1 transition-transform"
              >
                Browse studio capabilities <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Showcases Previews Grid */}
      <section className="bg-slate-50/50 py-20 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Data Showcase Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-xs font-bold text-brand-green uppercase tracking-wider">01 / Data Showcase</div>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight sm:text-3xl">
                Explore Private Markets with Defensible Firmographics
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Veltria Data Showcase allows you to interact with our schema, configure regional filter bounds, and estimate counts before executing custom reports. No hidden fields, no broken data structures.
              </p>
              <div className="pt-2">
                <Link
                  href="/data-showcase"
                  className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-lg bg-slate-100 border border-slate-200 text-slate-900 hover:bg-slate-200 transition-colors"
                >
                  Configure list filters <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 font-mono text-[10px] text-slate-600 overflow-x-auto no-scrollbar shadow-sm">
              <div className="min-w-[500px]">
                <div className="grid grid-cols-5 pb-2 border-b border-slate-200 text-slate-900 font-bold">
                  <span>Company Domain</span>
                  <span>Region</span>
                  <span>Sector</span>
                  <span>Est. Revenue</span>
                  <span>Headcount</span>
                </div>
                <div className="divide-y divide-slate-100 pt-2">
                  <div className="grid grid-cols-5 py-2">
                    <span className="text-brand-blue font-semibold">nordwind.com</span>
                    <span>US - East</span>
                    <span>SaaS Tech</span>
                    <span>$12.4M</span>
                    <span>84</span>
                  </div>
                  <div className="grid grid-cols-5 py-2">
                    <span className="text-brand-blue font-semibold">atlasmfg.de</span>
                    <span>EU - DE</span>
                    <span>Industrial Mfg</span>
                    <span>$32.0M</span>
                    <span>245</span>
                  </div>
                  <div className="grid grid-cols-5 py-2">
                    <span className="text-brand-blue font-semibold">sablehotels.co.uk</span>
                    <span>EU - UK</span>
                    <span>Hospitality</span>
                    <span>$24.8M</span>
                    <span>110</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dashboards Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 order-last lg:order-first">
              <div className="grid grid-cols-2 gap-4">
                {dashboards.slice(0, 4).map((db) => (
                  <div key={db.slug} className="p-4 rounded-xl bg-white border border-slate-200 space-y-2 shadow-sm">
                    <div className="text-[10px] text-brand-blue font-semibold">{db.industry}</div>
                    <h4 className="text-xs font-bold text-slate-900 leading-snug">{db.name}</h4>
                    <div className="flex gap-2 pt-1">
                      {db.metrics.slice(0, 2).map((m, i) => (
                        <div key={i} className="flex-1 bg-slate-50 p-1.5 rounded text-center border border-slate-100">
                          <div className="text-[8px] text-slate-500">{m.label}</div>
                          <div className="text-[10px] font-bold text-slate-900">{m.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <div className="text-xs font-bold text-brand-blue uppercase tracking-wider">02 / Dashboards Showcase</div>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight sm:text-3xl">
                Bespoke Dashboards built on React Primitive UI
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Explore fully coded dashboard prototypes rebuilding complex workflows for Fintech, SaaS, Healthcare, Real Estate, and Manufacturing. Experience how we build decision-ready visual pipelines.
              </p>
              <div className="pt-2">
                <Link
                  href="/dashboards"
                  className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-lg bg-slate-100 border border-slate-200 text-slate-900 hover:bg-slate-200 transition-colors"
                >
                  View 8 Interactive Dashboards <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Review & Testimonials Strip */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Trusted by Mid-Market Teams
          </h2>
          <p className="text-xs text-slate-500 mt-2">
            Client names and data are anonymized to comply with strict operational NDAs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.slice(0, 3).map((rev) => (
            <div key={rev.id} className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-4 flex flex-col justify-between shadow-sm">
              <p className="text-sm text-slate-700 italic leading-relaxed">
                “{rev.quote}”
              </p>
              <div className="pt-4 border-t border-slate-200">
                <div className="font-semibold text-slate-950 text-sm">{rev.author}</div>
                <div className="text-xs text-slate-500">{rev.role}</div>
                <div className="text-[10px] text-brand-green font-mono mt-1.5">{rev.companyCategory}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-12 text-center space-y-6 max-w-4xl mx-auto border border-slate-200 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/5 to-brand-green/5 opacity-50" />
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Build Defensibility Into Your Operations
          </h2>
          <p className="text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
            Connect with our team to obtain custom firmographic data segments or schedule a project blueprint sprint for custom software engineering.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-lg bg-brand-blue text-white font-semibold hover:bg-brand-blue/90 transition-colors shadow-lg"
            >
              Get in Touch
            </Link>
            <Link
              href="/about"
              className="px-6 py-3 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-800 font-semibold transition-colors"
            >
              About Methodology
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
