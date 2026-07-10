"use client";

import { useState } from "react";
import Link from "next/link";
import { dashboards } from "@/data/dashboards";
import { ArrowRight, Info, Table, TrendingUp, LayoutDashboard } from "lucide-react";

export default function DashboardsPage() {
  const [selectedSlug, setSelectedSlug] = useState(dashboards[0].slug);
  const activeDb = dashboards.find((d) => d.slug === selectedSlug) || dashboards[0];

  return (
    <div className="relative overflow-hidden bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
         
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Interactive Dashboard Showcase
          </h1>
          <p className="text-base text-slate-600">
            Click on a client case study dashboard below to load its fully rendered React operational mockup preview.
          </p>
          <p className="text-xs text-slate-500 italic">
            Note: Dashboard examples use rebuilt interfaces with renamed brands and representative metrics to adhere to client NDAs.
          </p>
        </div>

        {/* Dashboards Selector & Live Mockup Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Dashboard List Panel */}
          <div className="lg:col-span-4 space-y-3 max-h-[650px] overflow-y-auto pr-2 no-scrollbar">
            {dashboards.map((db) => {
              const isSelected = db.slug === selectedSlug;
              return (
                <button
                  key={db.slug}
                  onClick={() => setSelectedSlug(db.slug)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex flex-col gap-1.5 ${
                    isSelected
                      ? "bg-slate-100 border-brand-blue/50 shadow-sm"
                      : "bg-slate-50 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-wider">
                    <span className="text-brand-blue">{db.industry}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 leading-snug">{db.name}</h3>
                  <p className="text-xs text-slate-500 line-clamp-1 leading-relaxed">{db.problem}</p>
                </button>
              );
            })}
          </div>

          {/* Coded Live Mockup Display */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Live Visual Board */}
            <div className="glass-panel rounded-2xl overflow-hidden shadow-xl border border-slate-200">
              
              {/* Browser Header Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-200">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400" />
                  <div className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <div className="text-xs text-slate-500 font-mono select-none">
                  {activeDb.slug}.veltria-demo.net
                </div>
                <div className="px-2 py-0.5 rounded bg-brand-green/10 text-brand-green border border-brand-green/20 text-[9px] font-mono">
                  SLA Active
                </div>
              </div>

              {/* Mockup Work Area */}
              <div className="p-6 space-y-6 bg-white">
                {/* Board Metrics Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {activeDb.metrics.map((m, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-center sm:text-left shadow-sm">
                      <span className="text-[10px] text-slate-500 block font-medium">{m.label}</span>
                      <span className="text-lg font-bold text-slate-950 block font-mono">{m.value}</span>
                      {m.trend && (
                        <span className="text-[9px] text-brand-green font-semibold flex items-center justify-center sm:justify-start gap-0.5">
                          <TrendingUp className="h-2.5 w-2.5" />
                          {m.trend}
                        </span>
                      )}
                    </div>
                  ))}
                </div>

              

                {/* Simulated Data Table */}
                <div className="border border-slate-200 rounded-xl overflow-hidden font-mono text-[9px] text-slate-700 shadow-sm">
                  <div className="bg-slate-50 px-4 py-2 border-b border-slate-200 flex items-center justify-between text-slate-900 font-bold">
                    <span className="flex items-center gap-1"><Table className="h-3 w-3 text-brand-blue" /> Associated Active Queue</span>
                    <span className="text-[8px] text-slate-500 font-normal">Rows: 4</span>
                  </div>
                  <table className="w-full text-left border-collapse bg-white">
                    <thead>
                      <tr className="bg-slate-50/50 border-b border-slate-100 font-bold text-slate-800">
                        {activeDb.tableHeaders.map((th, i) => (
                          <th key={i} className="p-2.5">{th}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {activeDb.tableData.map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-2.5 text-slate-900 font-semibold">{row.col1}</td>
                          <td className="p-2.5">{row.col2}</td>
                          <td className="p-2.5 text-slate-500">{row.col3}</td>
                          <td className="p-2.5">{row.col4}</td>
                          <td className="p-2.5 text-brand-green font-bold">{row.col5}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

              </div>
            </div>

            {/* Dashboard Case Study Details */}
            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-4 shadow-sm">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-brand-blue mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-950">Before & After Outcome</h4>
                  <p className="text-xs text-slate-700 leading-relaxed">{activeDb.beforeAfter}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-xs">
                <div className="space-y-1">
                  <span className="text-slate-500 font-bold">The Problem Context</span>
                  <p className="text-slate-600 leading-relaxed">{activeDb.problem}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-slate-500 font-bold">What Veltria Built</span>
                  <p className="text-slate-600 leading-relaxed">{activeDb.solution}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/60 flex justify-end">
                <Link
                  href="/projects"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 border border-slate-200 transition-colors"
                >
                  View Case Study Detail
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
