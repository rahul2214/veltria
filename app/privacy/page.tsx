export default function PrivacyPage() {
  return (
    <div className="relative bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Privacy Policy</h1>
        <div className="text-xs text-slate-700 space-y-6 leading-relaxed">
          <p className="text-slate-500 font-semibold uppercase tracking-wider">Last updated: July 2026</p>
          
          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-950">1. Our Commitment to Privacy</h2>
            <p>
              Veltria Technologies Private Limited is dedicated to privacy-conscious business operations. We focus strictly on company-level firmographic data and do not scrap, collect, or store personal email addresses, phone numbers, or employee tracking profiles.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-950">2. Scope of Company Data</h2>
            <p>
              We compile and maintain firmographic profiles including company names, domain names, country and state registrations, historical revenue bands, employee headcount estimates, and sector classifications. No individual consumer behavior or personal PII is tracked.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-950">3. Client Project Confidentiality</h2>
            <p>
              All dashboard design engineering client data is handled under strict NDAs. We rebuild visual interfaces for public case studies using renamed brands and representative metrics to protect client operational details.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-950">4. GDPR and CCPA Compliance</h2>
            <p>
              Because Veltria does not process personal data within its company registries, we eliminate common database compliance risks. For queries regarding our data validation models, contact admin@veltria.in.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
