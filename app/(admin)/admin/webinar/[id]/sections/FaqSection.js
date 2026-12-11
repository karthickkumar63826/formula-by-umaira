"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import SectionWrapper from "@/components/admin/SectionWrapper";
import { Field } from "@/components/admin/Field";
import { DEFAULT_WEBINAR_FAQ } from "@/constants/webinarFaq";

export default function FaqSection({ data, onSave, saving }) {
  const [form, setForm] = useState({
    ...DEFAULT_WEBINAR_FAQ,
    ...data,
    items: data?.items?.length ? data.items : DEFAULT_WEBINAR_FAQ.items,
  });

  function setItem(i, field, val) {
    setForm((p) => {
      const items = [...p.items];
      items[i] = { ...items[i], [field]: val };
      return { ...p, items };
    });
  }

  return (
    <SectionWrapper title="FAQ" onSave={() => onSave(form)} saving={saving}>
      <Field
        label="Headline"
        value={form.headline}
        onChange={(v) => setForm((p) => ({ ...p, headline: v }))}
      />

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#d8bb83]/50 bg-[#fbf7ed] px-4 py-3">
        <div>
          <p className="text-sm font-bold text-[#0f1417]">Questions</p>
          <p className="mt-0.5 text-xs text-[#5a5a5a]">
            {form.items.length} questions in this section
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setForm((p) => ({
              ...p,
              items: [...p.items, { question: "", answer: "" }],
            }))
          }
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#6fe0eb] bg-white px-3 py-2 text-xs font-bold text-[#0f1417] transition hover:bg-[#e6f9fb]"
        >
          <Plus className="w-3 h-3" /> Add FAQ
        </button>
      </div>

      {form.items.map((item, i) => (
        <div
          key={i}
          className="relative space-y-4 rounded-xl border border-[#6fe0eb]/40 bg-white p-4 shadow-[0_3px_12px_rgba(54,158,170,0.08)] sm:p-5"
        >
          <div className="flex items-center gap-3 border-b border-[#6fe0eb]/30 pb-3 pr-9">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg  text-xs font-bold text-[#6fe0eb]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#5a5a5a]">
              Frequently asked question
            </p>
          </div>
          {form.items.length > 1 && (
            <button
              type="button"
              onClick={() =>
                setForm((p) => ({
                  ...p,
                  items: p.items.filter((_, idx) => idx !== i),
                }))
              }
              aria-label={`Remove question ${i + 1}`}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-500"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
          <Field
            label="Question"
            value={item.question}
            onChange={(v) => setItem(i, "question", v)}
          />
          <Field
            label="Answer"
            textarea
            value={item.answer}
            onChange={(v) => setItem(i, "answer", v)}
          />
        </div>
      ))}
    </SectionWrapper>
  );
}
