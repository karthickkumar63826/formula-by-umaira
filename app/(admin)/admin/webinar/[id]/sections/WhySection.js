"use client";
import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { Field, SubHeading } from "./HeroSection";

const DEFAULT = {
  headline: "",
  intro: [""],
  problem: {
    headline: "",
    paragraphs: [""],
    requirements: [""],
    closingText: "",
  },
};

export default function WhySection({ data, onSave, saving }) {
  const [form, setForm] = useState({
    ...DEFAULT,
    ...data,
    intro: data?.intro?.length ? data.intro : [""],
    problem: {
      ...DEFAULT.problem,
      ...data?.problem,
      paragraphs: data?.problem?.paragraphs?.length
        ? data.problem.paragraphs
        : [""],
      requirements: data?.problem?.requirements?.length
        ? data.problem.requirements
        : [""],
    },
  });

  useEffect(() => {
    setForm({
      ...DEFAULT,
      ...data,
      intro: data?.intro?.length ? data.intro : [""],
      problem: {
        ...DEFAULT.problem,
        ...data?.problem,
        paragraphs: data?.problem?.paragraphs?.length
          ? data.problem.paragraphs
          : [""],
        requirements: data?.problem?.requirements?.length
          ? data.problem.requirements
          : [""],
      },
    });
  }, [JSON.stringify(data)]);

  function setArr(key, idx, val) {
    setForm((p) => {
      const arr = [...p[key]];
      arr[idx] = val;
      return { ...p, [key]: arr };
    });
  }
  function addArr(key) {
    setForm((p) => ({ ...p, [key]: [...p[key], ""] }));
  }
  function removeArr(key, idx) {
    setForm((p) => ({ ...p, [key]: p[key].filter((_, i) => i !== idx) }));
  }

  function setProblem(field, value) {
    setForm((p) => ({ ...p, problem: { ...p.problem, [field]: value } }));
  }
  function setProblemArr(key, idx, val) {
    setForm((p) => {
      const arr = [...p.problem[key]];
      arr[idx] = val;
      return { ...p, problem: { ...p.problem, [key]: arr } };
    });
  }
  function addProblemArr(key) {
    setForm((p) => ({
      ...p,
      problem: { ...p.problem, [key]: [...p.problem[key], ""] },
    }));
  }
  function removeProblemArr(key, idx) {
    setForm((p) => ({
      ...p,
      problem: {
        ...p.problem,
        [key]: p.problem[key].filter((_, i) => i !== idx),
      },
    }));
  }

  return (
    <SectionWrapper title="Why" onSave={() => onSave(form)} saving={saving}>
      <Field
        label="Headline"
        value={form.headline}
        onChange={(v) => setForm((p) => ({ ...p, headline: v }))}
      />

      <ArrayField
        label="Intro Paragraphs"
        items={form.intro}
        onChange={(i, v) => setArr("intro", i, v)}
        onAdd={() => addArr("intro")}
        onRemove={(i) => removeArr("intro", i)}
      />

      <SubHeading label="Problem Block" />
      <Field
        label="Problem Headline"
        value={form.problem.headline}
        onChange={(v) => setProblem("headline", v)}
      />
      <ArrayField
        label="Paragraphs"
        items={form.problem.paragraphs}
        onChange={(i, v) => setProblemArr("paragraphs", i, v)}
        onAdd={() => addProblemArr("paragraphs")}
        onRemove={(i) => removeProblemArr("paragraphs", i)}
      />
      <ArrayField
        label="Requirements"
        items={form.problem.requirements}
        onChange={(i, v) => setProblemArr("requirements", i, v)}
        onAdd={() => addProblemArr("requirements")}
        onRemove={(i) => removeProblemArr("requirements", i)}
      />
      <Field
        label="Closing Text"
        textarea
        value={form.problem.closingText}
        onChange={(v) => setProblem("closingText", v)}
      />
    </SectionWrapper>
  );
}

export function ArrayField({
  label,
  items,
  onChange,
  onAdd,
  onRemove,
  textarea,
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-700">{label}</label>
        <button
          type="button"
          onClick={onAdd}
          className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 border border-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-600 hover:bg-indigo-100 transition"
        >
          <Plus className="w-3 h-3" /> Add
        </button>
      </div>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex gap-2">
            {textarea ? (
              <textarea
                value={item}
                onChange={(e) => onChange(i, e.target.value)}
                rows={2}
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400/20 transition resize-none"
              />
            ) : (
              <input
                value={item}
                onChange={(e) => onChange(i, e.target.value)}
                className="flex-1 h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400/20 transition"
              />
            )}
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onRemove(i)}
                className="h-11 w-11 flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-400 hover:border-red-200 hover:bg-red-50 hover:text-red-500 transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
