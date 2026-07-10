"use client";

import { faqs } from "@/data/faqs";
import { HelpCircle } from "lucide-react";

export default function FAQPage() {
  return (
    <div className="relative bg-white py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="text-sm text-slate-600">
            Answers to common questions about our company database structure and studio sprint process.
          </p>
        </div>

        {/* FAQs Accordion Grid */}
        <div className="space-y-6">
          {faqs.map((faq) => (
            <div key={faq.id} className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-3 shadow-sm">
              <h3 className="text-base font-bold text-slate-950 flex items-start gap-2">
                <HelpCircle className="h-5 w-5 text-brand-blue shrink-0 mt-0.5" />
                {faq.question}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed pl-7">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
