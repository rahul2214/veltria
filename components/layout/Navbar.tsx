"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Database, PenTool, ExternalLink } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Industries", href: "/industries" },
    { name: "Data Showcase", href: "/data-showcase" },
    { name: "Dashboards", href: "/dashboards" },
    { name: "Projects", href: "/projects" },
    { name: "Reviews", href: "/reviews" },
    { name: "About", href: "/about" },
    { name: "Insights", href: "/insights" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <span className="bg-gradient-to-r from-brand-blue to-brand-green bg-clip-text text-xl font-bold tracking-tight text-transparent">
              VELTRIA
            </span>
          </Link>
        </div>

        {/* Desktop nav links */}
        <nav className="hidden xl:flex items-center gap-1 text-sm font-medium text-slate-600">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`px-3 py-2 rounded-md transition-colors hover:text-slate-900 ${
                  isActive ? "text-brand-blue font-semibold bg-brand-blue/5" : ""
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons (External) */}
        <div className="hidden xl:flex items-center gap-3">
          <a
            href="https://data.veltria.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-brand-green bg-brand-green/5 text-brand-green hover:bg-brand-green/10 transition-all"
          >
            <Database className="h-3.5 w-3.5" />
            Data
            <ExternalLink className="h-2.5 w-2.5" />
          </a>
          <a
            href="https://studio.veltria.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-brand-blue bg-brand-blue/5 text-brand-blue hover:bg-brand-blue/10 transition-all"
          >
            <PenTool className="h-3.5 w-3.5" />
            Studio
            <ExternalLink className="h-2.5 w-2.5" />
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex xl:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-950 focus:outline-none"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="xl:hidden border-b border-slate-200 bg-white/95 backdrop-blur-lg px-4 pt-2 pb-6 space-y-2">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950 ${
                  isActive ? "bg-brand-blue/5 text-brand-blue border-l-2 border-brand-blue" : ""
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-4 grid grid-cols-2 gap-3 border-t border-slate-200">
            <a
              href="https://data.veltria.in"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-semibold border border-brand-green bg-brand-green/5 text-brand-green hover:bg-brand-green/10 transition-all text-center"
            >
              <Database className="h-4 w-4" />
              Veltria Data
            </a>
            <a
              href="https://studio.veltria.in"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-semibold border border-brand-blue bg-brand-blue/5 text-brand-blue hover:bg-brand-blue/10 transition-all text-center"
            >
              <PenTool className="h-4 w-4" />
              Veltria Studio
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
