"use client";
import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import SectionWrapper from "@/components/admin/SectionWrapper";
import { Field } from "@/components/admin/Field";

const DEFAULT = { headline: "", items: [{ question: "", answer: "" }] };

export default function FaqSection({ data, onSave, saving }) {
  const [form, setForm] = useState({
    ...DEFAULT,
    ...data,
    items: data?.items?.length ? data.items : [{ question: "", answer: "" }],
  });

  useEffect(() => {
    setForm({
      ...DEFAULT,
      ...data,
      items: data?.items?.length ? data.items : [{ question: "", answer: "" }],
    });
  }, [JSON.stringify(data)]);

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

      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-700">Questions</p>
        <button
          type="button"
          onClick={() =>
            setForm((p) => ({
              ...p,
              items: [...p.items, { question: "", answer: "" }],
            }))
          }
          className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 border border-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-600 hover:bg-indigo-100 transition"
        >
          <Plus className="w-3 h-3" /> Add FAQ
        </button>
      </div>

      {form.items.map((item, i) => (
        <div
          key={i}
          className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-3 relative"
        >
          {form.items.length > 1 && (
            <button
              type="button"
              onClick={() =>
                setForm((p) => ({
                  ...p,
                  items: p.items.filter((_, idx) => idx !== i),
                }))
              }
              className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-500 transition"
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
