"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { Field } from "./HeroSection";

const DEFAULT = { headline: "", faqs: [{ question: "", answer: "" }] };

export default function FaqSection({ data, onSave, saving }) {
  const [form, setForm] = useState({
    ...DEFAULT,
    ...data,
    faqs: data?.faqs?.length ? data.faqs : [{ question: "", answer: "" }],
  });

  function setFaq(i, field, val) {
    setForm((p) => { const faqs = [...p.faqs]; faqs[i] = { ...faqs[i], [field]: val }; return { ...p, faqs }; });
  }

  return (
    <SectionWrapper title="FAQ" onSave={() => onSave(form)} saving={saving}>
      <Field label="Headline" value={form.headline} onChange={(v) => setForm((p) => ({ ...p, headline: v }))} />

      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-gray-700">Questions</p>
        <button type="button" onClick={() => setForm((p) => ({ ...p, faqs: [...p.faqs, { question: "", answer: "" }] }))} className="inline-flex items-center gap-1 text-xs font-semibold text-gray-600 hover:text-black transition">
          <Plus className="w-3.5 h-3.5" /> Add FAQ
        </button>
      </div>

      {form.faqs.map((faq, i) => (
        <div key={i} className="border border-gray-200 rounded-xl p-4 space-y-3 relative">
          {form.faqs.length > 1 && (
            <button type="button" onClick={() => setForm((p) => ({ ...p, faqs: p.faqs.filter((_, idx) => idx !== i) }))} className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-500 transition">
              <Trash2 className="w-4 h-4" />
            </button>
          )}
          <Field label="Question" value={faq.question} onChange={(v) => setFaq(i, "question", v)} />
          <Field label="Answer" textarea value={faq.answer} onChange={(v) => setFaq(i, "answer", v)} />
        </div>
      ))}
    </SectionWrapper>
  );
}
