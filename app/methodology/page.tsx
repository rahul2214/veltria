import { ShieldCheck, CheckCircle2, AlertTriangle, Database } from "lucide-react";

export default function MethodologyPage() {
  return (
    <div className="relative bg-white py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            Our Data Sourcing Methodology
          </h1>
          <p className="text-sm text-slate-600">
            How we compile, double-verify, and format private firmographics without privacy leaks.
          </p>
        </div>

        {/* Core Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1 */}
          <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-4 shadow-sm">
            <h3 className="text-base font-bold text-slate-950 flex items-center gap-1.5">
              <Database className="h-5 w-5 text-brand-green" />
              1. Compilation
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We compile metadata from official government registries, company tax filings, and public corporate statements. This forms our baseline records for company name, registration region, and founded year.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-4 shadow-sm">
            <h3 className="text-base font-bold text-slate-950 flex items-center gap-1.5">
              <ShieldCheck className="h-5 w-5 text-brand-blue" />
              2. Double Verification
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Our automated logic reads active domain signals, headcount listings, and web traffic rankings. If a company shows conflicting metrics (e.g. high domain rank but zero headcount), it is flagged for manual analyst review.
            </p>
          </div>
        </div>

        {/* Warning Policy Box */}
        <div className="p-6 rounded-2xl bg-slate-55 border border-slate-200 space-y-3 flex items-start gap-4 shadow-sm">
          <AlertTriangle className="h-6 w-6 text-brand-amber shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">No Scraped Contacts Policy</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Unlike legacy contact databases, Veltria does not scrap LinkedIn, buy telephone logs, or monitor personal communication channels. We provide exclusively company-level firmographics, eliminating GDPR liability.
            </p>
          </div>
        </div>

        {/* Methodology Output Checklist */}
        <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-4 shadow-sm">
          <h3 className="text-base font-bold text-slate-950">Sourcing Output Checklist</h3>
          <ul className="space-y-3 text-xs text-slate-600">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4.5 w-4.5 text-brand-green shrink-0" />
              <span>Full compliance with CCPA, GDPR, and local privacy regulations.</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4.5 w-4.5 text-brand-green shrink-0" />
              <span>Human verification matching company-reported growth ranges.</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4.5 w-4.5 text-brand-green shrink-0" />
              <span>Continuous domain signals analysis tracking monthly traffic variations.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
