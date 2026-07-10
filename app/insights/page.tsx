"use client";

import { useState } from "react";
import Link from "next/link";
import { insights } from "@/data/insights";
import { Calendar, Clock, ChevronRight, Search } from "lucide-react";

export default function InsightsPage() {
  const [search, setSearch] = useState("");

  const filteredInsights = insights.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase()) ||
    post.summary.toLowerCase().includes(search.toLowerCase()) ||
    post.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="relative overflow-hidden bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Veltria Insights
          </h1>
          <p className="text-base text-slate-600">
            Analyses on private company data architecture, B2B conversions, and visual operations.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-md mx-auto relative">
          <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search insights articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-blue focus:bg-white"
          />
        </div>

        {/* Articles List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredInsights.map((post) => (
            <article
              key={post.slug}
              className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider">
                  <span className="text-brand-blue">{post.category}</span>
                  <span className="text-slate-400 flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {post.readingTime}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 leading-snug tracking-tight">
                  {post.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {post.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-500 flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {post.date}
                </span>
                <span className="text-xs font-semibold text-brand-blue flex items-center gap-0.5 hover:underline cursor-pointer">
                  Read Article <ChevronRight className="h-3 w-3" />
                </span>
              </div>
            </article>
          ))}

          {filteredInsights.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-500 text-sm">
              No insights articles found matching your query.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
