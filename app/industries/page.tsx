"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ChevronRight } from "lucide-react";
import { industries } from "@/data/industries";

export default function IndustriesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredIndustries = industries.filter((ind) =>
    ind.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ind.typicalBuyer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative overflow-hidden bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Industry Coverage
          </h1>
          <p className="text-base text-slate-600">
            How we translate sector-specific firmographics into tailored operational control interfaces.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto relative">
          <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search sectors, roles, or KPIs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-blue focus:bg-white"
          />
        </div>

        {/* Industry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredIndustries.map((ind) => (
            <div
              key={ind.slug}
              className="glass-panel glass-panel-hover rounded-xl p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 tracking-tight">{ind.name}</h3>
                
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-brand-green tracking-wider block mb-0.5">Firmographic Focus</span>
                    <p className="text-slate-600 leading-relaxed line-clamp-3">{ind.exampleDataUseCase}</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-brand-blue tracking-wider block mb-0.5">Dashboard Focus</span>
                    <p className="text-slate-600 leading-relaxed line-clamp-3">{ind.exampleDashboardUseCase}</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-0.5">Key User Profile</span>
                    <p className="text-slate-500 font-medium">{ind.typicalBuyer}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {ind.sampleKPIs.slice(0, 1).map((kpi, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-slate-100 text-[9px] text-slate-600 border border-slate-200">
                      {kpi}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="text-xs font-semibold text-brand-blue flex items-center gap-0.5 hover:underline"
                >
                  Details <ChevronRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}

          {filteredIndustries.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-500 text-sm">
              No industries found matching your search.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
