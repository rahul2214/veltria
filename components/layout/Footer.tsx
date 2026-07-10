import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 pt-16 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Info */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <span className="bg-gradient-to-r from-brand-blue to-brand-green bg-clip-text text-xl font-bold tracking-tight text-transparent">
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

          {/* Column 2: Products */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase">Products</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/products" className="hover:text-slate-900 transition-colors">Veltria Data</Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-slate-900 transition-colors">Veltria Studio</Link>
              </li>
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

          {/* Column 3: Industries */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase">Industries</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/industries/manufacturing-industrial" className="hover:text-slate-900 transition-colors">Manufacturing</Link>
              </li>
              <li>
                <Link href="/industries/technology-software" className="hover:text-slate-900 transition-colors">Software / SaaS</Link>
              </li>
              <li>
                <Link href="/industries/healthcare-life-sciences" className="hover:text-slate-900 transition-colors">Healthcare</Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-slate-900 transition-colors">All Industries</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Work */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase">Work</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/dashboards" className="hover:text-slate-900 transition-colors">Dashboards</Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-slate-900 transition-colors">Projects</Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-slate-900 transition-colors">Reviews</Link>
              </li>
              <li>
                <Link href="/methodology" className="hover:text-slate-900 transition-colors">Methodology</Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Company */}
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
              <li>
                <Link href="/faq" className="hover:text-slate-900 transition-colors">FAQs</Link>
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
