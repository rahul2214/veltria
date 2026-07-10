import Link from "next/link";
import { Cpu, Database, BarChart3, CheckSquare } from "lucide-react";

export default function AboutPage() {
  const values = [
    { title: "Evidence Over Hype", desc: "Claims require data. We value verifiable metrics over abstract, high-level declarations." },
    { title: "Interface Speed & Precision", desc: "Every sub-second click lag costs operator focus. We write custom-tailored code to keep tools fast." },
    { title: "Transparent Scope Pricing", desc: "We eliminate hourly invoice surprises. Clients receive fixed scope-based quotes with staged checkpoints." },
    { title: "Human Accountability", desc: "Automations are audited. Every private firmographic record in our schema has a human validator behind it." },
    { title: "Privacy-Conscious Architecture", desc: "No personal email dumps, no direct-dial lists, no privacy liability for your GTM teams." },
    { title: "Real Code Over Wireframes", desc: "We build functional React prototypes from sprint one, avoiding the gap between Figma mockups and deployment." },
  ];

  return (
    <div className="relative overflow-hidden bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Our Story & Values
          </h1>
          <p className="text-lg text-slate-600">
            A dual-discipline company merging database precision with premium interface engineering.
          </p>
        </div>

        {/* Narrative Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">The data came first. The studio followed.</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Veltria began as a private company firmographic indexing team. We observed that mid-market GTM and operations professionals had to make critical capital allocations based on unverified, noisy scraped lists. We built a core database centered on company-level metrics.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              As our database grew, clients asked us to build tools to query it. We realized that pretty design systems mean nothing if they aren't connected to high-performance database architectures. We formed Veltria Studio to specialize in websites, dashboards, and secure portals where data accuracy and interface response are paramount.
            </p>
          </div>

          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4 font-mono text-xs text-slate-700 shadow-sm">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-200 text-slate-900 font-bold">
              <Cpu className="h-4.5 w-4.5 text-brand-blue" />
              The Veltria Method
            </div>
            <div className="space-y-3">
              <div className="flex gap-2">
                <Database className="h-4 w-4 text-brand-green shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-900 block font-bold">Data Precision (Input)</span>
                  <span className="text-slate-500 text-[10px]">750k+ firmographic records manually audited.</span>
                </div>
              </div>
              <div className="flex gap-2">
                <BarChart3 className="h-4 w-4 text-brand-blue shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-900 block font-bold">Interface Quality (Output)</span>
                  <span className="text-slate-500 text-[10px]">Coded in Next.js, React primitives, zero bloat.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900">Our Core Principles</h2>
            <p className="text-xs text-slate-500 mt-1">The standards we maintain across our data operations and studio client builds.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div key={i} className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-3 shadow-sm">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <CheckSquare className="h-4 w-4 text-brand-blue" />
                  {v.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="glass-panel rounded-2xl p-10 text-center max-w-4xl mx-auto space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">Interested in working with us?</h2>
          <p className="text-xs text-slate-500 max-w-lg mx-auto">
            Let's evaluate your firmographic targets or scope out a dashboard blueprint.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-lg bg-brand-blue text-white text-xs font-bold hover:bg-brand-blue/90 transition-colors"
            >
              Get in Touch
            </Link>
            <a
              href="https://studio.veltria.in"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-800 font-bold text-xs transition-colors"
            >
              Explore Studio Projects
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
