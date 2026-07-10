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
  ChevronLeft,
  Quote,
  Star,
  HelpCircle,
  Plus,
  Minus,
  Lock,
} from "lucide-react";
import { dashboards } from "@/data/dashboards";
import { reviews } from "@/data/reviews";
import { faqs } from "@/data/faqs";

export default function Home() {
  const [activeTab, setActiveTab] = useState("data");
  const [count, setCount] = useState(750000);
  const [isMounted, setIsMounted] = useState(false);
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQIndex((prev) => (prev === index ? null : index));
  };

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

  // Auto-scrolling reviews timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReviewIndex((prev) => (prev + 1) % reviews.length);
    }, 4500);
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
              <span className="text-brand-blue">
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
                className="flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-blue text-white font-semibold hover:bg-brand-blue/90 transition-all shadow-lg shadow-brand-blue/10 text-sm"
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
                      ? "border-brand-blue text-brand-blue bg-white"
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

      {/* Sleek Client Logo Strip (Social Proof) */}
      <section className="border-b border-slate-200 bg-slate-50/50 py-8 relative z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-4">
            Trusted by operators at market-leading enterprises
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 md:gap-x-20 opacity-55 select-none font-sans">
            <span className="text-xs font-black text-slate-800 tracking-wider">HALVERN CAPITAL</span>
            <span className="text-slate-800 font-extrabold tracking-widest text-[11px] font-mono">LEDGERLINE</span>
            <span className="text-xs font-black text-slate-800 tracking-wider">MERIDIAN HEALTH</span>
            <span className="text-slate-800 font-extrabold tracking-widest text-[11px] font-mono">SABLE RESORTS</span>
            <span className="text-xs font-black text-slate-800 tracking-wider">KEYSTONE CO.</span>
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
          <div className="glass-panel glass-panel-hover rounded-2xl p-8 space-y-6 relative overflow-hidden flex flex-col justify-between border-t-2 border-t-brand-blue/20">
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-lg bg-brand-blue/5 flex items-center justify-center border border-brand-blue/10">
                <Database className="h-6 w-6 text-brand-blue" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Veltria Data</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                US and Europe private-company database for deal sourcing, TAM sizing, market mapping, CRM enrichment, territory planning, and account-list building. Focused entirely on clean firmographics without privacy risks.
              </p>
              <ul className="space-y-2 text-xs text-slate-500">
                <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-brand-blue" /> 750k+ private firmographies mapped</li>
                <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-brand-blue" /> Historical revenue & employee ranges</li>
                <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-brand-blue" /> Human-reviewed custom exports</li>
              </ul>
            </div>
            <div className="pt-6">
              <a
                href="https://data.veltria.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-brand-blue font-semibold text-sm hover:translate-x-1 transition-transform"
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



      {/* Redesigned Auto-Scrolling Reviews / Testimonials Section */}
      <section className="relative mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        {/* Decorative Background Orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[350px] w-[350px] rounded-full bg-brand-blue/5 blur-[100px] pointer-events-none" />

        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3 relative z-10">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
            Trusted by Mid-Market Teams
          </h2>
          <p className="text-xs text-slate-500">
            Client names and data are anonymized to comply with strict operational NDAs.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative z-10 glass-panel rounded-3xl p-8 md:p-12 border border-slate-200/80 shadow-xl max-w-4xl mx-auto flex flex-col justify-between min-h-[340px]">
          
          {/* Translucent Quote Icon */}
          <div className="absolute top-6 left-6 opacity-5 text-brand-blue pointer-events-none">
            <Quote className="h-24 w-24 fill-current" />
          </div>

          <div className="relative overflow-hidden flex-1 flex flex-col justify-center">
            {reviews.map((rev, idx) => {
              const isActive = idx === currentReviewIndex;
              return (
                <div
                  key={rev.id}
                  className={`transition-all duration-700 ease-in-out transform flex flex-col justify-between space-y-6 ${
                    isActive
                      ? "opacity-100 translate-x-0 relative pointer-events-auto"
                      : "opacity-0 translate-x-12 absolute inset-x-0 pointer-events-none"
                  }`}
                >
                  {/* Rating Star Banner */}
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4.5 w-4.5 fill-brand-blue text-brand-blue" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-lg md:text-xl text-slate-800 font-medium italic leading-relaxed">
                    “{rev.quote}”
                  </p>

                  {/* Author and Metric Info Footer */}
                  <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center gap-4">
                      
                      <div>
                        <div className="font-bold text-slate-900 text-sm leading-tight">{rev.role}</div>
                        <div className="text-[10px] text-brand-blue font-mono mt-0.5">{rev.companyCategory}</div>
                      </div>
                    </div>

                    {rev.metricsMentioned && (
                      <div className="px-4 py-2 rounded-xl bg-brand-blue/5 border border-brand-blue/20 text-left font-mono">
                        <span className="text-[9px] uppercase font-bold text-slate-500 block leading-none mb-1">Reported Outcome</span>
                        <span className="text-xs font-bold text-brand-blue">{rev.metricsMentioned}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-8 border-t border-slate-100 mt-6">
            {/* Dots */}
            <div className="flex gap-1.5">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentReviewIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentReviewIndex ? "bg-brand-blue w-6" : "bg-slate-200 hover:bg-slate-300"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentReviewIndex((prev) => (prev - 1 + reviews.length) % reviews.length)}
                className="p-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 hover:text-brand-blue transition-colors text-slate-600 shadow-sm"
                aria-label="Previous review"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => setCurrentReviewIndex((prev) => (prev + 1) % reviews.length)}
                className="p-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 hover:text-brand-blue transition-colors text-slate-600 shadow-sm"
                aria-label="Next review"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Security & Compliance Badges Grid */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 relative z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <p className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Audited Security Standards</p>
            <p className="text-xs text-slate-500">Every dataset is ingested, processed, and stored under audited parameters.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-slate-200/60 shadow-sm space-y-3">
              <div className="h-10 w-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-brand-blue">
                <Shield className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">SOC 2 Type II Workspace</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Our internal pipeline workspaces and storage configurations comply with SOC 2 cybersecurity framework rules.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/60 shadow-sm space-y-3">
              <div className="h-10 w-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-brand-blue">
                <Lock className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">GDPR & CCPA Compliant</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Strict adherence to privacy guidelines. Zero email scraping, tracking databases, or personal telephone directories.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/60 shadow-sm space-y-3">
              <div className="h-10 w-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-brand-blue">
                <CheckCircle className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">Dual verification SLA</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Raw company datasets undergo algorithmic anomaly checks, followed by human analyst reviews before publication.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/60 shadow-sm space-y-3">
              <div className="h-10 w-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-brand-blue">
                <BarChart3 className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">99.99% Uptime API</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Highly available databases hosted on redundant server clusters to guarantee query flows in client integrations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-600">
            Learn more about our databases, data verification models, and custom software studio capabilities.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFAQIndex === idx;
            return (
              <div
                key={faq.id}
                className="border border-slate-200 rounded-xl overflow-hidden bg-slate-55 shadow-sm transition-all"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-bold text-slate-900 text-sm hover:bg-slate-100/50 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="h-4.5 w-4.5 text-brand-blue shrink-0" />
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <Minus className="h-4 w-4 text-slate-500 shrink-0 ml-4" />
                  ) : (
                    <Plus className="h-4 w-4 text-slate-500 shrink-0 ml-4" />
                  )}
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-[500px] border-t border-slate-200 bg-white" : "max-h-0"
                  }`}
                >
                  <div className="p-5">
                    <p className="text-xs text-slate-600 leading-relaxed pl-7">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-12 text-center space-y-6 max-w-4xl mx-auto border border-slate-200 relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-blue/5 opacity-50" />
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
