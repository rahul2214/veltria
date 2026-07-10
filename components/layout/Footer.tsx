import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 pt-16 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Info */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <span className="text-brand-blue text-xl font-bold tracking-tight">
              VELTRIA
            </span>
            <p className="mt-4 text-sm text-slate-600 max-w-xs leading-relaxed">
              Verified data. Interfaces that earn trust. Helping mid-market teams map markets, build dashboards, and deploy credible digital products.
            </p>
            <div className="mt-6 text-xs text-slate-500 space-y-1">
              <p>Client names and metrics are anonymized where required by NDA.</p>
              <p>Dashboard examples use representative rebuilt interfaces.</p>
            </div>
          </div>

          {/* Column 2: Platforms */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase">Platforms</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <a href="https://data.veltria.in" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors flex items-center gap-1">
                  Data Platform
                </a>
              </li>
              <li>
                <a href="https://studio.veltria.in" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors flex items-center gap-1">
                  Studio Platform
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Work */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase">Work</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/methodology" className="hover:text-slate-900 transition-colors">Methodology</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/about" className="hover:text-slate-900 transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-slate-900 transition-colors">Insights</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-slate-900 transition-colors">Contact</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Veltria Technologies Private Limited. All rights reserved.
          </div>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-slate-900 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-900 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
