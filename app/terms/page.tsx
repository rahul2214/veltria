export default function TermsPage() {
  return (
    <div className="relative bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Terms of Service</h1>
        <div className="text-xs text-slate-700 space-y-6 leading-relaxed">
          <p className="text-slate-500 font-semibold uppercase tracking-wider">Last updated: July 2026</p>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-950">1. Use of Services</h2>
            <p>
              By accessing Veltria Data Showcase or consulting Veltria Studio, you agree to comply with these Terms of Service. Sourced company lists are intended strictly for market analysis and business planning purposes.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-950">2. Prohibited Sourcing Actions</h2>
            <p>
              Users may not reverse-engineer Veltria's query validation models, script the database showcase table, or distribute database schemas to third-party lists without explicit approval.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-950">3. Custom Sprints Contracts</h2>
            <p>
              Veltria Studio engagements are governed by separate, sprint-based Master Services Agreements (MSA) detailing deliverables checkpoints, payment schedules, and NDA confidentiality.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-950">4. Disclaimers</h2>
            <p>
              While Veltria utilizes rigorous double-verification algorithms and human review, all firmographic metrics are provided as industry-standard estimates. Decisions made based on our data are the sole responsibility of the client.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
