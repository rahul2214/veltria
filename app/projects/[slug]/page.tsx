"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft, Clock, Award, Calendar, Server, Activity } from "lucide-react";
import { projects } from "@/data/projects";
import { reviews } from "@/data/reviews";

export default function ProjectCaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const project = projects.find((p) => p.slug === slug) || projects[0];

  // Try to find a matching review
  const clientReview = reviews.find(
    (r) => r.companyCategory.toLowerCase().includes(project.clientName.toLowerCase()) || 
           project.title.toLowerCase().includes(r.industry.split(" ")[0].toLowerCase())
  ) || reviews[0];

  return (
    <div className="relative overflow-hidden bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Back Link */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Case Studies
        </Link>

        {/* Hero Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-slate-200 pb-12">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex gap-2">
              <span className="px-3 py-1 rounded bg-brand-blue/5 border border-brand-blue/10 text-xs font-semibold text-brand-blue">
                {project.industry}
              </span>
              <span className="px-3 py-1 rounded bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-600">
                {project.clientName}
              </span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl leading-tight">
              {project.title}
            </h1>
            <p className="text-base text-slate-700 leading-relaxed">
              <strong>Overview:</strong> {project.solution}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="px-2.5 py-1 rounded bg-slate-50 border border-slate-200 text-xs text-slate-700 font-mono">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Metrics Outcomes Card */}
          <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200/50 pb-2">
              <Activity className="h-4 w-4 text-brand-green" />
              Verified Project Outcomes
            </h3>
            <div className="space-y-3">
              {project.metrics.map((m, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-white border border-slate-200 shadow-sm">
                  <span className="text-xs font-bold text-slate-900 block">{m}</span>
                  <span className="text-[9px] text-brand-green block mt-0.5 font-bold">Verified Metric Target</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Challenge & Strategy Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
              The Challenge
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {project.problem}
            </p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Client operational pipelines suffered from friction due to laggy dashboard queries, data schemas that did not match business operations, and manual processes that introduced reporting inaccuracies.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
              Strategic Solution
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Veltria designed a custom-coded React application and integrated secure database connections, resolving visual ambiguities and introducing a clean, keyboard-first triage flow.
            </p>
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2 shadow-sm">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-bold">Deliverables Delivered</span>
              <div className="flex flex-wrap gap-1.5">
                {project.deliverables.map((deliv) => (
                  <span key={deliv} className="px-2 py-1 rounded bg-white border border-slate-200 text-[10px] text-slate-700 font-semibold shadow-sm">
                    {deliv}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Technical Data Model Section */}
        <div className="glass-panel rounded-2xl p-6 lg:p-8 space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Server className="h-5 w-5 text-brand-blue" />
            Operational Workflow & Data Model
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            The data model consolidates multiple pipelines, checking credentials, caching query payloads, and updating visual indicators on a sub-second interval. High-performance caching guarantees low database loading times.
          </p>
          <div className="bg-slate-50 p-4 rounded-xl font-mono text-[9px] text-slate-600 space-y-2 border border-slate-200 shadow-sm">
            <div className="text-slate-900 font-bold">// Schema Properties</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <span className="text-brand-blue block font-bold">TABLE core_transactions</span>
                <span className="text-slate-500">id UUID PRIMARY KEY</span>
                <span className="text-slate-500">amount DECIMAL</span>
                <span className="text-slate-500">risk_score INTEGER</span>
              </div>
              <div>
                <span className="text-brand-blue block font-bold">TABLE account_arr</span>
                <span className="text-slate-500">id UUID PRIMARY KEY</span>
                <span className="text-slate-500">contract_value NUMERIC</span>
                <span className="text-slate-500">renewal_date DATE</span>
              </div>
              <div>
                <span className="text-brand-blue block font-bold">INDEX idx_risk_score</span>
                <span className="text-slate-500">ON core_transactions</span>
                <span className="text-slate-500">USING btree (risk_score)</span>
              </div>
              <div>
                <span className="text-brand-blue block font-bold">INTEGRATION SLA</span>
                <span className="text-slate-500">Webhooks: Active</span>
                <span className="text-slate-500">Polling: Disabled</span>
              </div>
            </div>
          </div>
        </div>

        {/* Client Quote */}
        <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center max-w-4xl mx-auto space-y-4 shadow-sm">
          <p className="text-sm text-slate-700 italic leading-relaxed">
            “{clientReview.quote}”
          </p>
          <div className="text-xs text-slate-600">
            <span className="font-semibold text-slate-900">{clientReview.author}</span> — <span className="text-slate-500">{clientReview.role}</span>
            <div className="text-[10px] text-brand-green font-mono mt-1 font-bold">{clientReview.companyCategory}</div>
          </div>
        </div>

        {/* Project Timeline & Team Specs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center border-t border-slate-200 pt-8">
          <div className="space-y-1">
            <Clock className="h-5 w-5 text-slate-400 mx-auto" />
            <span className="text-xs text-slate-500 block">Typical Blueprint Timeline</span>
            <span className="text-sm font-bold text-slate-900 block">4 - 8 Weeks</span>
          </div>
          <div className="space-y-1">
            <Award className="h-5 w-5 text-slate-400 mx-auto" />
            <span className="text-xs text-slate-500 block">SLA Commitment</span>
            <span className="text-sm font-bold text-slate-900 block">99.9% Uptime</span>
          </div>
          <div className="space-y-1">
            <Calendar className="h-5 w-5 text-slate-400 mx-auto" />
            <span className="text-xs text-slate-500 block">Deployment Type</span>
            <span className="text-sm font-bold text-slate-950 block font-mono">Next.js Edge</span>
          </div>
        </div>

        {/* CTA */}
        <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center max-w-2xl mx-auto space-y-4 shadow-sm">
          <h3 className="text-lg font-bold text-slate-950">Scale your own digital products</h3>
          <p className="text-xs text-slate-500">
            Work with Veltria to build data-aware interfaces that engage users and automate operations.
          </p>
          <div className="pt-2">
            <a
              href="https://studio.veltria.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-brand-blue text-white text-xs font-bold hover:bg-brand-blue/90 transition-colors"
            >
              Consult Veltria Studio
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
