"use client";

import { useState } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";
import { ChevronRight } from "lucide-react";

export default function ProjectsPage() {
  const [filter, setFilter] = useState("all");

  const filters = [
    { label: "All Projects", value: "all" },
    { label: "Dashboards", value: "dashboard" },
    { label: "Websites", value: "website" },
    { label: "Web Apps & Portals", value: "app" },
    { label: "Data Products", value: "data" },
  ];

  const filteredProjects = projects.filter((p) => {
    if (filter === "all") return true;
    if (filter === "dashboard") return p.title.toLowerCase().includes("dashboard") || p.title.toLowerCase().includes("console") || p.title.toLowerCase().includes("builder");
    if (filter === "website") return p.title.toLowerCase().includes("page") || p.title.toLowerCase().includes("launch");
    if (filter === "app") return p.title.toLowerCase().includes("portal") || p.title.toLowerCase().includes("app");
    if (filter === "data") return p.title.toLowerCase().includes("builder") || p.title.toLowerCase().includes("data");
    return true;
  });

  return (
    <div className="relative overflow-hidden bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Case Studies & Projects
          </h1>
          <p className="text-base text-slate-600">
            A review of design blueprints, technical architectures, and metrics shipped by Veltria Studio.
          </p>
        </div>

        {/* Filter Tags */}
        <div className="flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-all ${
                filter === f.value
                  ? "bg-brand-blue border-brand-blue text-white"
                  : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((p) => (
            <div
              key={p.slug}
              className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider">
                  <span className="text-brand-blue">{p.industry}</span>
                  <span className="text-slate-400">{p.clientName}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 tracking-tight">{p.title}</h3>
                
                <div className="space-y-1.5 text-xs text-slate-600 leading-relaxed">
                  <p>
                    <strong>Challenge:</strong> {p.problem}
                  </p>
                  <p>
                    <strong>Solution:</strong> {p.solution}
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-bold">Key Outcomes</span>
                  <div className="grid grid-cols-2 gap-2">
                    {p.metrics.slice(0, 2).map((m, i) => (
                      <div key={i} className="p-2 rounded bg-slate-50 border border-slate-200 text-center shadow-sm">
                        <span className="text-[10px] font-bold text-slate-800 leading-tight block">{m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-1 items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {p.techStack.slice(0, 3).map((tech, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-slate-50 text-[9px] text-slate-500 border border-slate-200">
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/projects/${p.slug}`}
                  className="text-xs font-semibold text-brand-blue flex items-center gap-0.5 hover:underline"
                >
                  Read Case Study <ChevronRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
