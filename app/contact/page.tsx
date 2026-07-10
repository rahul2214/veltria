"use client";

import { useState } from "react";
import { CheckCircle2, MessageSquare, Clock, ShieldCheck, Mail, ArrowRight } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [inquiryType, setInquiryType] = useState("data");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setSubmitted(true);
  };

  return (
    <div className="relative overflow-hidden bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Contact Veltria Team
          </h1>
          <p className="text-lg text-slate-600">
            Request private company data extracts or schedule a software engineering blueprint call.
          </p>
        </div>

        {/* Contact Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          {/* Info Column */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24 text-xs">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Direct Channels</h2>
            
            <div className="space-y-4">
              <div className="flex gap-2.5">
                <Clock className="h-4.5 w-4.5 text-brand-green shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-900 block font-bold">Data Inquiries Response SLA</span>
                  <span className="text-slate-600 block leading-relaxed">Typical dataset extract queries are scoped and quoted within 12 business hours.</span>
                </div>
              </div>
              <div className="flex gap-2.5">
                <MessageSquare className="h-4.5 w-4.5 text-brand-blue shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-900 block font-bold">Studio Blueprint Sprint</span>
                  <span className="text-slate-600 block leading-relaxed">Schedule a 30-minute call with a design engineer to map database schemas.</span>
                </div>
              </div>
              <div className="flex gap-2.5">
                <Mail className="h-4.5 w-4.5 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-900 block font-bold">Corporate Email Desk</span>
                  <span className="text-slate-500 block font-mono">admin@veltria.in</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 font-mono text-[10px] shadow-sm">
              <span className="text-slate-900 block font-bold uppercase tracking-wider">Operational Offices</span>
              <p className="text-slate-600">Veltria Private Company Database operations are audited and updated out of Bangalore & London offices.</p>
            </div>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 lg:p-8">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="h-12 w-12 text-brand-green mx-auto animate-pulse" />
                <h3 className="text-xl font-bold text-slate-900">Message Received</h3>
                <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
                  Thank you, {formData.name}. A Veltria desk lead is reviewing your inquiry details and will respond shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-brand-blue hover:underline font-semibold"
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                
                {/* Inquiry Type Toggles */}
                <div className="space-y-1.5">
                  <label className="text-slate-500 font-medium">What are you looking to accomplish?</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setInquiryType("data")}
                      className={`p-3 rounded-lg border text-left font-semibold transition-all ${
                        inquiryType === "data"
                          ? "bg-slate-100 border-brand-green text-slate-900"
                          : "bg-slate-50/50 border-slate-200 text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      <span className="block font-bold">Veltria Data Sourcing</span>
                      <span className="text-[9px] text-slate-500 block font-normal">Purchase private company records</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setInquiryType("studio")}
                      className={`p-3 rounded-lg border text-left font-semibold transition-all ${
                        inquiryType === "studio"
                          ? "bg-slate-100 border-brand-blue text-slate-900"
                          : "bg-slate-50/50 border-slate-200 text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      <span className="block font-bold">Veltria Studio Engineering</span>
                      <span className="text-[9px] text-slate-500 block font-normal">Commission custom dashboards/web app</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-500 font-medium">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:bg-white focus:outline-none focus:border-brand-blue"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-500 font-medium">Work Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:bg-white focus:outline-none focus:border-brand-blue"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-500 font-medium">Company Name</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Acme Corporation"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:bg-white focus:outline-none focus:border-brand-blue"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-500 font-medium">Details of your request *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={
                      inquiryType === "data"
                        ? "E.g. We require a verified lead list of 250 PE-backed manufacturing firms in Western Europe with revenues between $10M-$50M..."
                        : "E.g. We need to design a customer billing portal and risk override console. Our primary database is PostgreSQL..."
                    }
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 resize-none focus:bg-white focus:outline-none focus:border-brand-blue"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-brand-blue text-white font-bold hover:bg-brand-blue/90 transition-colors shadow-lg shadow-brand-blue/10"
                >
                  Submit Scoping Form
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Security / Privacy reassurance card */}
        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-4 shadow-sm">
          <ShieldCheck className="h-8 w-8 text-brand-green shrink-0" />
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Confidentiality Assured</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Veltria maintains secure data procedures under NDA standard. All discussions, API integration details, and target list criteria are treated as private. We do not sell query parameters to data brokers.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
