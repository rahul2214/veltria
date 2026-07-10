"use client";

import { useState } from "react";
import Link from "next/link";
import { reviews } from "@/data/reviews";
import { ShieldCheck, Star, ArrowRight } from "lucide-react";

export default function ReviewsPage() {
  const [filter, setFilter] = useState("all");

  const categories = [
    { label: "All Testimonies", value: "all" },
    { label: "Financial Services", value: "Financial Services" },
    { label: "SaaS & Software", value: "Technology & Software" },
    { label: "Manufacturing / Industrial", value: "Manufacturing & Industrial" },
    { label: "Healthcare & Life Sciences", value: "Healthcare & Life Sciences" },
  ];

  const filteredReviews = filter === "all"
    ? reviews
    : reviews.filter((r) => r.industry === filter);

  return (
    <div className="relative overflow-hidden bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
         
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Client Success & Reviews
          </h1>
          <p className="text-base text-slate-600">
            Real feedback from operational leaders, co-founders, and investment partners who rely on Veltria.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c.value}
              onClick={() => setFilter(c.value)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-all ${
                filter === c.value
                  ? "bg-brand-blue border-brand-blue text-white"
                  : "bg-slate-55 border-slate-200 text-slate-600 hover:text-slate-900"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Reviews Wall */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="glass-panel rounded-2xl p-6 lg:p-8 space-y-6 flex flex-col justify-between shadow-sm"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-brand-blue text-brand-blue" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 italic leading-relaxed">
                  “{rev.quote}”
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-950">{rev.author}</h4>
                  <span className="text-xs text-slate-500 block">{rev.role}</span>
                  <span className="text-[10px] text-brand-blue font-mono font-bold block mt-1">
                    {rev.companyCategory}
                  </span>
                </div>
                {rev.metricsMentioned && (
                  <div className="px-3 py-1.5 rounded-lg bg-brand-green/10 border border-brand-green/20 text-center font-mono">
                    <span className="text-[9px] uppercase font-bold text-slate-500 block">Reported Metric</span>
                    <span className="text-xs font-bold text-brand-green">{rev.metricsMentioned}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Trust Note Card */}
        <div className="p-6 rounded-2xl bg-slate-55 border border-slate-200 max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-4 shadow-sm">
          <ShieldCheck className="h-8 w-8 text-brand-blue shrink-0" />
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">NDA & Privacy Assurance</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              We respect the confidentiality of our enterprise and mid-market partners. Client names and proprietary data points are anonymized or generalized where requested, while preserving representative operational metrics.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-blue text-white text-xs font-bold hover:bg-brand-blue/90 transition-colors shadow-lg shadow-brand-blue/10"
          >
            Start your project brief <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
